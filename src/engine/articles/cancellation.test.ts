import { describe, expect, it } from "vitest";
import { makeArticle, makeRawFrontmatter } from "./__fixtures__/factories";
import {
  CANCELLATION_ENDS,
  cancellationParityIssues,
  groupByCancellation,
  parseCancellation,
  type Cancellation,
  type CancellationEnds,
} from "./cancellation";
import { parseFrontmatter } from "./schema";

const SOURCES = [{ label: "ヘルプ", url: "https://example.com/help", accessedAt: "2026-12-23" }];

function raw(overrides: Record<string, unknown> = {}) {
  return {
    cancellation: {
      plan: "Premium",
      ends: "period-end",
      refund: "none",
      note: "請求日の前日までに手続きをする。",
      sourceUrls: ["https://example.com/help"],
      ...overrides,
    },
  };
}

function cancellation(ends: CancellationEnds): Cancellation {
  return { plan: "Premium", ends, refund: "none", note: "note", sourceUrls: ["https://example.com"] };
}

describe("parseCancellation", () => {
  it("is undefined when not set", () => {
    expect(parseCancellation({}, SOURCES, "ctx")).toBeUndefined();
    expect(parseFrontmatter(makeRawFrontmatter(), "ctx").cancellation).toBeUndefined();
  });

  it("returns every field", () => {
    expect(parseCancellation(raw(), SOURCES, "ctx")).toEqual(raw().cancellation);
  });

  it("parseFrontmatter checks the URLs against the article's own sources", () => {
    const frontmatter = { ...makeRawFrontmatter(), ...raw({ sourceUrls: ["https://example.com"] }) };
    expect(parseFrontmatter(frontmatter, "ctx").cancellation?.sourceUrls).toEqual(["https://example.com"]);
  });

  it.each([
    ["no plan", { plan: "" }, /cancellation: plan must be a non-empty string/],
    ["an unknown end", { ends: "soon" }, /ends must be one of at-once \| varies \| period-end/],
    ["an unknown refund", { refund: "full" }, /refund must be one of none \| conditional \| unstated/],
    ["no note", { note: "" }, /note must be a non-empty string/],
    ["no sources", { sourceUrls: [] }, /sourceUrls must be an array with at least one item/],
    [
      "a URL missing from sources",
      { sourceUrls: ["https://example.com/other"] },
      /sourceUrls must be listed in sources \(https:\/\/example\.com\/other\)/,
    ],
  ])("rejects %s", (_name, overrides, message) => {
    expect(() => parseCancellation(raw(overrides), SOURCES, "ctx")).toThrow(message);
  });

  it("rejects a value that is not an object", () => {
    expect(() => parseCancellation({ cancellation: "at-once" }, SOURCES, "ctx")).toThrow(
      /cancellation must be an object/,
    );
  });
});

describe("cancellationParityIssues", () => {
  it("accepts translated plan names and notes, and articles without the field", () => {
    const en = { ...cancellation("at-once"), plan: "Monthly plan", note: "translated" };
    expect(cancellationParityIssues(cancellation("at-once"), en)).toEqual([]);
    expect(cancellationParityIssues(undefined, undefined)).toEqual([]);
  });

  it("detects different answers, different sources and a field set in one language only", () => {
    const ja = cancellation("at-once");
    expect(cancellationParityIssues(ja, cancellation("varies"))).toEqual([
      "cancellation differs between ja/en (ja=at-once,none,https://example.com / en=varies,none,https://example.com)",
    ]);
    expect(cancellationParityIssues(ja, { ...ja, refund: "unstated" })).toHaveLength(1);
    expect(cancellationParityIssues(ja, { ...ja, sourceUrls: ["https://example.com/en"] })).toHaveLength(1);
    expect(cancellationParityIssues(undefined, ja)).toHaveLength(1);
  });
});

describe("groupByCancellation", () => {
  it("groups in the fixed order, sorted by slug, without empty groups", () => {
    const groups = groupByCancellation([
      makeArticle("zeta", { cancellation: cancellation("period-end") }),
      makeArticle("plain"),
      makeArticle("alpha", { cancellation: cancellation("period-end") }),
      makeArticle("beta", { cancellation: cancellation("at-once") }),
    ]);
    expect(groups.map(({ ends, articles }) => [ends, articles.map((article) => article.slug)])).toEqual([
      ["at-once", ["beta"]],
      ["period-end", ["alpha", "zeta"]],
    ]);
  });

  it("covers every answer", () => {
    const articles = CANCELLATION_ENDS.map((ends) => makeArticle(ends, { cancellation: cancellation(ends) }));
    expect(groupByCancellation(articles).map((group) => group.ends)).toEqual([...CANCELLATION_ENDS]);
  });
});
