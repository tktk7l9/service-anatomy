import { locales, type Localized } from "@/i18n/config";
import type { AiTrainingUse } from "./ai-training";
import type { CancellationEnds, CancellationRefund } from "./cancellation";
import type { IncidentKind } from "./incidents";
import type { Article } from "./load";
import type { Currency, PriceTerms } from "./pricing";
import type { Confidence, Scores } from "./schema";
import type { CategoryId } from "./taxonomy";
import type { ChangeKind } from "./upcoming";

// Pure functions to publish the structured data of all articles as JSON (/api/anatomy.json).
// Language-neutral fields (NEUTRAL_KEYS in parity.ts + name/confidence/evidenceUrl etc.)
// take the ja side as authoritative; localized fields include both languages as Localized<string>.

export interface AnatomyTechEntry {
  layer: Localized<string>;
  name: string;
  confidence: Confidence;
  evidence: Localized<string>;
  evidenceUrl?: string;
}

export interface AnatomySource {
  label: Localized<string>;
  url: string;
  accessedAt: string;
}

/** Whether user content trains AI. The values of `use` are described in ai-training.ts. */
export interface AnatomyAiTraining {
  plans: { name: Localized<string>; use: AiTrainingUse }[];
  note: Localized<string>;
  sourceUrls: string[];
}

/** What happens to a paid plan once it is cancelled. The values are described in cancellation.ts. */
export interface AnatomyCancellation {
  plan: Localized<string>;
  ends: CancellationEnds;
  refund: CancellationRefund;
  note: Localized<string>;
  sourceUrls: string[];
}

/** What it costs one person or family. The fields are described in pricing.ts. */
export interface AnatomyPricing {
  currency: Currency;
  free: boolean;
  plans: (PriceTerms & { name: Localized<string>; inApp?: PriceTerms; people?: number })[];
  note: Localized<string>;
  sourceUrls: string[];
}

/** An announced change that will touch users. The fields are described in upcoming.ts. */
export interface AnatomyChange {
  date: string;
  kind: ChangeKind;
  title: Localized<string>;
  summary: Localized<string>;
  advice?: Localized<string>;
  sourceUrls: string[];
}

/** A leak or break-in that touched users. The fields are described in incidents.ts. */
export interface AnatomyIncident {
  date: string;
  kind: IncidentKind;
  via?: Localized<string>;
  summary: Localized<string>;
  advice?: Localized<string>;
  sourceUrls: string[];
}

export interface AnatomyArticle {
  slug: string;
  url: Localized<string>;
  service: Localized<string>;
  title: Localized<string>;
  description: Localized<string>;
  category: CategoryId;
  tags: string[];
  vendor: Localized<string>;
  origin: string;
  serviceUrl: string;
  publishedAt: string;
  updatedAt: string;
  lastVerified: string;
  scores: Scores;
  techStack: AnatomyTechEntry[];
  sources: AnatomySource[];
  aiTraining?: AnatomyAiTraining;
  cancellation?: AnatomyCancellation;
  pricing?: AnatomyPricing;
  incidents?: AnatomyIncident[];
  /** All of the article's entries; those with a past date have taken effect. */
  upcoming?: AnatomyChange[];
}

export interface AnatomyExport {
  site: string;
  terms: Localized<string>;
  generatedAt: string;
  count: number;
  articles: AnatomyArticle[];
}

function localized(article: Article, pick: (file: Article["ja"]) => string): Localized<string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, pick(article[locale])]),
  ) as Localized<string>;
}

function exportAiTraining(article: Article): AnatomyAiTraining | undefined {
  const ja = article.ja.frontmatter.aiTraining;
  const en = article.en.frontmatter.aiTraining;
  if (!ja || !en) {
    return undefined;
  }
  return {
    plans: ja.plans.map((plan, i) => ({ name: { ja: plan.name, en: en.plans[i].name }, use: plan.use })),
    note: { ja: ja.note, en: en.note },
    sourceUrls: ja.sourceUrls,
  };
}

function exportCancellation(article: Article): AnatomyCancellation | undefined {
  const ja = article.ja.frontmatter.cancellation;
  const en = article.en.frontmatter.cancellation;
  if (!ja || !en) {
    return undefined;
  }
  return {
    plan: { ja: ja.plan, en: en.plan },
    ends: ja.ends,
    refund: ja.refund,
    note: { ja: ja.note, en: en.note },
    sourceUrls: ja.sourceUrls,
  };
}

function exportPricing(article: Article): AnatomyPricing | undefined {
  const ja = article.ja.frontmatter.pricing;
  const en = article.en.frontmatter.pricing;
  if (!ja || !en) {
    return undefined;
  }
  return {
    currency: ja.currency,
    free: ja.free,
    plans: ja.plans.map((plan, i) => ({ ...plan, name: { ja: plan.name, en: en.plans[i].name } })),
    note: { ja: ja.note, en: en.note },
    sourceUrls: ja.sourceUrls,
  };
}

function exportIncidents(article: Article): AnatomyIncident[] | undefined {
  const ja = article.ja.frontmatter.incidents;
  const en = article.en.frontmatter.incidents;
  if (!ja || !en) {
    return undefined;
  }
  // The parity check requires the optional texts to be present in both languages or in neither.
  return ja.map((incident, i) => ({
    date: incident.date,
    kind: incident.kind,
    ...(incident.via && { via: { ja: incident.via, en: en[i].via! } }),
    summary: { ja: incident.summary, en: en[i].summary },
    ...(incident.advice && { advice: { ja: incident.advice, en: en[i].advice! } }),
    sourceUrls: incident.sourceUrls,
  }));
}

function exportUpcoming(article: Article): AnatomyChange[] | undefined {
  const ja = article.ja.frontmatter.upcoming;
  const en = article.en.frontmatter.upcoming;
  if (!ja || !en) {
    return undefined;
  }
  return ja.map((change, i) => ({
    date: change.date,
    kind: change.kind,
    title: { ja: change.title, en: en[i].title },
    summary: { ja: change.summary, en: en[i].summary },
    ...(change.advice && { advice: { ja: change.advice, en: en[i].advice! } }),
    sourceUrls: change.sourceUrls,
  }));
}

function exportArticle(article: Article, baseUrl: string): AnatomyArticle {
  const ja = article.ja.frontmatter;
  const aiTraining = exportAiTraining(article);
  const cancellation = exportCancellation(article);
  const pricing = exportPricing(article);
  const incidents = exportIncidents(article);
  const upcoming = exportUpcoming(article);
  return {
    slug: article.slug,
    url: Object.fromEntries(
      locales.map((locale) => [locale, `${baseUrl}/${locale}/articles/${article.slug}`]),
    ) as Localized<string>,
    service: localized(article, (file) => file.frontmatter.service),
    title: localized(article, (file) => file.frontmatter.title),
    description: localized(article, (file) => file.frontmatter.description),
    category: ja.category,
    tags: ja.tags,
    vendor: localized(article, (file) => file.frontmatter.vendor),
    origin: ja.origin,
    serviceUrl: ja.serviceUrl,
    publishedAt: ja.publishedAt,
    updatedAt: ja.updatedAt,
    lastVerified: ja.lastVerified,
    scores: ja.scores,
    techStack: ja.techStack.map((entry, i) => ({
      layer: { ja: entry.layer, en: article.en.frontmatter.techStack[i].layer },
      name: entry.name,
      confidence: entry.confidence,
      evidence: { ja: entry.evidence, en: article.en.frontmatter.techStack[i].evidence },
      ...(entry.evidenceUrl !== undefined && { evidenceUrl: entry.evidenceUrl }),
    })),
    sources: ja.sources.map((source, i) => ({
      label: { ja: source.label, en: article.en.frontmatter.sources[i].label },
      url: source.url,
      accessedAt: source.accessedAt,
    })),
    ...(aiTraining && { aiTraining }),
    ...(cancellation && { cancellation }),
    ...(pricing && { pricing }),
    ...(incidents && { incidents }),
    ...(upcoming && { upcoming }),
  };
}

/** Converts all articles into a machine-readable public dataset. */
export function buildAnatomyExport(
  articles: Article[],
  baseUrl: string,
  generatedAt: string,
): AnatomyExport {
  return {
    site: baseUrl,
    terms: {
      ja: `Service Anatomy（${baseUrl}）の全記事の構造化データです。公開情報に基づく編集部の分析で、推測を含み、スコアは主観的評価です。引用・集計の際は出典として本サイトへのリンクを明記してください。`,
      en: `Structured data for all Service Anatomy articles (${baseUrl}). Editorial analysis based on public information; includes speculation, and scores are subjective ratings. When quoting or aggregating, please credit Service Anatomy with a link.`,
    },
    generatedAt,
    count: articles.length,
    articles: articles.map((article) => exportArticle(article, baseUrl)),
  };
}
