import { describe, expect, it } from "vitest";
import { foldText, matchesWords, queryWords } from "./text-match";

describe("foldText", () => {
  it("ignores letter case and full-width forms", () => {
    expect(foldText("ＧｉｔＨｕｂ Copilot")).toBe("github copilot");
  });

  it("treats katakana, half-width katakana and hiragana alike", () => {
    expect(foldText("ミテネ")).toBe("みてね");
    expect(foldText("ﾐﾃﾈ")).toBe("みてね");
    expect(foldText("ヴ")).toBe("ゔ");
  });

  it("keeps the long vowel mark and kanji", () => {
    expect(foldText("サーバー料金")).toBe("さーばー料金");
  });
});

describe("queryWords", () => {
  it("splits on half-width and full-width spaces and drops empty words", () => {
    expect(queryWords("  Cloudflare　比較 ")).toEqual(["cloudflare", "比較"]);
    expect(queryWords(" 　")).toEqual([]);
  });
});

describe("matchesWords", () => {
  it("needs every word, in any order", () => {
    const text = foldText("Cursor と GitHub Copilot の比較");
    expect(matchesWords(text, queryWords("copilot cursor"))).toBe(true);
    expect(matchesWords(text, queryWords("copilot zed"))).toBe(false);
  });

  it("matches everything when nothing is typed", () => {
    expect(matchesWords("anything", [])).toBe(true);
  });
});
