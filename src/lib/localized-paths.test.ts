import { describe, expect, it } from "vitest";
import { localizedPaths } from "./localized-paths";

describe("localizedPaths", () => {
  it("lists a page once per locale", () => {
    expect(localizedPaths()).toEqual([
      { params: { locale: "ja" }, props: { locale: "ja" } },
      { params: { locale: "en" }, props: { locale: "en" } },
    ]);
  });

  it("lists every item in every locale, with the item as a prop", () => {
    const items = [{ id: "a" }, { id: "b" }];
    const paths = localizedPaths(items, "slug", (item) => item.id);
    expect(paths.map(({ params }) => params)).toEqual([
      { locale: "ja", slug: "a" },
      { locale: "ja", slug: "b" },
      { locale: "en", slug: "a" },
      { locale: "en", slug: "b" },
    ]);
    expect(paths[3].props).toEqual({ locale: "en", item: items[1] });
  });
});
