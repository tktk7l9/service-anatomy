// Serves the prerendered site from OpenNext's routing layer alone, without the Next server.
//
// Every route is prerendered (scripts/check-static-routes.mjs fails the build otherwise), and
// OpenNext's cache interception answers all of them from Workers static assets. The Next server
// behind it only rendered 404s, yet it was 85% of the Worker script and 95% of its compressed
// size. A Worker loads its whole script when an isolate starts, so the first request to each new
// isolate waited some 400 ms, mostly for code that did nothing (2026-12-22). worker.ts therefore leaves it out, and this
// module answers the requests that used to fall through to it.

/** OpenNext's routing handler: a Response when it can answer, otherwise the request for the Next server. */
export type RoutingHandler = (request: Request) => Promise<Response | Request>;

/** The prerendered app/not-found.tsx; OpenNext serves it with status 404. */
const NOT_FOUND_PATH = "/_not-found";
/** Where OpenNext points a request that matches no prerendered page. */
const UNMATCHED_PATH = "/404";
const SEGMENT_PREFETCH_HEADER = "next-router-segment-prefetch";

// OpenNext skips its cache for these (preview mode, server actions, on-demand revalidation). The
// site uses none of them, and without the Next server a request carrying one could not be answered.
const CACHE_BYPASS_HEADERS = [
  "cookie",
  "next-action",
  "x-prerender-revalidate",
  "x-prerender-revalidate-if-generated",
];

function withoutHeaders(request: Request, names: readonly string[], url = request.url): Request {
  const headers = new Headers(request.headers);
  for (const name of names) headers.delete(name);
  return new Request(url, { method: request.method, headers });
}

function plain(status: number, message: string, headers: Record<string, string> = {}): Response {
  return new Response(message, {
    status,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...headers,
    },
  });
}

function unavailable(pathname: string): Response {
  console.error(`No prerendered response for ${pathname}`);
  return plain(503, "Temporarily unavailable", { "retry-after": "5" });
}

export async function servePrerendered(request: Request, route: RoutingHandler): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return plain(405, "Method Not Allowed", { allow: "GET, HEAD" });
  }
  const pageRequest = withoutHeaders(request, CACHE_BYPASS_HEADERS);
  const routed = await route(pageRequest);
  if (routed instanceof Response) return routed;

  // A prefetch of a segment this build does not have: the router then fetches the whole page.
  if (request.headers.has(SEGMENT_PREFETCH_HEADER)) return plain(404, "Not Found");

  // The page exists but its cache entry could not be read. Not a 404: search engines would drop it.
  // /_next/* has no pages (the image optimizer is not used), so whatever is missing there is a 404.
  const { pathname } = new URL(routed.url);
  if (pathname !== UNMATCHED_PATH && !pathname.startsWith("/_next/")) return unavailable(pathname);

  const notFound = await route(
    withoutHeaders(pageRequest, [], new URL(NOT_FOUND_PATH, request.url).href),
  );
  return notFound instanceof Response ? notFound : unavailable(NOT_FOUND_PATH);
}
