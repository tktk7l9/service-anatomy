// The only JavaScript the site ships, besides Astro's link prefetching: loaded on every page by
// src/layouts/base.astro. The pages are complete without it.
import { initAnalytics } from "./analytics";
import { initListFilters } from "./list-filter";
import { initMobileNav } from "./mobile-nav";

initMobileNav();
initListFilters();
if (import.meta.env.PROD) initAnalytics();
