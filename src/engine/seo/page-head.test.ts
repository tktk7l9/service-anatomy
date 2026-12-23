import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import ja from "@/i18n/dictionaries/ja";
import { buildPageHead } from "./page-head";

const property = (entries: [string, string][], name: string) => entries.find(([key]) => key === name)?.[1];

describe("buildPageHead", () => {
  it("home page: the site's own title and description, canonical without a trailing slash", () => {
    const head = buildPageHead({ path: "" }, "ja", ja.meta);
    expect(head).toMatchObject({
      title: ja.meta.title,
      description: ja.meta.description,
      canonical: "https://serviceanatomy.com/ja",
      feedUrl: "https://serviceanatomy.com/ja/rss.xml",
    });
    expect(property(head.openGraph, "og:type")).toBe("website");
  });

  it("other pages: title with the site name, and ja/en alternates of the same page", () => {
    const head = buildPageHead({ path: "/about", title: "About", description: "Lead" }, "en", en.meta);
    expect(head.title).toBe(`About — ${en.meta.siteName}`);
    expect(head.description).toBe("Lead");
    expect(head.canonical).toBe("https://serviceanatomy.com/en/about");
    expect(head.alternates).toEqual({
      ja: "https://serviceanatomy.com/ja/about",
      en: "https://serviceanatomy.com/en/about",
      "x-default": "https://serviceanatomy.com/en/about",
    });
    // The card names the page it is shared from, not the site, and falls back to the site image.
    expect(property(head.openGraph, "og:title")).toBe(head.title);
    expect(property(head.openGraph, "og:url")).toBe(head.canonical);
    expect(property(head.openGraph, "og:locale")).toBe("en_US");
    expect(property(head.openGraph, "og:image")).toBe("https://serviceanatomy.com/opengraph-image.png");
  });

  it("articles: headline alone, dates and their own image on both cards", () => {
    const head = buildPageHead(
      {
        path: "/articles/a",
        title: "Headline",
        article: { publishedAt: "2026-12-01", updatedAt: "2026-12-02" },
        image: { path: "/ja/articles/a/opengraph-image.png", width: 1200, height: 630, alt: "Alt" },
      },
      "ja",
      ja.meta,
    );
    expect(property(head.openGraph, "og:type")).toBe("article");
    expect(property(head.openGraph, "article:published_time")).toBe("2026-12-01");
    expect(property(head.openGraph, "article:modified_time")).toBe("2026-12-02");
    expect(property(head.openGraph, "og:title")).toBe("Headline");
    expect(property(head.twitter, "twitter:title")).toBe("Headline");
    const image = "https://serviceanatomy.com/ja/articles/a/opengraph-image.png";
    expect(property(head.openGraph, "og:image")).toBe(image);
    expect(property(head.twitter, "twitter:image")).toBe(image);
  });
});
