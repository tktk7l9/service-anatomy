// Source of truth for the Content-Security-Policy. src/lib/site-worker.ts sends it with every response.
//
// No 'unsafe-inline' and no nonce: the HTML has no inline <script> or <style> and no style
// attribute, and scripts/check-dist.mjs fails the build when one appears. An injected inline
// script is therefore blocked everywhere.
// ld+json is a data block and is not executed, so it is outside script-src.
//
// Widened in two places for the Cloudflare Web Analytics beacon. The script itself is loaded
// from static.cloudflareinsights.com, and measurements are POSTed to
// cloudflareinsights.com. **If either is missing the page still looks fine while only the
// beacon is silently blocked**, so csp.test.ts pins both.
//
// imageOrigins are the origins of the external images on the page the policy is sent with
// (src/engine/articles/image-origins.ts). Only that page's own: one policy listing the images of
// every article was 3.6 KB in front of each page.
export function contentSecurityPolicy(imageOrigins: readonly string[] = []): string {
  return [
    "default-src 'self'",
    "script-src 'self' https://static.cloudflareinsights.com",
    "style-src 'self'",
    "font-src 'self'",
    ["img-src 'self' data:", ...imageOrigins].join(" "),
    "connect-src 'self' https://cloudflareinsights.com",
    "manifest-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}
