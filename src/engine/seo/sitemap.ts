import { ALL_ARTICLES, allTags, allTech, usedCategories } from "@/engine/articles";
import { DISCLOSURE_PATH } from "@/engine/articles/disclosure";
import { ALL_COMPARISONS } from "@/engine/comparisons";
import { BASE_URL } from "@/engine/site";
import { locales } from "@/i18n/config";
import { absoluteLanguageAlternates } from "./alternates";

export interface SitemapEntry {
  url: string;
  /** "YYYY-MM-DD" */
  lastModified?: string;
  /** hreflang → absolute URL */
  alternates: Record<string, string>;
}

/** Every indexable page of the site, in both languages. */
export function sitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];

  for (const locale of locales) {
    const add = (path: string, lastModified?: string) =>
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified,
        alternates: absoluteLanguageAlternates(BASE_URL, path),
      });

    add("");
    add("/articles");
    add("/about");
    add(DISCLOSURE_PATH);
    add("/ai-training");
    add("/cancel");
    add("/incidents");
    add("/prices");
    add("/upcoming");
    for (const article of ALL_ARTICLES) add(`/articles/${article.slug}`, article.ja.frontmatter.updatedAt);
    for (const category of usedCategories()) add(`/category/${category}`);
    for (const tag of allTags()) add(`/tag/${tag}`);
    add("/tech");
    for (const tech of allTech()) add(`/tech/${tech.slug}`);
    add("/compare");
    for (const comparison of ALL_COMPARISONS) {
      add(`/compare/${comparison.slug}`, comparison.ja.frontmatter.updatedAt);
    }
  }

  return entries;
}

/** Sitemap XML. The URLs are built from kebab-case slugs only, so nothing needs escaping. */
export function buildSitemap(entries: readonly SitemapEntry[]): string {
  const urls = entries.map(({ url, lastModified, alternates }) =>
    [
      "<url>",
      `<loc>${url}</loc>`,
      ...Object.entries(alternates).map(
        ([hreflang, href]) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
      ),
      ...(lastModified ? [`<lastmod>${lastModified}</lastmod>`] : []),
      "</url>",
    ].join("\n"),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}
