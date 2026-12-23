import { describe, expect, it } from "vitest";
import { makeArticle, makeArticleFile } from "./__fixtures__/factories";
import { collectTech, filterByTech, techRefs, techSlug, techTokens, techUses } from "./tech";

describe("techTokens", () => {
  it.each([
    ["Unreal Engine", ["Unreal Engine"]],
    ["Next.js (App Router)", ["Next.js"]],
    ["Steam (Workshop / Cloud)", ["Steam"]],
    ["Epic Online Services (EOS)", ["Epic Online Services"]],
    ["Terraform / Argo CD / GitHub Actions", ["Terraform", "Argo CD", "GitHub Actions"]],
    ["Turso (SQLite) + Drizzle", ["Turso", "Drizzle"]],
    ["FFmpeg / TensorFlow etc.", ["FFmpeg", "TensorFlow"]],
    ["Google / OpenAI / Groq", ["Google", "OpenAI", "Groq"]],
    ["（注釈のみ）", []],
  ] as const)("%s → %j", (name, expected) => {
    expect(techTokens(name)).toEqual([...expected]);
  });

  it.each([
    ["Google Cloud Pub/Sub (migrated from Kafka)", ["Google Cloud Pub/Sub"]],
    ["Pub/Sub", ["Pub/Sub"]],
    ["CI/CD", ["CI/CD"]],
    ["TCP/IP + I/O", ["TCP/IP", "I/O"]],
    ["REST API + @hostinger/mcp", ["REST API", "@hostinger/mcp"]],
  ] as const)("keeps an unspaced slash inside a name: %s → %j", (name, expected) => {
    expect(techTokens(name)).toEqual([...expected]);
  });

  it.each([
    ["Anthropic / OpenAI / Google", ["Anthropic", "OpenAI", "Google"]],
    ["PDS / Relay / AppView (role separation)", ["PDS", "Relay", "AppView"]],
    ["Pub/Sub / Cloud Tasks", ["Pub/Sub", "Cloud Tasks"]],
    ["React /Vue", ["React", "Vue"]],
    ["React/ Vue", ["React", "Vue"]],
  ] as const)("splits on a slash with whitespace on either side: %s → %j", (name, expected) => {
    expect(techTokens(name)).toEqual([...expected]);
  });
});

describe("techSlug", () => {
  it.each([
    ["Next.js", "next-js"],
    ["Argo CD", "argo-cd"],
    ["Epic Online Services", "epic-online-services"],
    ["C++", "c"],
    ["Google Cloud Pub/Sub", "google-cloud-pub-sub"],
    ["日本語トークン", ""],
  ] as const)("%s → %s", (token, expected) => {
    expect(techSlug(token)).toBe(expected);
  });
});

describe("techRefs", () => {
  it("excludes tokens that cannot be slugified and duplicates", () => {
    expect(techRefs("React / 日本語 / React")).toEqual([{ slug: "react", name: "React" }]);
  });
});

function articleWithTech(slug: string, names: string[]) {
  const article = makeArticle(slug);
  const techStack = names.map((name) => ({
    layer: "L",
    name,
    confidence: "likely" as const,
    evidence: "t",
  }));
  article.ja = makeArticleFile({ techStack });
  article.en = makeArticleFile({ techStack });
  return article;
}

const articles = [
  articleWithTech("a", ["Next.js (App Router)", "Vercel"]),
  articleWithTech("b", ["Vercel", "Electron"]),
  articleWithTech("c", ["Vercel / Next.js", "Vercel"]),
];

describe("collectTech", () => {
  it("counts by article, counting duplicates within an article once", () => {
    expect(collectTech(articles)).toEqual([
      { slug: "vercel", name: "Vercel", count: 3 },
      { slug: "next-js", name: "Next.js", count: 2 },
      { slug: "electron", name: "Electron", count: 1 },
    ]);
  });

  it("empty for an empty array", () => {
    expect(collectTech([])).toEqual([]);
  });
});

describe("techUses", () => {
  const uses = (slug: string, locale: "ja" | "en" = "ja") =>
    techUses(articles, slug, locale).map(({ article, entry }) => [article.slug, entry.name]);

  it("returns every row that names the tech, in article order", () => {
    expect(uses("next-js")).toEqual([
      ["a", "Next.js (App Router)"],
      ["c", "Vercel / Next.js"],
    ]);
    // An article with two rows for the same tech gives both
    expect(uses("vercel").filter(([slug]) => slug === "c")).toHaveLength(2);
    expect(uses("no-such")).toEqual([]);
  });

  it("takes the rows of the given language", () => {
    const row = (evidence: string) => ({
      techStack: [{ layer: "Web", name: "React", confidence: "likely" as const, evidence }],
    });
    const article = makeArticle("a", row("日本語"), row("English"));
    expect(techUses([article], "react", "en")[0].entry.evidence).toBe("English");
    expect(techUses([article], "react", "ja")[0].entry.evidence).toBe("日本語");
  });
});

describe("filterByTech", () => {
  it("returns only articles using the tech, in original order", () => {
    expect(filterByTech(articles, "next-js").map((a) => a.slug)).toEqual(["a", "c"]);
    expect(filterByTech(articles, "no-such")).toEqual([]);
  });
});
