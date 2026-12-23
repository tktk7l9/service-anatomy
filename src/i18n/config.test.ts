import { describe, expect, it } from "vitest";
import { defaultLocale, locales } from "./config";

describe("i18n/config", () => {
  it("locales are ja/en", () => {
    expect(locales).toEqual(["ja", "en"]);
  });

  it("defaultLocale is included in locales", () => {
    expect(locales).toContain(defaultLocale);
  });
});
