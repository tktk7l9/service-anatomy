import { describe, expect, it } from "vitest";
import { makeArticle, makeRawFrontmatter } from "./__fixtures__/factories";
import { INCIDENT_KINDS, incidentParityIssues, listIncidents, parseIncidents, type Incident } from "./incidents";
import { parseFrontmatter } from "./schema";

const SOURCES = [
  { label: "お知らせ", url: "https://example.com/notice", accessedAt: "2026-12-23" },
  { label: "続報", url: "https://example.com/report", accessedAt: "2026-12-23" },
];

function incident(overrides: Partial<Incident> = {}): Incident {
  return {
    date: "2026-11-20",
    kind: "leaked",
    summary: "メールアドレスが漏えいした。",
    sourceUrls: ["https://example.com/notice"],
    ...overrides,
  };
}

function parse(overrides: Record<string, unknown>) {
  return parseIncidents({ incidents: [{ ...incident(), ...overrides }] }, SOURCES, "ctx");
}

describe("parseIncidents", () => {
  it("is undefined when not set", () => {
    expect(parseIncidents({}, SOURCES, "ctx")).toBeUndefined();
    expect(parseFrontmatter(makeRawFrontmatter(), "ctx").incidents).toBeUndefined();
  });

  it("returns the entries as written, with and without the optional fields", () => {
    const full = incident({ via: "委託先", advice: "パスワードを替える。" });
    expect(parseIncidents({ incidents: [full, incident()] }, SOURCES, "ctx")).toEqual([full, incident()]);
  });

  it.each(INCIDENT_KINDS)("accepts the kind %s", (kind) => {
    expect(parse({ kind })![0].kind).toBe(kind);
  });

  it("parseFrontmatter checks the URLs against the article's own sources", () => {
    const own = incident({ sourceUrls: ["https://example.com"] });
    expect(parseFrontmatter({ ...makeRawFrontmatter(), incidents: [own] }, "ctx").incidents).toEqual([own]);
  });

  it.each([
    ["an unknown kind", { kind: "hacked" }, /incidents\[0\]: kind must be one of leaked \| possible/],
    ["a date that is not a day", { date: "2026-11" }, /date must be a quoted string in "YYYY-MM-DD" format/],
    ["no summary", { summary: "" }, /summary must be a non-empty string/],
    ["an empty via", { via: "" }, /via must be a non-empty string/],
    ["an empty advice", { advice: " " }, /advice must be a non-empty string/],
    ["no sources", { sourceUrls: [] }, /sourceUrls must be an array with at least one item/],
    [
      "a URL missing from sources",
      { sourceUrls: ["https://example.com/other"] },
      /sourceUrls must be listed in sources \(https:\/\/example\.com\/other\)/,
    ],
  ])("rejects %s", (_name, overrides, message) => {
    expect(() => parse(overrides)).toThrow(message);
  });

  it("rejects an empty list and an entry that is not an object", () => {
    expect(() => parseIncidents({ incidents: [] }, SOURCES, "ctx")).toThrow(/incidents must be an array/);
    expect(() => parseIncidents({ incidents: ["leak"] }, SOURCES, "ctx")).toThrow(/element must be an object/);
  });
});

describe("incidentParityIssues", () => {
  const ja = incident({ via: "委託先", advice: "パスワードを替える。" });

  it("is empty when only the wording differs, or when neither language has any", () => {
    const en = incident({ via: "a contractor", advice: "Change your password.", summary: "Email addresses leaked." });
    expect(incidentParityIssues([ja], [en])).toEqual([]);
    expect(incidentParityIssues(undefined, undefined)).toEqual([]);
  });

  it("reports a missing entry", () => {
    expect(incidentParityIssues([ja], undefined)).toEqual(["incidents count differs between ja/en (ja=1 / en=0)"]);
  });

  it.each([
    ["date", { date: "2026-11-21" }],
    ["kind", { kind: "possible" as const }],
    ["via", { via: undefined }],
    ["advice", { advice: undefined }],
    ["sources", { sourceUrls: ["https://example.com/report"] }],
  ])("reports a different %s", (_name, overrides) => {
    const issues = incidentParityIssues([incident(), ja], [incident(), { ...ja, ...overrides }]);
    expect(issues).toHaveLength(1);
    expect(issues[0]).toMatch(/^incidents\[1\] differs between ja\/en/);
  });
});

describe("listIncidents", () => {
  it("lists every incident, newest first, then by slug", () => {
    const old = incident({ date: "2025-10-03" });
    const recent = incident({ date: "2026-12-10" });
    const entries = listIncidents([
      makeArticle("zeta", { incidents: [old, recent] }),
      makeArticle("none"),
      makeArticle("alpha", { incidents: [recent] }),
    ]);
    expect(entries.map(({ article, index, date }) => [article.slug, index, date])).toEqual([
      ["alpha", 0, "2026-12-10"],
      ["zeta", 1, "2026-12-10"],
      ["zeta", 0, "2025-10-03"],
    ]);
  });
});
