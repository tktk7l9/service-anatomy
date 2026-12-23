import { BASE_URL } from "@/engine/site";
import { contentSecurityPolicy } from "./csp";

// Answers every request except /_astro/* (run_worker_first in wrangler.jsonc). The site is fully
// prerendered, so this only redirects old addresses, reads the page from Workers static assets and
// sets the response headers.

/** The part of the ASSETS binding used here (no workers-types dependency). */
export interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

/** Page (path without the locale) → origins of its external images (src/pages/image-origins.json.ts). */
export type ImageOrigins = Readonly<Record<string, readonly string[]>>;

// Moved to the custom domain on 2026-09-23. Matched exactly, so the preview URLs
// (<branch>-service-anatomy.….workers.dev) serve the site themselves.
const OLD_HOSTS = ["service-anatomy.saitotakuya0719.workers.dev", "www.serviceanatomy.com"];

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cross-Origin-Opener-Policy": "same-origin",
  "X-DNS-Prefetch-Control": "on",
  "Permissions-Policy":
    "geolocation=(), camera=(), microphone=(), payment=(), usb=(), interest-cohort=()",
};

const LOCALE_PREFIX = /^\/(?:ja|en)(?=\/)/;
// The share images had no extension until the move to Astro, and other sites have stored those URLs.
const OLD_SHARE_IMAGE = /\/opengraph-image$/;

/** Headers that a static file cannot carry itself, by path. */
function headersForPath(pathname: string): Record<string, string> {
  if (pathname.endsWith("/rss.xml")) return { "Content-Type": "application/rss+xml; charset=utf-8" };
  if (pathname.endsWith(".ics")) return { "Content-Type": "text/calendar; charset=utf-8" };
  // Public data for developers: readable from any origin.
  if (pathname === "/api/anatomy.json") return { "Access-Control-Allow-Origin": "*" };
  return {};
}

function permanentRedirect(url: URL): Response {
  return new Response(null, { status: 308, headers: { Location: url.href } });
}

export async function serveSite(
  request: Request,
  assets: AssetsBinding,
  imageOrigins: ImageOrigins,
): Promise<Response> {
  const url = new URL(request.url);
  if (OLD_HOSTS.includes(url.hostname)) {
    // Assigned piece by piece: resolving a path such as "//example.com" would change the host.
    const target = new URL(BASE_URL);
    target.pathname = url.pathname;
    target.search = url.search;
    return permanentRedirect(target);
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  // Workers static assets would answer with a temporary redirect (307).
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    return permanentRedirect(url);
  }

  const assetUrl = new URL(url);
  assetUrl.pathname = url.pathname.replace(OLD_SHARE_IMAGE, "$&.png");
  const asset = await assets.fetch(new Request(assetUrl, request));

  // dist/404.html also has an address of its own, where it would be answered with 200.
  const status = url.pathname === "/404" ? 404 : asset.status;
  const response = new Response(asset.body, { status, headers: asset.headers });
  const policy = contentSecurityPolicy(imageOrigins[url.pathname.replace(LOCALE_PREFIX, "")]);
  response.headers.set("Content-Security-Policy", policy);
  for (const [name, value] of Object.entries({ ...SECURITY_HEADERS, ...headersForPath(url.pathname) })) {
    response.headers.set(name, value);
  }
  return response;
}
