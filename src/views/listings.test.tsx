import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { allTags, allTech, articlesByTech, usedCategories } from "@/engine/articles";
import { techUses } from "@/engine/articles/tech";
import type { PageMeta } from "@/engine/seo/page-head";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { categoryMeta } from "./category";
import { tagMeta } from "./tag";
import { TechView, techMeta } from "./tech";

// The technology, tag and category pages are most of the site. They used to share the site's own
// description, so search results could not tell them apart.
// Building about 1,500 of them takes some seconds, more than the default limit on a busy machine.
describe("descriptions of the listing pages", { timeout: 30_000 }, () => {
  it.each(locales)("%s: every page has its own, with nothing left to fill in", async (locale) => {
    const dict = await getDictionary(locale);
    const metas: PageMeta[] = [
      ...allTech().map((entry) => techMeta(entry, locale, dict)),
      ...allTags().map((tag) => tagMeta(tag, locale, dict)),
      ...usedCategories().map((category) => categoryMeta(category, locale, dict)),
    ];
    const descriptions = metas.map(({ description }) => description ?? "");
    expect(new Set(descriptions).size).toBe(metas.length);
    expect(descriptions.filter((text) => text === "" || /[{}]/.test(text))).toEqual([]);
  });
});

describe("technology page", () => {
  it.each(locales)("%s: lists the evidence of every service", async (locale) => {
    const dict = await getDictionary(locale);
    const [entry] = allTech();
    const articles = articlesByTech(entry.slug);
    render(<TechView entry={entry} locale={locale} dict={dict} />);

    const section = screen.getByRole("region", { name: dict.tech.evidenceTitle });
    const rows = within(section).getAllByRole("listitem");
    expect(rows).toHaveLength(techUses(articles, entry.slug, locale).length);
    const linked = rows.map((row) => within(row).getAllByRole("link")[0].getAttribute("href"));
    expect([...new Set(linked)]).toEqual(
      articles.map((article) => `/${locale}/articles/${article.slug}`),
    );
  });
});
