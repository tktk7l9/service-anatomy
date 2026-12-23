import type { Dictionary } from "@/i18n/dictionaries";

/** Services named before the rest is counted, so the text stays within what search results show. */
const MAX_SERVICES = 4;

/**
 * Meta description of a listing page (technology, tag, category): what the list is about and which
 * services are in it. `template` holds {name} and {services}. Without it all of these pages would
 * share the site's description.
 */
export function listingDescription(
  template: string,
  name: string,
  services: readonly string[],
  listing: Pick<Dictionary["listing"], "serviceSeparator" | "moreServices">,
): string {
  const rest = services.length - MAX_SERVICES;
  const named = services.slice(0, MAX_SERVICES).join(listing.serviceSeparator);
  const list = rest > 0 ? named + listing.moreServices.replace("{n}", String(rest)) : named;
  // Function replacements: a name with "$&" in it must not be read as a pattern
  return template.replace("{name}", () => name).replace("{services}", () => list);
}
