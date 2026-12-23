import {
  asRecord,
  fail,
  requireArray,
  requireIsoDate,
  requireString,
  type SourceRef,
} from "@/engine/content/validators";
import type { Article } from "./load";

// Leaks and break-ins that touched the people who use a service. Articles that describe one in the
// body also state it in the frontmatter (`incidents`), and /[locale]/incidents, the article pages
// and /api/anatomy.json are built from that one place.

/**
 * - leaked: data of users or customers left the service (the operator or a breach tracker says so)
 * - possible: the operator says it may have left, or that others could see it
 * - intrusion: someone broke in or tampered, and no leak of user data has been confirmed
 * - takeover: accounts of users were entered or misused
 */
export const INCIDENT_KINDS = ["leaked", "possible", "intrusion", "takeover"] as const;
export type IncidentKind = (typeof INCIDENT_KINDS)[number];

export interface Incident {
  /** The day the operator announced it; if unknown, the day it was reported or happened. */
  date: string;
  kind: IncidentKind;
  /** The outside company or tool it came through, when it was not the service's own system. */
  via?: string;
  /** Whose data, which data and how much, as the sources state it. */
  summary: string;
  /** What a person who uses the service can do. */
  advice?: string;
  /** Each must also be listed in the article's sources, which hold the label and the date checked. */
  sourceUrls: string[];
}

export function parseIncidents(
  obj: Record<string, unknown>,
  sources: readonly SourceRef[],
  context: string,
): Incident[] | undefined {
  if (obj.incidents === undefined) {
    return undefined;
  }
  return requireArray(obj, "incidents", context).map((raw, i) => {
    const entryContext = `${context}: incidents[${i}]`;
    const entry = asRecord(raw, entryContext, "element");
    const kind = requireString(entry, "kind", entryContext);
    if (!(INCIDENT_KINDS as readonly string[]).includes(kind)) {
      fail(entryContext, `kind must be one of ${INCIDENT_KINDS.join(" | ")}`);
    }
    return {
      date: requireIsoDate(entry, "date", entryContext),
      kind: kind as IncidentKind,
      ...(entry.via !== undefined && { via: requireString(entry, "via", entryContext) }),
      summary: requireString(entry, "summary", entryContext),
      ...(entry.advice !== undefined && { advice: requireString(entry, "advice", entryContext) }),
      sourceUrls: requireArray(entry, "sourceUrls", entryContext).map((url) => {
        const source = sources.find((candidate) => candidate.url === url);
        return source?.url ?? fail(entryContext, `sourceUrls must be listed in sources (${String(url)})`);
      }),
    };
  });
}

/** Everything but the wording must be the same in both languages. */
export function incidentParityIssues(ja: Incident[] | undefined, en: Incident[] | undefined): string[] {
  const outline = (incidents: Incident[] | undefined) =>
    (incidents ?? []).map((incident) =>
      [
        incident.date,
        incident.kind,
        incident.via ? "via" : "own",
        incident.advice ? "advice" : "no advice",
        ...incident.sourceUrls,
      ].join(" "),
    );
  const jaOutline = outline(ja);
  const enOutline = outline(en);
  if (jaOutline.length !== enOutline.length) {
    return [`incidents count differs between ja/en (ja=${jaOutline.length} / en=${enOutline.length})`];
  }
  return jaOutline.flatMap((entry, i) =>
    entry === enOutline[i] ? [] : [`incidents[${i}] differs between ja/en (ja=${entry} / en=${enOutline[i]})`],
  );
}

export interface ArticleIncident {
  article: Article;
  /** Position in the article's `incidents`, the same in both languages. */
  index: number;
  date: string;
}

/** Every incident of the given articles, newest first. */
export function listIncidents(articles: readonly Article[]): ArticleIncident[] {
  return articles
    .flatMap((article) =>
      (article.ja.frontmatter.incidents ?? []).map(({ date }, index) => ({ article, index, date })),
    )
    .sort((a, b) => b.date.localeCompare(a.date) || a.article.slug.localeCompare(b.article.slug));
}
