import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArticleCard } from "@/components/article-card";
import { allTags, allTech, usedCategories } from "@/engine/articles";
import { makeArticle } from "@/engine/articles/__fixtures__/factories";
import ja from "@/i18n/dictionaries/ja";
import { CategoryView } from "./category";
import { NotFoundView } from "./not-found";
import { TagView } from "./tag";
import { TechView } from "./tech";

// Structural a11y guarantees found by the axe sweep. scripts/check-dist.mjs checks the ones that
// span the layout (one main per page, skip link) on the built HTML.

/** Heading levels in document order; a valid outline never jumps down by more than one. */
function headingLevels(container: HTMLElement) {
  return [...container.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => Number(h.tagName[1]));
}

function expectNoSkippedLevels(levels: number[]) {
  levels.reduce((prev, level) => {
    expect(level - prev).toBeLessThanOrEqual(1);
    return level;
  }, 0);
}

describe("ArticleCard heading level", () => {
  it.each([
    [{}, "H3"],
    [{ featured: true }, "H2"],
    [{ headingLevel: 2 as const }, "H2"],
    [{ featured: true, headingLevel: 3 as const }, "H3"],
  ])("%o renders the title as %s", (props, tag) => {
    const { container } = render(
      <ArticleCard article={makeArticle("alpha-service")} locale="ja" dict={ja} {...props} />,
    );
    expect(container.querySelector("h2, h3")?.tagName).toBe(tag);
  });
});

describe("listing pages keep a valid heading order", () => {
  const page = { locale: "ja", dict: ja } as const;

  it.each([
    ["category", <CategoryView key="category" category={usedCategories()[0]} {...page} />],
    ["tag", <TagView key="tag" tag={allTags()[0]} {...page} />],
    ["tech", <TechView key="tech" entry={allTech()[0]} {...page} />],
  ])("%s: card titles are h2 directly under the h1", (_name, view) => {
    const { container } = render(view);
    const levels = headingLevels(container);
    expect(levels[0]).toBe(1);
    expect(container.querySelectorAll(".article-grid h2").length).toBeGreaterThan(0);
    expect(container.querySelector(".article-grid h3")).toBeNull();
    expectNoSkippedLevels(levels);
  });
});

it("the 404 page is wrapped in a main landmark", () => {
  const { container } = render(<NotFoundView />);
  expect(container.querySelector("main h1")).not.toBeNull();
});
