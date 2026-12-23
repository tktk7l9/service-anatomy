// Site-wide constants. When changing the deploy target, update only this file.
// Moved from Vercel to Cloudflare Workers on 2026-09-14 and to the custom domain on 2026-09-23.
// BASE_URL is referenced by canonical / OGP / sitemap / robots / RSS / JSON-LD / anatomy.json.
// The old URL (workers.dev) and www are permanently redirected to it by the Worker (src/lib/site-worker.ts).
// site.test.ts blocks reverting to the old URL and a trailing slash.
export const SITE_NAME = "Service Anatomy";
export const BASE_URL = "https://serviceanatomy.com";
/** Size of every generated share image (src/og/). */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };
/** The site's own share image (src/og/site-image.tsx), used by every page without one of its own. */
export const SITE_SHARE_IMAGE = { path: "/opengraph-image.png", ...SHARE_IMAGE_SIZE, alt: SITE_NAME };
export const GITHUB_URL = "https://github.com/tktk7l9/service-anatomy";
