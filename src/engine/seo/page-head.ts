import { BASE_URL, SITE_NAME, SITE_SHARE_IMAGE } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { absoluteLanguageAlternates } from "./alternates";

// Builds the <head> data of a page as plain values; src/layouts/base.astro only prints them.
// Every page goes through this one function, so a page cannot forget its canonical URL, its
// ja/en alternates or its share image.

export interface ShareImage {
  /** Root-relative path of the image. */
  path: string;
  width: number;
  height: number;
  alt: string;
}

export interface PageMeta {
  /** Path after the locale, such as "/articles/claude"; "" is the home page. */
  path: string;
  /** Page title without the site name. Omitted on the home page, which uses the site's own title. */
  title?: string;
  /** Omitted: the site description. */
  description?: string;
  /** Set on articles and comparisons: og:type "article" and its dates ("YYYY-MM-DD"). */
  article?: { publishedAt: string; updatedAt: string };
  /** Omitted: the site's share image. */
  image?: ShareImage;
}

export interface PageHead {
  title: string;
  description: string;
  canonical: string;
  /** hreflang → absolute URL */
  alternates: Record<string, string>;
  feedUrl: string;
  openGraph: [property: string, content: string][];
  twitter: [name: string, content: string][];
}

const OG_LOCALES: Record<Locale, string> = { ja: "ja_JP", en: "en_US" };

export function buildPageHead(meta: PageMeta, locale: Locale, site: Dictionary["meta"]): PageHead {
  const title = meta.title === undefined ? site.title : `${meta.title} — ${site.siteName}`;
  const description = meta.description ?? site.description;
  const canonical = `${BASE_URL}/${locale}${meta.path}`;
  const image = meta.image ?? SITE_SHARE_IMAGE;
  const imageUrl = `${BASE_URL}${image.path}`;
  // A shared article shows its headline alone: the site name has its own line on the card.
  const shareTitle = meta.article && meta.title !== undefined ? meta.title : title;

  return {
    title,
    description,
    canonical,
    alternates: absoluteLanguageAlternates(BASE_URL, meta.path),
    feedUrl: `${BASE_URL}/${locale}/rss.xml`,
    openGraph: [
      ["og:title", shareTitle],
      ["og:description", description],
      ["og:url", canonical],
      ["og:site_name", SITE_NAME],
      ["og:locale", OG_LOCALES[locale]],
      ["og:image", imageUrl],
      ["og:image:type", "image/png"],
      ["og:image:width", String(image.width)],
      ["og:image:height", String(image.height)],
      ["og:image:alt", image.alt],
      ["og:type", meta.article ? "article" : "website"],
      ...(meta.article
        ? ([
            ["article:published_time", meta.article.publishedAt],
            ["article:modified_time", meta.article.updatedAt],
          ] satisfies [string, string][])
        : []),
    ],
    twitter: [
      ["twitter:card", "summary_large_image"],
      ["twitter:title", shareTitle],
      ["twitter:description", description],
      ["twitter:image", imageUrl],
      ["twitter:image:alt", image.alt],
    ],
  };
}
