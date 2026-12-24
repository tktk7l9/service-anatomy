import {
  asRecord,
  fail,
  KEBAB_CASE,
  parseSources,
  requireArray,
  requireHttpsUrl,
  requireIsoDate,
  requireString,
  type SourceRef,
} from "@/engine/content/validators";
import { parseExpires, type ExpiringClaim } from "@/engine/content/expires";
import { parseAiTraining, type AiTraining } from "./ai-training";
import { parseCancellation, type Cancellation } from "./cancellation";
import { parseIncidents, type Incident } from "./incidents";
import { parsePricing, type Pricing } from "./pricing";
import { parseUpcoming, type UpcomingChange } from "./upcoming";
import { isCategoryId, type CategoryId } from "./taxonomy";

// Hand-written validator for article frontmatter. Shared primitives live in engine/content/validators.ts
// (shared with other content types such as comparisons). scores/techStack/revisions are article-specific.

export type { SourceRef };

const CONFIDENCE_LEVELS = ["confirmed", "likely", "speculative"] as const;
export type Confidence = (typeof CONFIDENCE_LEVELS)[number];

export const SCORE_AXES = ["product", "ux", "tech", "business"] as const;
export type ScoreAxis = (typeof SCORE_AXES)[number];
export type Scores = Record<ScoreAxis, number>;

export interface TechStackEntry {
  layer: string;
  name: string;
  confidence: Confidence;
  evidence: string;
  evidenceUrl?: string;
}

/** One checkpoint of periodic re-anatomy. Keeps past scores and findings in note. */
export interface RevisionEntry {
  date: string;
  scores: Scores;
  note: string;
}

/**
 * Affiliate link. ja/en carry the same URLs (verified by parity.ts). Not included in the public JSON.
 * impressionUrl is the 1x1 impression-tracking image that an affiliate network (ASP) ships next to
 * the link in its ad code. Set it whenever the network's code has one, so the code is used as provided.
 * label is the text of the network's text ad, copied verbatim: networks forbid rewording it, so when
 * it is set the link shows exactly this string in every locale. Without it the site's own CTA is used.
 * sameWindow opens the link in the same tab instead of a new one. It is off by default; set it only
 * when the program's terms forbid making links open a new browser window (Google Workspace's
 * referral and affiliate terms do).
 */
export interface AffiliateLink {
  url: string;
  program: string;
  impressionUrl?: string;
  label?: string;
  sameWindow?: boolean;
}

export interface ArticleFrontmatter {
  service: string;
  title: string;
  description: string;
  lead: string;
  category: CategoryId;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  lastVerified: string;
  serviceUrl: string;
  vendor: string;
  origin: string;
  heroTheme: string;
  scores: Scores;
  techStack: TechStackEntry[];
  sources: SourceRef[];
  /** Periodic re-anatomy history. Chronological (old→new). The current frontmatter.scores holds the latest values. */
  revisions?: RevisionEntry[];
  /** Affiliate link (optional). Only articles with one get the "PR" box at the end. */
  affiliate?: AffiliateLink;
  /** Time-limited statements in the body, listed for review after their last valid day (see engine/content/expires.ts). */
  expires?: ExpiringClaim[];
  /** Whether user content trains AI, per plan (see ai-training.ts). Set it when the body answers this. */
  aiTraining?: AiTraining;
  /** What happens to a paid plan once it is cancelled (see cancellation.ts). Set it when the body answers this. */
  cancellation?: Cancellation;
  /** What it costs one person or family (see pricing.ts). Set it when people pay for the service themselves. */
  pricing?: Pricing;
  /** Leaks and break-ins that touched users (see incidents.ts). Set it when the body describes one. */
  incidents?: Incident[];
  /** Announced changes users should know about (see upcoming.ts). Set it when the body announces one. */
  upcoming?: UpcomingChange[];
}

function parseCategory(obj: Record<string, unknown>, context: string): CategoryId {
  const value = requireString(obj, "category", context);
  if (!isCategoryId(value)) {
    fail(context, `category "${value}" is not defined (see taxonomy.ts)`);
  }
  return value;
}

function parseTags(obj: Record<string, unknown>, context: string): string[] {
  const values = requireArray(obj, "tags", context);
  return values.map((tag, i) => {
    if (typeof tag !== "string" || !KEBAB_CASE.test(tag)) {
      fail(context, `tags[${i}] must be a kebab-case string`);
    }
    return tag;
  });
}

function parseScoresValue(value: unknown, context: string, label: string): Scores {
  const record = asRecord(value, context, label);
  const scores = {} as Scores;
  for (const axis of SCORE_AXES) {
    const v = record[axis];
    if (typeof v !== "number" || v < 0 || v > 5 || (v * 2) % 1 !== 0) {
      fail(context, `scores.${axis} must be a number from 0 to 5 in steps of 0.5`);
    }
    scores[axis] = v;
  }
  return scores;
}

function parseScores(obj: Record<string, unknown>, context: string): Scores {
  return parseScoresValue(obj.scores, context, "scores");
}

function parseRevisions(obj: Record<string, unknown>, context: string): RevisionEntry[] | undefined {
  if (obj.revisions === undefined) {
    return undefined;
  }
  const values = requireArray(obj, "revisions", context);
  return values.map((raw, i) => {
    const entryContext = `${context}: revisions[${i}]`;
    const record = asRecord(raw, entryContext, "element");
    return {
      date: requireIsoDate(record, "date", entryContext),
      scores: parseScoresValue(record.scores, entryContext, "scores"),
      note: requireString(record, "note", entryContext),
    };
  });
}

function parseTechStack(obj: Record<string, unknown>, context: string): TechStackEntry[] {
  const values = requireArray(obj, "techStack", context);
  return values.map((raw, i) => {
    const entryContext = `${context}: techStack[${i}]`;
    const record = asRecord(raw, entryContext, "element");
    const confidence = requireString(record, "confidence", entryContext);
    if (!(CONFIDENCE_LEVELS as readonly string[]).includes(confidence)) {
      fail(entryContext, `confidence must be one of ${CONFIDENCE_LEVELS.join(" | ")}`);
    }
    const entry: TechStackEntry = {
      layer: requireString(record, "layer", entryContext),
      name: requireString(record, "name", entryContext),
      confidence: confidence as Confidence,
      evidence: requireString(record, "evidence", entryContext),
    };
    if (record.evidenceUrl !== undefined) {
      entry.evidenceUrl = requireHttpsUrl(record, "evidenceUrl", entryContext);
    }
    if (entry.confidence === "confirmed" && entry.evidenceUrl === undefined) {
      fail(entryContext, `evidenceUrl (primary source) is required when confidence is confirmed`);
    }
    return entry;
  });
}

// The impression pixel's origin goes into the CSP img-src, so it must be a concrete https origin:
// parseable, no wildcard host, no credentials, no whitespace.
function requireImpressionUrl(record: Record<string, unknown>, context: string): string {
  const value = requireHttpsUrl(record, "impressionUrl", context);
  const url = URL.canParse(value) ? new URL(value) : undefined;
  if (!url || /\s/.test(value) || url.hostname.includes("*") || url.username !== "" || url.password !== "") {
    fail(context, `impressionUrl must be a plain https URL with a concrete host (no wildcard, credentials or spaces)`);
  }
  return value;
}

const AFFILIATE_LABEL_MAX_LENGTH = 120;

// The network's ad text: one line, shown as-is. Only the surrounding whitespace is dropped.
function requireAffiliateLabel(record: Record<string, unknown>, context: string): string {
  const value = requireString(record, "label", context).trim();
  if (/[\r\n\u2028\u2029]/.test(value)) {
    fail(context, `label must be a single line`);
  }
  if ([...value].length > AFFILIATE_LABEL_MAX_LENGTH) {
    fail(context, `label must be at most ${AFFILIATE_LABEL_MAX_LENGTH} characters`);
  }
  return value;
}

function parseAffiliate(obj: Record<string, unknown>, context: string): AffiliateLink | undefined {
  if (obj.affiliate === undefined) {
    return undefined;
  }
  const record = asRecord(obj.affiliate, context, "affiliate");
  const entryContext = `${context}: affiliate`;
  const affiliate: AffiliateLink = {
    url: requireHttpsUrl(record, "url", entryContext),
    program: requireString(record, "program", entryContext),
  };
  if (record.impressionUrl !== undefined) {
    affiliate.impressionUrl = requireImpressionUrl(record, entryContext);
  }
  if (record.label !== undefined) {
    affiliate.label = requireAffiliateLabel(record, entryContext);
  }
  if (record.sameWindow !== undefined) {
    if (typeof record.sameWindow !== "boolean") {
      fail(entryContext, `sameWindow must be true or false`);
    }
    if (record.sameWindow) {
      affiliate.sameWindow = true;
    }
  }
  return affiliate;
}

export function parseFrontmatter(data: unknown, context: string): ArticleFrontmatter {
  const obj = asRecord(data, context, "frontmatter");
  const sources = parseSources(obj, context);
  return {
    service: requireString(obj, "service", context),
    title: requireString(obj, "title", context),
    description: requireString(obj, "description", context),
    lead: requireString(obj, "lead", context),
    category: parseCategory(obj, context),
    tags: parseTags(obj, context),
    publishedAt: requireIsoDate(obj, "publishedAt", context),
    updatedAt: requireIsoDate(obj, "updatedAt", context),
    lastVerified: requireIsoDate(obj, "lastVerified", context),
    serviceUrl: requireHttpsUrl(obj, "serviceUrl", context),
    vendor: requireString(obj, "vendor", context),
    origin: requireString(obj, "origin", context),
    heroTheme: requireString(obj, "heroTheme", context),
    scores: parseScores(obj, context),
    techStack: parseTechStack(obj, context),
    sources,
    revisions: parseRevisions(obj, context),
    affiliate: parseAffiliate(obj, context),
    expires: parseExpires(obj, context),
    aiTraining: parseAiTraining(obj, sources, context),
    cancellation: parseCancellation(obj, sources, context),
    pricing: parsePricing(obj, sources, context),
    incidents: parseIncidents(obj, sources, context),
    upcoming: parseUpcoming(obj, sources, context),
  };
}
