import { describe, expect, it } from "vitest";
import { makeArticle, makeRawFrontmatter } from "./__fixtures__/factories";
import {
  compareInApp,
  formatPrice,
  groupByPricing,
  listAppMarkups,
  parsePricing,
  pricingParityIssues,
  type Pricing,
  type PricingPlan,
} from "./pricing";
import { parseFrontmatter } from "./schema";

const SOURCES = [{ label: "料金", url: "https://example.com/pricing", accessedAt: "2026-12-23" }];
const PLAN = { name: "Premium", monthly: 1280, yearly: 12800, inApp: { monthly: 1680 }, people: 6 };

function raw(overrides: Record<string, unknown> = {}) {
  return {
    pricing: {
      currency: "JPY",
      free: true,
      plans: [PLAN],
      note: "ブラウザから申し込む。",
      sourceUrls: ["https://example.com/pricing"],
      ...overrides,
    },
  };
}

function pricing(plans: PricingPlan[], overrides: Partial<Pricing> = {}): Pricing {
  return { currency: "JPY", free: true, plans, note: "note", sourceUrls: ["https://example.com"], ...overrides };
}

describe("parsePricing", () => {
  it("is undefined when not set", () => {
    expect(parsePricing({}, SOURCES, "ctx")).toBeUndefined();
    expect(parseFrontmatter(makeRawFrontmatter(), "ctx").pricing).toBeUndefined();
  });

  it("returns every field, and leaves out the ones that are not set", () => {
    expect(parsePricing(raw(), SOURCES, "ctx")).toEqual(raw().pricing);
    const plans = [{ name: "Plus", yearly: 47.88 }];
    expect(parsePricing(raw({ plans }), SOURCES, "ctx")?.plans).toStrictEqual(plans);
  });

  it("parseFrontmatter checks the URLs against the article's own sources", () => {
    const frontmatter = { ...makeRawFrontmatter(), ...raw({ sourceUrls: ["https://example.com"] }) };
    expect(parseFrontmatter(frontmatter, "ctx").pricing?.sourceUrls).toEqual(["https://example.com"]);
  });

  it.each([
    ["an unknown currency", { currency: "GBP" }, /pricing: currency must be one of JPY \| USD \| EUR/],
    ["free as text", { free: "yes" }, /free must be true or false/],
    ["no plans", { plans: [] }, /plans must be an array with at least one item/],
    ["a plan without a name", { plans: [{ monthly: 1 }] }, /plans\[0\]: name must be a non-empty string/],
    ["a plan without a price", { plans: [{ name: "A" }] }, /plans\[0\]: needs monthly or yearly/],
    ["a price as text", { plans: [{ name: "A", monthly: "980円" }] }, /plans\[0\]: monthly must be a number above 0/],
    ["a price of 0", { plans: [{ name: "A", yearly: 0 }] }, /plans\[0\]: yearly must be a number above 0/],
    [
      "an app price for another term",
      { plans: [{ name: "A", yearly: 100, inApp: { monthly: 10 } }] },
      /plans\[0\]\.inApp: needs an amount for the same term as the plan/,
    ],
    ["a plan for one person", { plans: [{ ...PLAN, people: 1 }] }, /people must be a whole number, 2 or more/],
    ["people as text", { plans: [{ ...PLAN, people: "6" }] }, /people must be a whole number, 2 or more/],
    ["no note", { note: "" }, /note must be a non-empty string/],
    [
      "a URL missing from sources",
      { sourceUrls: ["https://example.com/other"] },
      /sourceUrls must be listed in sources \(https:\/\/example\.com\/other\)/,
    ],
  ])("rejects %s", (_name, overrides, message) => {
    expect(() => parsePricing(raw(overrides), SOURCES, "ctx")).toThrow(message);
  });
});

describe("pricingParityIssues", () => {
  const ja = pricing([{ name: "1人用", monthly: 1080 }]);

  it("allows translated names and notes", () => {
    expect(pricingParityIssues(undefined, undefined)).toEqual([]);
    expect(pricingParityIssues(ja, pricing([{ name: "Individual", monthly: 1080 }], { note: "other" }))).toEqual([]);
  });

  it.each([
    ["another price", pricing([{ name: "Individual", monthly: 980 }])],
    ["another currency", pricing([{ name: "Individual", monthly: 1080 }], { currency: "USD" })],
    ["another free plan", pricing([{ name: "Individual", monthly: 1080 }], { free: false })],
    ["another app price", pricing([{ name: "Individual", monthly: 1080, inApp: { monthly: 1200 } }])],
    ["nothing", undefined],
  ])("reports %s", (_name, en) => {
    expect(pricingParityIssues(ja, en)).toEqual([expect.stringMatching(/^pricing differs between ja\/en/)]);
  });
});

describe("formatPrice", () => {
  it.each([
    [12800, "JPY", "12,800円", "¥12,800"],
    [1066.67, "JPY", "1,067円", "¥1,067"],
    [20, "USD", "20ドル", "$20"],
    [3.99, "USD", "3.99ドル", "$3.99"],
    [4.9, "EUR", "4.90ユーロ", "€4.90"],
  ] as const)("%s %s", (amount, currency, ja, en) => {
    expect(formatPrice(amount, currency, "ja")).toBe(ja);
    expect(formatPrice(amount, currency, "en")).toBe(en);
  });
});

describe("compareInApp", () => {
  it("compares month by month first, then the yearly price, never one with the other", () => {
    const plan = { name: "A", monthly: 540, yearly: 5400 };
    expect(compareInApp({ ...plan, inApp: { monthly: 590, yearly: 5900 } })).toEqual({
      term: "monthly",
      web: 540,
      inApp: 590,
      perYear: 600,
    });
    expect(compareInApp({ name: "A", yearly: 14400, inApp: { monthly: 1600, yearly: 15400 } })).toEqual({
      term: "yearly",
      web: 14400,
      inApp: 15400,
      perYear: 1000,
    });
    expect(compareInApp(plan)).toBeUndefined();
  });
});

describe("lists", () => {
  const app = (monthly: number, inApp: number): PricingPlan => ({ name: "A", monthly, inApp: { monthly: inApp } });
  const make = (slug: string, category: "media" | "ai-tool", value?: Pricing) =>
    makeArticle(slug, { category, pricing: value }, { category, pricing: value });
  const articles = [
    make("video", "media", pricing([{ name: "Lite", monthly: 780 }, app(1280, 1680)])),
    make("album", "media", pricing([app(540, 590), app(990, 1090)])),
    make("same", "media", pricing([app(300, 300)])),
    make("dollars", "ai-tool", pricing([app(10, 13)], { currency: "USD" })),
    make("silent", "ai-tool"),
  ];

  it("listAppMarkups gives the largest yen difference of each service, largest first", () => {
    expect(listAppMarkups(articles).map(({ article, planIndex, perYear }) => [article.slug, planIndex, perYear])).toEqual([
      ["video", 1, 4800],
      ["album", 1, 1200],
    ]);
  });

  it("groupByPricing keeps the order of the categories and sorts by slug", () => {
    expect(groupByPricing(articles).map((group) => [group.category, group.articles.map((a) => a.slug)])).toEqual([
      ["ai-tool", ["dollars"]],
      ["media", ["album", "same", "video"]],
    ]);
  });
});
