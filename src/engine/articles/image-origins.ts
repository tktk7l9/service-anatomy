import { affiliateOf } from "./disclosure";
import type { OgCard } from "./og-cards";
import type { ArticleFrontmatter } from "./schema";

// Origins of the external images on article and comparison pages, for the CSP img-src of each page
// (src/lib/csp.ts). Two components load images from other servers: the official link card (the
// service's OGP image) and the affiliate card (the network's 1x1 impression pixel).
// Derived from the content, so a new article needs no list to be updated: an image whose origin is
// missing from the CSP is blocked silently (the page looks fine and the affiliate network just
// counts no impressions).

/** The origin of an image URL. Throws on anything that would widen the CSP beyond one https host. */
function imageOrigin(value: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.hostname.includes("*")) {
    throw new Error(`An external image must be an https URL with a concrete host: ${value}`);
  }
  return url.origin;
}

/** Sorted, de-duplicated origins of the external images shown for the given articles. */
export function imageOrigins(
  sides: readonly { frontmatter: Pick<ArticleFrontmatter, "affiliate">; ogCard?: OgCard }[],
): string[] {
  const urls = sides.flatMap(({ frontmatter, ogCard }) => [
    ogCard?.image,
    affiliateOf(frontmatter)?.impressionUrl,
  ]);
  return [...new Set(urls.filter((url) => url !== undefined).map(imageOrigin))].sort();
}
