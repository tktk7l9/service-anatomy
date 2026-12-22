import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { findDynamicRoutes } from "../../scripts/check-static-routes.mjs";
import { type RoutingHandler, servePrerendered } from "./prerendered-worker";

const ORIGIN = "https://serviceanatomy.com";

/** Behaves like OpenNext's routing handler for a site with one page. */
function fakeRouting(pages: Record<string, string> = { "/ja": "home", "/_not-found": "missing" }) {
  return vi.fn<RoutingHandler>(async (request) => {
    const { pathname } = new URL(request.url);
    const body = pages[pathname];
    if (body === undefined) return new Request(`${ORIGIN}/404`, request);
    return new Response(body, { status: pathname === "/_not-found" ? 404 : 200 });
  });
}

afterEach(() => vi.restoreAllMocks());

describe("servePrerendered", () => {
  it("returns the routing layer's response as is", async () => {
    const response = await servePrerendered(new Request(`${ORIGIN}/ja?utm=1`), fakeRouting());
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("home");
  });

  it("serves the prerendered 404 page for an unmatched path and keeps the RSC header", async () => {
    const route = fakeRouting();
    const response = await servePrerendered(
      new Request(`${ORIGIN}/xmlrpc.php`, { headers: { rsc: "1" } }),
      route,
    );
    expect(response.status).toBe(404);
    expect(await response.text()).toBe("missing");
    expect(route.mock.calls[1][0].headers.get("rsc")).toBe("1");
  });

  it("drops the headers that make OpenNext skip its cache", async () => {
    const route = fakeRouting();
    const headers = {
      cookie: "__prerender_bypass=x",
      "next-action": "x",
      "x-prerender-revalidate": "x",
      "accept-language": "ja",
    };
    await servePrerendered(new Request(`${ORIGIN}/ja`, { headers }), route);
    expect([...route.mock.calls[0][0].headers.keys()]).toEqual(["accept-language"]);
  });

  it("answers 404 under /_next/, which has no pages", async () => {
    const response = await servePrerendered(new Request(`${ORIGIN}/_next/image?url=x`), async (r) =>
      new URL(r.url).pathname === "/_not-found" ? new Response("missing", { status: 404 }) : r,
    );
    expect(response.status).toBe(404);
  });

  it("answers 503, not 404, when a known page has no readable cache entry", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await servePrerendered(new Request(`${ORIGIN}/ja/tech`), async (r) => r);
    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("retry-after")).toBe("5");
    expect(log).toHaveBeenCalledWith("No prerendered response for /ja/tech");
  });

  it("answers 503 when even the 404 page cannot be read", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await servePrerendered(new Request(`${ORIGIN}/nope`), fakeRouting({}));
    expect(response.status).toBe(503);
  });

  it("answers a plain 404 to a prefetch of a segment that does not exist", async () => {
    const response = await servePrerendered(
      new Request(`${ORIGIN}/ja/tech`, { headers: { "next-router-segment-prefetch": "/bogus" } }),
      async (r) => r,
    );
    expect(response.status).toBe(404);
    expect(await response.text()).toBe("Not Found");
  });

  it.each(["POST", "PUT", "DELETE", "OPTIONS"])("rejects %s", async (method) => {
    const route = fakeRouting();
    const response = await servePrerendered(new Request(`${ORIGIN}/ja`, { method }), route);
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
    expect(route).not.toHaveBeenCalled();
  });
});

describe("worker entry", () => {
  const source = readFileSync("worker.ts", "utf8");
  const imports = [...source.matchAll(/from "([^"]+)"/g)].map((match) => match[1]);

  it("does not bundle the Next server", () => {
    expect(source).not.toMatch(/import\(/);
    expect(imports).toEqual([
      "./.open-next/cloudflare/init.js",
      "./.open-next/middleware/handler.mjs",
      "./src/lib/csp-nonce",
      "./src/lib/prerendered-worker",
    ]);
  });

  it("still applies the nonce and the browser cache policy", () => {
    expect(source).toContain("applyScriptNonce(applyBrowserCacheControl(response))");
    expect(readFileSync("wrangler.jsonc", "utf8")).toContain('"main": "worker.ts"');
  });

  it("wrangler copies the prerendered pages into the assets on every upload", () => {
    expect(readFileSync("wrangler.jsonc", "utf8")).toContain(
      '"command": "npx opennextjs-cloudflare populateCache local"',
    );
  });

  it("the build runs the static route check", () => {
    const { scripts } = JSON.parse(readFileSync("package.json", "utf8"));
    expect(scripts.build).toBe("next build && node scripts/check-static-routes.mjs");
  });
});

describe("findDynamicRoutes", () => {
  const manifests = {
    appPathRoutes: { "/page": "/", "/[locale]/page": "/[locale]" },
    prerender: {
      routes: {
        "/": { srcRoute: null, initialRevalidateSeconds: false },
        "/ja": { srcRoute: "/[locale]", initialRevalidateSeconds: false },
      },
      dynamicRoutes: { "/[locale]": { fallback: false } },
    },
    serverActions: {},
  };

  it("accepts a fully prerendered build", () => {
    expect(findDynamicRoutes(manifests)).toEqual([]);
  });

  it("reports per-request routes, on-demand params, revalidation and Server Actions", () => {
    expect(
      findDynamicRoutes({
        appPathRoutes: { ...manifests.appPathRoutes, "/api/x/route": "/api/x" },
        prerender: {
          routes: {
            ...manifests.prerender.routes,
            "/ja": { srcRoute: "/[locale]", initialRevalidateSeconds: 60 },
          },
          dynamicRoutes: { "/[locale]": { fallback: null } },
        },
        serverActions: { abc: {} },
      }),
    ).toEqual([
      "/api/x: rendered per request",
      "/[locale]: set dynamicParams = false",
      "/ja: uses revalidation",
      "Server Actions are not supported",
    ]);
  });
});
