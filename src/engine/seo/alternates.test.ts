import { describe, expect, it } from "vitest";
import { absoluteLanguageAlternates } from "./alternates";

describe("absoluteLanguageAlternates", () => {
  it("returns every locale + x-default", () => {
    expect(absoluteLanguageAlternates("https://example.test", "/tech")).toEqual({
      ja: "https://example.test/ja/tech",
      en: "https://example.test/en/tech",
      "x-default": "https://example.test/en/tech",
    });
  });

  it("returns the locale roots when the path is omitted", () => {
    expect(absoluteLanguageAlternates("https://example.test")).toEqual({
      ja: "https://example.test/ja",
      en: "https://example.test/en",
      "x-default": "https://example.test/en",
    });
  });
});
