import { describe, expect, it } from "vitest";
import { longParagraphs } from "./paragraphs";

const LONG = "あ".repeat(21);

describe("longParagraphs", () => {
  it("returns only the paragraphs over the limit", () => {
    expect(longParagraphs(`短い段落。\n\n${LONG}\n\n${"い".repeat(20)}`, 20)).toEqual([LONG]);
  });

  it("looks inside fact and guess blocks", () => {
    expect(longParagraphs(`:::fact\n${LONG}\n:::`, 20)).toEqual([LONG]);
  });

  it("does not count headings, lists, tables or quotes", () => {
    const blocks = [`## ${LONG}`, `- ${LONG}`, `1. ${LONG}`, `| ${LONG} |`, `> ${LONG}`];
    expect(longParagraphs(blocks.join("\n\n"), 20)).toEqual([]);
  });
});
