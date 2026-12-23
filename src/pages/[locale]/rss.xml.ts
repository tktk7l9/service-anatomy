import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { ALL_ARTICLES } from "@/engine/articles";
import { buildRssFeed } from "@/engine/feed/rss";
import { BASE_URL } from "@/engine/site";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedPaths } from "@/lib/localized-paths";

export const getStaticPaths = (() => localizedPaths()) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

// The Worker sets the feed's Content-Type (src/lib/site-worker.ts): a prerendered file keeps only its body.
export const GET: APIRoute<Props> = async ({ props: { locale } }) => {
  const dict = await getDictionary(locale);
  return new Response(
    buildRssFeed({
      title: dict.meta.title,
      description: dict.meta.description,
      siteUrl: `${BASE_URL}/${locale}`,
      feedUrl: `${BASE_URL}/${locale}/rss.xml`,
      language: locale,
      items: ALL_ARTICLES.map((article) => {
        const { frontmatter } = article[locale];
        return {
          title: frontmatter.title,
          url: `${BASE_URL}/${locale}/articles/${article.slug}`,
          description: frontmatter.description,
          publishedAt: frontmatter.publishedAt,
          categories: [frontmatter.category, ...frontmatter.tags],
        };
      }),
    }),
  );
};
