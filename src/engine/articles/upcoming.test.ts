import { describe, expect, it } from "vitest";
import { makeArticle, makeRawFrontmatter } from "./__fixtures__/factories";
import { parseFrontmatter } from "./schema";
import {
  CHANGE_KINDS,
  changesAhead,
  isMonthOnly,
  lastDayAhead,
  listUpcoming,
  parseUpcoming,
  upcomingParityIssues,
  type UpcomingChange,
} from "./upcoming";

const SOURCES = [
  { label: "お知らせ", url: "https://example.com/notice", accessedAt: "2026-12-23" },
  { label: "続報", url: "https://example.com/report", accessedAt: "2026-12-23" },
];

function change(overrides: Partial<UpcomingChange> = {}): UpcomingChange {
  return {
    date: "2027-02-01",
    kind: "price",
    title: "月額が上がる",
    summary: "月額が500円から600円になる。",
    sourceUrls: ["https://example.com/notice"],
    ...overrides,
  };
}

function parse(overrides: Record<string, unknown>) {
  return parseUpcoming({ upcoming: [{ ...change(), ...overrides }] }, SOURCES, "ctx");
}

describe("isMonthOnly / lastDayAhead", () => {
  it("a day is the last day itself, a month lasts to its end", () => {
    expect(isMonthOnly("2027-02-01")).toBe(false);
    expect(lastDayAhead("2027-02-01")).toBe("2027-02-01");
    expect(isMonthOnly("2027-02")).toBe(true);
    expect(lastDayAhead("2027-02") >= "2027-02-28").toBe(true);
    expect(lastDayAhead("2027-02") < "2027-03-01").toBe(true);
  });
});

describe("parseUpcoming", () => {
  it("is undefined when not set", () => {
    expect(parseUpcoming({}, SOURCES, "ctx")).toBeUndefined();
    expect(parseFrontmatter(makeRawFrontmatter(), "ctx").upcoming).toBeUndefined();
  });

  it("returns the entries as written, with and without the optional advice", () => {
    const full = change({ date: "2027-02", advice: "1月のうちに年払いへ切り替える。" });
    expect(parseUpcoming({ upcoming: [full, change()] }, SOURCES, "ctx")).toEqual([full, change()]);
  });

  it.each(CHANGE_KINDS)("accepts the kind %s", (kind) => {
    expect(parse({ kind })![0].kind).toBe(kind);
  });

  it("parseFrontmatter checks the URLs against the article's own sources", () => {
    const own = change({ sourceUrls: ["https://example.com"] });
    expect(parseFrontmatter({ ...makeRawFrontmatter(), upcoming: [own] }, "ctx").upcoming).toEqual([own]);
  });

  it.each([
    ["an unknown kind", { kind: "sale" }, /upcoming\[0\]: kind must be one of price \| terms \| ending \| feature/],
    ["a year alone", { date: "2027" }, /date must be a quoted string in "YYYY-MM-DD" or "YYYY-MM" format/],
    ["a month that does not exist", { date: "2027-13" }, /date must be a quoted string/],
    ["no title", { title: "" }, /title must be a non-empty string/],
    ["no summary", { summary: "" }, /summary must be a non-empty string/],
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
});

describe("upcomingParityIssues", () => {
  const ja = change({ advice: "切り替える。" });

  it("is empty when only the wording differs", () => {
    const en = change({ advice: "Switch.", title: "The price goes up", summary: "From ¥500 to ¥600." });
    expect(upcomingParityIssues([ja], [en])).toEqual([]);
  });

  it.each([
    ["date", { date: "2027-02-02" }],
    ["kind", { kind: "terms" as const }],
    ["advice", { advice: undefined }],
    ["sources", { sourceUrls: ["https://example.com/report"] }],
  ])("reports a different %s", (_name, overrides) => {
    expect(upcomingParityIssues([ja], [{ ...ja, ...overrides }])).toEqual([
      expect.stringMatching(/^upcoming\[0\] differs between ja\/en/),
    ]);
  });
});

describe("changesAhead", () => {
  it("keeps today and later, soonest first, with a month after the days in it", () => {
    const dates = ["2027-02", "2027-02-10", "2027-01-31", "2027-02-01"].map((date) => change({ date }));
    expect(changesAhead(dates, "2027-02-01").map(({ date }) => date)).toEqual(["2027-02-01", "2027-02-10", "2027-02"]);
  });

  it("is empty for an article without any", () => {
    expect(changesAhead(undefined, "2027-02-01")).toEqual([]);
  });
});

describe("listUpcoming", () => {
  it("lists what is ahead, soonest first, then by slug", () => {
    const soon = change({ date: "2027-02-01" });
    const later = change({ date: "2027-04-01" });
    const passed = change({ date: "2026-12-01" });
    const entries = listUpcoming(
      [
        makeArticle("zeta", { upcoming: [passed, later, soon] }),
        makeArticle("none"),
        makeArticle("alpha", { upcoming: [soon] }),
      ],
      "2026-12-23",
    );
    expect(entries.map(({ article, index, date }) => [article.slug, index, date])).toEqual([
      ["alpha", 0, "2027-02-01"],
      ["zeta", 2, "2027-02-01"],
      ["zeta", 1, "2027-04-01"],
    ]);
  });
});
