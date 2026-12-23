import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { allTech } from "@/engine/articles";
import { getDictionary } from "@/i18n/dictionaries";
import { TechIndexView } from "./tech-index";

describe("tech index page", () => {
  it.each(["ja", "en"] as const)("%s: links every tech with its article count", async (locale) => {
    const { container } = render(<TechIndexView locale={locale} dict={await getDictionary(locale)} />);
    const rows = [...container.querySelectorAll(".tech-index a")].map((a) => [
      a.getAttribute("href"),
      a.textContent,
    ]);
    expect(rows).toEqual(
      allTech().map(({ slug, name, count }) => [`/${locale}/tech/${slug}`, `${name}${count}`]),
    );
  });

  it("ItemList covers only the tech that several articles share", async () => {
    const { container } = render(<TechIndexView locale="ja" dict={await getDictionary("ja")} />);
    const itemList = [...container.querySelectorAll('script[type="application/ld+json"]')]
      .map((script) => JSON.parse(script.textContent ?? "{}"))
      .find((data) => data["@type"] === "ItemList");
    const shared = allTech().filter((entry) => entry.count > 1);
    expect(itemList.itemListElement).toHaveLength(shared.length);
  });
});
