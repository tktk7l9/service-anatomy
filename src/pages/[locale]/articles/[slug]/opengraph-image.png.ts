import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { ALL_ARTICLES } from "@/engine/articles";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedPaths } from "@/lib/localized-paths";
import { articleImage } from "@/og/article-image";

export const getStaticPaths = (() =>
  localizedPaths(ALL_ARTICLES, "slug", (article) => article.slug)) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props: { locale, item: article } }) =>
  articleImage(article, locale, await getDictionary(locale));
