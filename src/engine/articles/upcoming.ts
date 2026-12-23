import { outlineIssues } from "@/engine/content/outline";
import {
  asRecord,
  fail,
  parseListedUrls,
  requireArray,
  requireString,
  type SourceRef,
} from "@/engine/content/validators";
import type { Article } from "./load";

// Announced changes that will touch the people who use a service: a price that goes up, terms that
// start to apply, a product that ends. Stated in the frontmatter (`upcoming`); /[locale]/upcoming,
// its calendar file, the article pages and /api/anatomy.json are built from that one place.
// An entry disappears from the pages by itself after its date.

export const CHANGE_KINDS = ["price", "terms", "ending", "feature"] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

export interface UpcomingChange {
  /** The day it takes effect, or "YYYY-MM" while only the month has been announced. */
  date: string;
  kind: ChangeKind;
  /** What changes, short enough for a calendar entry. The service's name is shown next to it. */
  title: string;
  /** What changes, from what to what, and for whom. */
  summary: string;
  /** What a person who uses the service can do before the day. */
  advice?: string;
  /** Each must also be listed in the article's sources, which hold the label and the date checked. */
  sourceUrls: string[];
}

const DAY_OR_MONTH = /^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/;

export function isMonthOnly(date: string): boolean {
  return date.length === "YYYY-MM".length;
}

/** The day after which the change is no longer ahead. Dates compare as strings, so 31 is fine for any month. */
export function lastDayAhead(date: string): string {
  return isMonthOnly(date) ? `${date}-31` : date;
}

export function parseUpcoming(
  obj: Record<string, unknown>,
  sources: readonly SourceRef[],
  context: string,
): UpcomingChange[] | undefined {
  if (obj.upcoming === undefined) {
    return undefined;
  }
  return requireArray(obj, "upcoming", context).map((raw, i) => {
    const entryContext = `${context}: upcoming[${i}]`;
    const entry = asRecord(raw, entryContext, "element");
    const date = requireString(entry, "date", entryContext);
    if (!DAY_OR_MONTH.test(date)) {
      fail(entryContext, 'date must be a quoted string in "YYYY-MM-DD" or "YYYY-MM" format');
    }
    const kind = requireString(entry, "kind", entryContext);
    if (!(CHANGE_KINDS as readonly string[]).includes(kind)) {
      fail(entryContext, `kind must be one of ${CHANGE_KINDS.join(" | ")}`);
    }
    return {
      date,
      kind: kind as ChangeKind,
      title: requireString(entry, "title", entryContext),
      summary: requireString(entry, "summary", entryContext),
      ...(entry.advice !== undefined && { advice: requireString(entry, "advice", entryContext) }),
      sourceUrls: parseListedUrls(entry, sources, entryContext),
    };
  });
}

/** Everything but the wording must be the same in both languages. */
export function upcomingParityIssues(
  ja: UpcomingChange[] | undefined,
  en: UpcomingChange[] | undefined,
): string[] {
  return outlineIssues("upcoming", ja, en, (change) => [
    change.date,
    change.kind,
    change.advice ? "advice" : "no advice",
    ...change.sourceUrls,
  ]);
}

/** The changes that are still ahead on `today` ("YYYY-MM-DD"), soonest first. */
export function changesAhead(changes: readonly UpcomingChange[] | undefined, today: string): UpcomingChange[] {
  return (changes ?? [])
    .filter((change) => lastDayAhead(change.date) >= today)
    .sort((a, b) => lastDayAhead(a.date).localeCompare(lastDayAhead(b.date)));
}

export interface ArticleChange {
  article: Article;
  /** Position in the article's `upcoming`, the same in both languages. */
  index: number;
  date: string;
}

/** Every change of the given articles that is still ahead on `today`, soonest first. */
export function listUpcoming(articles: readonly Article[], today: string): ArticleChange[] {
  return articles
    .flatMap((article) =>
      (article.ja.frontmatter.upcoming ?? []).map(({ date }, index) => ({ article, index, date })),
    )
    .filter(({ date }) => lastDayAhead(date) >= today)
    .sort(
      (a, b) =>
        lastDayAhead(a.date).localeCompare(lastDayAhead(b.date)) || a.article.slug.localeCompare(b.article.slug),
    );
}
