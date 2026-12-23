// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { serveSite } from "./site-worker";

const IMAGE_ORIGINS = { "/articles/claude": ["https://cdn.example.com"] };

/** Stands in for Workers static assets: answers the known paths, and the 404 page for the rest. */
function fakeAssets(files: Record<string, string> = {}) {
  return {
    fetch: vi.fn(async (request: Request) => {
      const contentType = files[new URL(request.url).pathname];
      return new Response(request.method === "HEAD" ? null : "asset", {
        status: contentType ? 200 : 404,
        headers: { "Content-Type": contentType ?? "text/html; charset=utf-8", ETag: '"abc"' },
      });
    }),
  };
}

const HTML = "text/html; charset=utf-8";
const PAGES = {
  "/": HTML,
  "/404": HTML,
  "/ja": HTML,
  "/ja/articles/claude": HTML,
  "/en/articles/claude": HTML,
  "/ja/articles/claude/opengraph-image.png": "image/png",
  "/opengraph-image.png": "image/png",
  "/ja/rss.xml": "application/xml",
  "/ja/upcoming.ics": "text/calendar",
  "/api/anatomy.json": "application/json",
};

function get(url: string, init?: RequestInit, assets = fakeAssets(PAGES)) {
  return serveSite(new Request(url, init), assets, IMAGE_ORIGINS);
}

describe("redirects", () => {
  it.each(["service-anatomy.saitotakuya0719.workers.dev", "www.serviceanatomy.com"])(
    "%s → the custom domain, keeping path and query",
    async (host) => {
      const response = await get(`https://${host}/ja/articles?q=github%20copilot`);
      expect(response.status).toBe(308);
      expect(response.headers.get("Location")).toBe("https://serviceanatomy.com/ja/articles?q=github%20copilot");
    },
  );

  it("never leaves the site, also for a path that looks like another host", async () => {
    const response = await get("https://www.serviceanatomy.com//example.com/a");
    expect(new URL(response.headers.get("Location")!).host).toBe("serviceanatomy.com");
    const slash = await get("https://serviceanatomy.com//example.com/");
    expect(new URL(slash.headers.get("Location")!).host).toBe("serviceanatomy.com");
  });

  it("a branch preview serves the site itself", async () => {
    const response = await get("https://my-branch-service-anatomy.saitotakuya0719.workers.dev/ja");
    expect(response.status).toBe(200);
  });

  it("drops a trailing slash, but not the one of the root", async () => {
    const response = await get("https://serviceanatomy.com/ja/articles/claude/?ref=x");
    expect(response.status).toBe(308);
    expect(response.headers.get("Location")).toBe("https://serviceanatomy.com/ja/articles/claude?ref=x");
    expect((await get("https://serviceanatomy.com/")).status).toBe(200);
  });
});

describe("pages", () => {
  it("answers with the prerendered page and the security headers", async () => {
    const response = await get("https://serviceanatomy.com/ja");
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("asset");
    expect(Object.fromEntries(response.headers)).toMatchObject({
      "content-type": HTML,
      etag: '"abc"',
      "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "strict-origin-when-cross-origin",
      "cross-origin-opener-policy": "same-origin",
    });
    expect(response.headers.get("Content-Security-Policy")).toContain("img-src 'self' data:;");
  });

  it.each(["ja", "en"])("%s: the policy allows the external images of that page only", async (locale) => {
    const response = await get(`https://serviceanatomy.com/${locale}/articles/claude`);
    expect(response.headers.get("Content-Security-Policy")).toContain("img-src 'self' data: https://cdn.example.com;");
  });

  it.each(["/nope", "/404"])("%s is a 404 with the same headers", async (path) => {
    const response = await get(`https://serviceanatomy.com${path}`);
    expect(response.status).toBe(404);
    expect(response.headers.get("Content-Security-Policy")).toContain("script-src 'self'");
  });

  it("answers HEAD like GET, and 405 to anything else", async () => {
    expect((await get("https://serviceanatomy.com/ja", { method: "HEAD" })).status).toBe(200);
    const assets = fakeAssets(PAGES);
    const post = await get("https://serviceanatomy.com/ja", { method: "POST", body: "x" }, assets);
    expect(post.status).toBe(405);
    expect(post.headers.get("Allow")).toBe("GET, HEAD");
    expect(assets.fetch).not.toHaveBeenCalled();
  });

  it("passes conditional requests on, so an unchanged page is a 304", async () => {
    const assets = {
      fetch: vi.fn(async (request: Request) =>
        request.headers.get("If-None-Match") === '"abc"'
          ? new Response(null, { status: 304, headers: { ETag: '"abc"' } })
          : new Response("asset"),
      ),
    };
    const response = await serveSite(
      new Request("https://serviceanatomy.com/ja", { headers: { "If-None-Match": '"abc"' } }),
      assets,
      {},
    );
    expect(response.status).toBe(304);
  });
});

describe("other files", () => {
  it.each(["/opengraph-image", "/ja/articles/claude/opengraph-image"])(
    "%s, the address before the move to Astro, still answers with the image",
    async (path) => {
      const response = await get(`https://serviceanatomy.com${path}`);
      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("image/png");
    },
  );

  it("sends the feed as RSS", async () => {
    const response = await get("https://serviceanatomy.com/ja/rss.xml");
    expect(response.headers.get("Content-Type")).toBe("application/rss+xml; charset=utf-8");
  });

  it("sends the calendar with its character set", async () => {
    const response = await get("https://serviceanatomy.com/ja/upcoming.ics");
    expect(response.headers.get("Content-Type")).toBe("text/calendar; charset=utf-8");
  });

  it("lets other sites read the public JSON, and nothing else", async () => {
    const json = await get("https://serviceanatomy.com/api/anatomy.json");
    expect(json.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect((await get("https://serviceanatomy.com/ja")).headers.has("Access-Control-Allow-Origin")).toBe(false);
  });
});
