import type { APIRoute } from "astro";
import { ALL_ARTICLES, ogCardFor } from "@/engine/articles";
import { imageOrigins } from "@/engine/articles/image-origins";
import { ALL_COMPARISONS, resolveComparison } from "@/engine/comparisons";

// Build output for worker.ts, which bundles dist/image-origins.json: the page (path without the
// locale) → the origins its external images come from. public/.assetsignore keeps the file itself
// out of the upload.
export const GET: APIRoute = () => {
  const articles = ALL_ARTICLES.map(({ slug, ja }) => [
    `/articles/${slug}`,
    imageOrigins([{ frontmatter: ja.frontmatter, ogCard: ogCardFor(slug) }]),
  ]);
  // Comparison pages show the affiliate cards of both articles, but no link card.
  const comparisons = ALL_COMPARISONS.flatMap((comparison) => resolveComparison(comparison) ?? []).map(
    ({ comparison, articleA, articleB }) => [
      `/compare/${comparison.slug}`,
      imageOrigins([articleA.ja, articleB.ja]),
    ],
  );
  const pages = [...articles, ...comparisons].filter(([, origins]) => origins.length > 0);
  return Response.json(Object.fromEntries(pages));
};
