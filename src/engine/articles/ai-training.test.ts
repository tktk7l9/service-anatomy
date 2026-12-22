import { describe, expect, it } from "vitest";
import { makeArticle, makeRawFrontmatter } from "./__fixtures__/factories";
import {
  AI_TRAINING_USES,
  aiTrainingParityIssues,
  groupByAiTraining,
  parseAiTraining,
  type AiTraining,
  type AiTrainingUse,
} from "./ai-training";
import { parseFrontmatter } from "./schema";

const SOURCES = [
  { label: "規約", url: "https://example.com/terms", accessedAt: "2026-12-22" },
  { label: "ヘルプ", url: "https://example.com/help", accessedAt: "2026-12-22" },
];

function raw(overrides: Record<string, unknown> = {}) {
  return {
    aiTraining: {
      plans: [
        { name: "Free", use: "on" },
        { name: "Enterprise", use: "none" },
      ],
      note: "設定でオフにできる。",
      sourceUrls: ["https://example.com/help"],
      ...overrides,
    },
  };
}

function training(...uses: AiTrainingUse[]): AiTraining {
  return {
    plans: uses.map((use, i) => ({ name: `Plan ${i}`, use })),
    note: "note",
    sourceUrls: ["https://example.com"],
  };
}

describe("parseAiTraining", () => {
  it("is undefined when not set", () => {
    expect(parseAiTraining({}, SOURCES, "ctx")).toBeUndefined();
    expect(parseFrontmatter(makeRawFrontmatter(), "ctx").aiTraining).toBeUndefined();
  });

  it("returns plans, note and sources in the written order", () => {
    expect(parseAiTraining(raw(), SOURCES, "ctx")).toEqual(raw().aiTraining);
  });

  it("parseFrontmatter checks the URLs against the article's own sources", () => {
    const frontmatter = { ...makeRawFrontmatter(), ...raw({ sourceUrls: ["https://example.com"] }) };
    expect(parseFrontmatter(frontmatter, "ctx").aiTraining?.sourceUrls).toEqual(["https://example.com"]);
  });

  it.each([
    ["an unknown use", { plans: [{ name: "Free", use: "yes" }] }, /plans\[0\]: use must be one of on \| always/],
    ["a plan without a name", { plans: [{ use: "on" }] }, /plans\[0\]: name must be a non-empty string/],
    ["no plans", { plans: [] }, /plans must be an array with at least one item/],
    ["no note", { note: "" }, /note must be a non-empty string/],
    ["no sources", { sourceUrls: [] }, /sourceUrls must be an array with at least one item/],
    [
      "a URL missing from sources",
      { sourceUrls: ["https://example.com/other"] },
      /sourceUrls must be listed in sources \(https:\/\/example\.com\/other\)/,
    ],
  ])("rejects %s", (_name, overrides, message) => {
    expect(() => parseAiTraining(raw(overrides), SOURCES, "ctx")).toThrow(message);
  });

  it("rejects a value that is not an object", () => {
    expect(() => parseAiTraining({ aiTraining: "on" }, SOURCES, "ctx")).toThrow(/aiTraining must be an object/);
  });
});

describe("aiTrainingParityIssues", () => {
  it("accepts translated names and notes, and articles without the field", () => {
    const en = { ...training("on", "none"), note: "translated" };
    expect(aiTrainingParityIssues(training("on", "none"), en)).toEqual([]);
    expect(aiTrainingParityIssues(undefined, undefined)).toEqual([]);
  });

  it("detects different answers and different sources", () => {
    const en = { ...training("on", "off"), sourceUrls: ["https://example.com/en"] };
    expect(aiTrainingParityIssues(training("on", "none"), en)).toEqual([
      "aiTraining.plans differs between ja/en (ja=on,none / en=on,off)",
      "aiTraining.sourceUrls differs between ja/en (ja=https://example.com / en=https://example.com/en)",
    ]);
  });

  it("detects a field set in one language only", () => {
    expect(aiTrainingParityIssues(training("on"), undefined)).toHaveLength(2);
  });
});

describe("groupByAiTraining", () => {
  it("groups by the first plan, in the fixed order, sorted by slug, without empty groups", () => {
    const groups = groupByAiTraining([
      makeArticle("zeta", { aiTraining: training("on") }),
      makeArticle("beta", { aiTraining: training("none", "on") }),
      makeArticle("plain"),
      makeArticle("alpha", { aiTraining: training("on", "none") }),
      makeArticle("mid", { aiTraining: training("always") }),
    ]);
    expect(groups.map(({ use, articles }) => [use, articles.map((article) => article.slug)])).toEqual([
      ["on", ["alpha", "zeta"]],
      ["always", ["mid"]],
      ["none", ["beta"]],
    ]);
  });

  it("covers every use", () => {
    const articles = AI_TRAINING_USES.map((use) => makeArticle(use, { aiTraining: training(use) }));
    expect(groupByAiTraining(articles).map((group) => group.use)).toEqual([...AI_TRAINING_USES]);
  });
});
