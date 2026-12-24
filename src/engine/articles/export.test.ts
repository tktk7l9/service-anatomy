import { describe, expect, it } from "vitest";
import { makeArticle } from "./__fixtures__/factories";
import { buildAnatomyExport } from "./export";

const BASE = "https://example.test";

describe("articles/export", () => {
  it("has site / terms / generatedAt / count at the top level", () => {
    const data = buildAnatomyExport([], BASE, "2026-07-17");
    expect(data.site).toBe(BASE);
    expect(data.generatedAt).toBe("2026-07-17");
    expect(data.count).toBe(0);
    expect(data.articles).toEqual([]);
    expect(data.terms.ja).toContain(BASE);
    expect(data.terms.en).toContain(BASE);
  });

  it("language-neutral fields take ja as canonical; localized fields include both languages", () => {
    const article = makeArticle("alpha", { title: "Alpha の解剖" }, { title: "Anatomy of Alpha" });
    const data = buildAnatomyExport([article], BASE, "2026-07-17");
    expect(data.count).toBe(1);

    const exported = data.articles[0];
    expect(exported.slug).toBe("alpha");
    expect(exported.url).toEqual({
      ja: `${BASE}/ja/articles/alpha`,
      en: `${BASE}/en/articles/alpha`,
    });
    expect(exported.title).toEqual({ ja: "Alpha の解剖", en: "Anatomy of Alpha" });
    expect(exported.category).toBe("game");
    expect(exported.tags).toEqual(["test-tag"]);
    expect(exported.origin).toBe("JP");
    expect(exported.serviceUrl).toBe("https://example.com");
    expect(exported.scores).toEqual({ product: 4, ux: 3.5, tech: 3, business: 4.5 });
    expect(exported.sources).toEqual([
      { label: { ja: "公式", en: "公式" }, url: "https://example.com", accessedAt: "2026-07-01" },
    ]);
  });

  it("affiliate (affiliate link) is not included in the public JSON", () => {
    const article = makeArticle("alpha", {
      affiliate: {
        url: "https://shopify.pxf.io/abc",
        program: "Shopify",
        impressionUrl: "https://pixel.example.net/0.gif?id=1",
      },
    });
    const exported = buildAnatomyExport([article], BASE, "2026-07-17").articles[0];
    expect(exported).not.toHaveProperty("affiliate");
    expect(JSON.stringify(exported)).not.toContain("pxf.io");
    // The impression pixel is tracking code for our own pages; it must not leak into the export either.
    expect(JSON.stringify(exported)).not.toContain("pixel.example.net");
  });

  it("aiTraining is written out in both languages, and only when both have it", () => {
    const training = (name: string, note: string) => ({
      plans: [{ name, use: "on" as const }],
      note,
      sourceUrls: ["https://example.com"],
    });
    const both = makeArticle(
      "both",
      { aiTraining: training("個人", "設定でオフにできる。") },
      { aiTraining: training("Individuals", "Can be turned off.") },
    );
    const jaOnly = makeArticle("ja-only", { aiTraining: training("個人", "設定でオフにできる。") }, {});
    const [first, second, third] = buildAnatomyExport(
      [both, jaOnly, makeArticle("none")],
      BASE,
      "2026-07-17",
    ).articles;
    expect(first.aiTraining).toEqual({
      plans: [{ name: { ja: "個人", en: "Individuals" }, use: "on" }],
      note: { ja: "設定でオフにできる。", en: "Can be turned off." },
      sourceUrls: ["https://example.com"],
    });
    expect(second).not.toHaveProperty("aiTraining");
    expect(third).not.toHaveProperty("aiTraining");
  });

  it("cancellation is written out in both languages, and only when both have it", () => {
    const answer = { ends: "at-once" as const, refund: "none" as const, sourceUrls: ["https://example.com"] };
    const ja = { cancellation: { ...answer, plan: "月額プラン", note: "月末に手続きをする。" } };
    const both = makeArticle("both", ja, {
      cancellation: { ...answer, plan: "Monthly plan", note: "Cancel at the end of the month." },
    });
    const [first, second] = buildAnatomyExport([both, makeArticle("ja-only", ja, {})], BASE, "2026-07-17").articles;
    expect(first.cancellation).toEqual({
      ...answer,
      plan: { ja: "月額プラン", en: "Monthly plan" },
      note: { ja: "月末に手続きをする。", en: "Cancel at the end of the month." },
    });
    expect(second).not.toHaveProperty("cancellation");
  });

  it("pricing is written out in both languages, and only when both have it", () => {
    const answer = { currency: "JPY" as const, free: true, sourceUrls: ["https://example.com"] };
    const terms = { monthly: 540, yearly: 5400, inApp: { monthly: 590 }, people: 6 };
    const ja = { pricing: { ...answer, plans: [{ ...terms, name: "家族" }], note: "ブラウザから申し込む。" } };
    const both = makeArticle("both", ja, {
      pricing: { ...answer, plans: [{ ...terms, name: "Family" }], note: "Sign up in a browser." },
    });
    const [first, second] = buildAnatomyExport([both, makeArticle("ja-only", ja, {})], BASE, "2026-07-17").articles;
    expect(first.pricing).toEqual({
      ...answer,
      plans: [{ ...terms, name: { ja: "家族", en: "Family" } }],
      note: { ja: "ブラウザから申し込む。", en: "Sign up in a browser." },
    });
    expect(second).not.toHaveProperty("pricing");
  });

  it("incidents are written out in both languages, and only when both have them", () => {
    const incident = { date: "2026-11-20", kind: "leaked" as const, sourceUrls: ["https://example.com"] };
    const jaIncidents = [
      { ...incident, via: "委託先", summary: "メールアドレスが漏えいした。", advice: "偽のメールに注意する。" },
      { ...incident, summary: "氏名が漏えいした。" },
    ];
    const both = makeArticle(
      "both",
      { incidents: jaIncidents },
      {
        incidents: [
          { ...incident, via: "a contractor", summary: "Email addresses leaked.", advice: "Beware of fake emails." },
          { ...incident, summary: "Names leaked." },
        ],
      },
    );
    const jaOnly = makeArticle("ja-only", { incidents: jaIncidents }, {});
    const [first, second] = buildAnatomyExport([both, jaOnly], BASE, "2026-07-17").articles;
    expect(first.incidents).toEqual([
      {
        ...incident,
        via: { ja: "委託先", en: "a contractor" },
        summary: { ja: "メールアドレスが漏えいした。", en: "Email addresses leaked." },
        advice: { ja: "偽のメールに注意する。", en: "Beware of fake emails." },
      },
      { ...incident, summary: { ja: "氏名が漏えいした。", en: "Names leaked." } },
    ]);
    expect(second).not.toHaveProperty("incidents");
  });

  it("upcoming is written out in both languages, and only when both have it", () => {
    const change = { date: "2027-02-01", kind: "price" as const, sourceUrls: ["https://example.com"] };
    const jaChanges = [
      { ...change, title: "月額が上がる", summary: "500円から600円になる。", advice: "年払いにする。" },
      { ...change, date: "2027-03", title: "旧版が終わる", summary: "旧版の提供を終える。" },
    ];
    const both = makeArticle(
      "both",
      { upcoming: jaChanges },
      {
        upcoming: [
          { ...change, title: "The price goes up", summary: "From ¥500 to ¥600.", advice: "Pay yearly." },
          { ...change, date: "2027-03", title: "The old version ends", summary: "It is withdrawn." },
        ],
      },
    );
    const jaOnly = makeArticle("ja-only", { upcoming: jaChanges }, {});
    const [first, second] = buildAnatomyExport([both, jaOnly], BASE, "2026-07-17").articles;
    expect(first.upcoming).toEqual([
      {
        ...change,
        title: { ja: "月額が上がる", en: "The price goes up" },
        summary: { ja: "500円から600円になる。", en: "From ¥500 to ¥600." },
        advice: { ja: "年払いにする。", en: "Pay yearly." },
      },
      {
        ...change,
        date: "2027-03",
        title: { ja: "旧版が終わる", en: "The old version ends" },
        summary: { ja: "旧版の提供を終える。", en: "It is withdrawn." },
      },
    ]);
    expect(second).not.toHaveProperty("upcoming");
  });

  it("techStack is written out preserving whether evidenceUrl is present", () => {
    const withUrl = {
      layer: "Frontend",
      name: "React",
      confidence: "confirmed" as const,
      evidence: "公式ブログ",
      evidenceUrl: "https://example.com/blog",
    };
    const article = makeArticle("beta", { techStack: [withUrl] });
    const [exported] = buildAnatomyExport([article], BASE, "2026-07-17").articles;
    expect(exported.techStack).toEqual([
      {
        layer: { ja: "Frontend", en: "Frontend" },
        name: "React",
        confidence: "confirmed",
        evidence: { ja: "公式ブログ", en: "公式ブログ" },
        evidenceUrl: "https://example.com/blog",
      },
    ]);

    const withoutUrl = makeArticle("gamma");
    const [plain] = buildAnatomyExport([withoutUrl], BASE, "2026-07-17").articles;
    expect(plain.techStack[0]).not.toHaveProperty("evidenceUrl");
  });
});
