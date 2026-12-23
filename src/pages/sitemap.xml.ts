import type { APIRoute } from "astro";
import { buildSitemap, sitemapEntries } from "@/engine/seo/sitemap";

export const GET: APIRoute = () => new Response(buildSitemap(sitemapEntries()));
