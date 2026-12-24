import { describe, expect, it } from "vitest";
import {
  ALL_ARTICLES,
  aiTrainingGroups,
  allIncidents,
  allTags,
  allTech,
  allUpcoming,
  articleBySlug,
  articlesByCategory,
  articlesByTag,
  articlesByTech,
  cancellationGroups,
  appMarkups,
  ogCardFor,
  pricingGroups,
  relatedTo,
  usedCategories,
} from "./index";
import { CATEGORY_IDS } from "./taxonomy";
import { lastDayAhead } from "./upcoming";

// ALL_ARTICLES reads the real content/articles. Only generic properties that hold
// even with zero articles are checked here (article-specific checks live in content.test.ts).

describe("articles/index", () => {
  it("ALL_ARTICLES is newest publishedAt first", () => {
    const dates = ALL_ARTICLES.map((article) => article.ja.frontmatter.publishedAt);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("articleBySlug returns undefined for an unknown slug", () => {
    expect(articleBySlug("no-such-slug")).toBeUndefined();
  });

  it("articleBySlug finds every article", () => {
    for (const article of ALL_ARTICLES) {
      expect(articleBySlug(article.slug)).toBe(article);
    }
  });

  it("articlesByCategory is a subset of ALL_ARTICLES", () => {
    for (const id of CATEGORY_IDS) {
      for (const article of articlesByCategory(id)) {
        expect(ALL_ARTICLES).toContain(article);
        expect(article.ja.frontmatter.category).toBe(id);
      }
    }
  });

  it("aiTrainingGroups holds every article that states aiTraining exactly once", () => {
    const grouped = aiTrainingGroups().flatMap((group) => group.articles);
    const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.aiTraining);
    expect(new Set(grouped)).toEqual(new Set(stated));
    expect(grouped).toHaveLength(stated.length);
  });

  it("cancellationGroups holds every article that states cancellation exactly once", () => {
    const grouped = cancellationGroups().flatMap((group) => group.articles);
    const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.cancellation);
    expect(new Set(grouped)).toEqual(new Set(stated));
    expect(grouped).toHaveLength(stated.length);
  });

  it("pricingGroups holds every article that states pricing exactly once", () => {
    const grouped = pricingGroups().flatMap((group) => group.articles);
    const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.pricing);
    expect(new Set(grouped)).toEqual(new Set(stated));
    expect(grouped).toHaveLength(stated.length);
  });

  it("appMarkups holds only plans that cost more inside the app", () => {
    expect(appMarkups().length).toBeGreaterThan(0);
    expect(appMarkups().every((markup) => markup.perYear > 0)).toBe(true);
  });

  it("allIncidents holds every stated incident, newest first and none before 2025", () => {
    const incidents = allIncidents();
    const stated = ALL_ARTICLES.flatMap((article) => article.ja.frontmatter.incidents ?? []);
    expect(incidents).toHaveLength(stated.length);
    const dates = incidents.map(({ date }) => date);
    expect(dates).toEqual([...dates].sort().reverse());
    // The page says it covers what was announced since January 2025.
    expect(dates.at(-1)! >= "2025-01-01").toBe(true);
  });

  it("allUpcoming holds every stated change that is still ahead, soonest first", () => {
    const stated = ALL_ARTICLES.flatMap((article) => article.ja.frontmatter.upcoming ?? []);
    const ahead = allUpcoming("2020-01-01").map(({ date }) => lastDayAhead(date));
    expect(ahead).toHaveLength(stated.length);
    expect(ahead).toEqual([...ahead].sort());
    expect(allUpcoming("9999-12-31")).toEqual([]);
  });

  it("articlesByTag returns an empty array for an unknown tag", () => {
    expect(articlesByTag("no-such-tag")).toEqual([]);
  });

  it("allTags covers the tags of every article", () => {
    const tags = allTags();
    for (const article of ALL_ARTICLES) {
      for (const tag of article.ja.frontmatter.tags) {
        expect(tags).toContain(tag);
      }
    }
  });

  it("usedCategories is a subsequence of the defined categories", () => {
    const used = usedCategories();
    expect(CATEGORY_IDS.filter((id) => used.includes(id))).toEqual(used);
  });

  it("each allTech entry finds as many articles via articlesByTech as its count", () => {
    for (const entry of allTech()) {
      expect(articlesByTech(entry.slug)).toHaveLength(entry.count);
    }
    expect(articlesByTech("no-such-tech")).toEqual([]);
  });

  it("relatedTo returns up to 3 articles from ALL_ARTICLES, excluding itself", () => {
    for (const article of ALL_ARTICLES) {
      const related = relatedTo(article);
      expect(related.length).toBeLessThanOrEqual(3);
      for (const other of related) {
        expect(other.slug).not.toBe(article.slug);
        expect(ALL_ARTICLES).toContain(other);
      }
    }
  });

  it("ogCardFor returns undefined for an unknown slug and a card with url for a known slug", () => {
    expect(ogCardFor("no-such-slug")).toBeUndefined();
    for (const article of ALL_ARTICLES) {
      const card = ogCardFor(article.slug);
      if (card) {
        expect(card.url).toMatch(/^https:\/\//);
      }
    }
  });
});
