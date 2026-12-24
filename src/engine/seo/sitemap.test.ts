import { describe, expect, it } from "vitest";
import { DISCLOSURE_PATH } from "@/engine/articles/disclosure";
import { BASE_URL } from "@/engine/site";
import { locales } from "@/i18n/config";
import { buildSitemap, sitemapEntries } from "./sitemap";

describe("sitemap", () => {
  const entries = sitemapEntries();
  const urls = entries.map((entry) => entry.url);

  it.each(locales)("%s: lists the static pages including the ad/affiliate policy", (locale) => {
    for (const path of ["", "/articles", "/about", DISCLOSURE_PATH, "/ai-training", "/cancel", "/incidents", "/prices", "/upcoming", "/tech", "/compare"]) {
      expect(urls).toContain(`${BASE_URL}/${locale}${path}`);
    }
  });

  it("the policy page links its ja/en alternates", () => {
    const entry = entries.find((e) => e.url === `${BASE_URL}/ja${DISCLOSURE_PATH}`);
    expect(entry?.alternates).toMatchObject({
      ja: `${BASE_URL}/ja${DISCLOSURE_PATH}`,
      en: `${BASE_URL}/en${DISCLOSURE_PATH}`,
    });
  });

  it("has no duplicate URLs", () => {
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("prints every entry with its alternates, and lastmod only where the date is known", () => {
    const alternates = { ja: "https://example.com/ja", "x-default": "https://example.com/ja" };
    const xml = buildSitemap([
      { url: "https://example.com/ja", alternates },
      { url: "https://example.com/ja/articles/a", lastModified: "2026-12-01", alternates: {} },
    ]);
    expect(xml).toBe(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url>
<loc>https://example.com/ja</loc>
<xhtml:link rel="alternate" hreflang="ja" href="https://example.com/ja" />
<xhtml:link rel="alternate" hreflang="x-default" href="https://example.com/ja" />
</url>
<url>
<loc>https://example.com/ja/articles/a</loc>
<lastmod>2026-12-01</lastmod>
</url>
</urlset>
`);
  });
});
