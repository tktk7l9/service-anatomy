import { asRecord, fail, parseListedUrls, requireString, type SourceRef } from "@/engine/content/validators";
import type { Article } from "./load";

// What happens to a paid plan once the user cancels it. Articles whose body answers this also state it
// in the frontmatter (`cancellation`), and /[locale]/cancel, the article pages, the comparison pages and
// /api/anatomy.json are all built from that one place.

/**
 * - at-once: the plan stops when the cancellation is completed
 * - varies: it depends on where the user signed up or on the contract
 * - period-end: the plan works until the end of the period already paid for
 *
 * The order is the order of the groups on /[locale]/cancel: the ones that cost a user days come first.
 */
export const CANCELLATION_ENDS = ["at-once", "varies", "period-end"] as const;
export type CancellationEnds = (typeof CANCELLATION_ENDS)[number];

/**
 * - none: the service says the unused days are not refunded
 * - conditional: refunded only in stated cases, e.g. within 30 days of the first payment
 * - unstated: the pages we checked do not say
 */
export const CANCELLATION_REFUNDS = ["none", "conditional", "unstated"] as const;
export type CancellationRefund = (typeof CANCELLATION_REFUNDS)[number];

export interface Cancellation {
  /** The paid plans the answer covers, e.g. "Plus, Pro". */
  plan: string;
  ends: CancellationEnds;
  refund: CancellationRefund;
  /** Until when to cancel, where, and what is kept or lost afterwards. */
  note: string;
  /** Each must also be listed in the article's sources, which hold the label and the date checked. */
  sourceUrls: string[];
}

function requireOneOf<T extends string>(
  record: Record<string, unknown>,
  field: string,
  values: readonly T[],
  context: string,
): T {
  const value = requireString(record, field, context);
  if (!(values as readonly string[]).includes(value)) {
    fail(context, `${field} must be one of ${values.join(" | ")}`);
  }
  return value as T;
}

export function parseCancellation(
  obj: Record<string, unknown>,
  sources: readonly SourceRef[],
  context: string,
): Cancellation | undefined {
  if (obj.cancellation === undefined) {
    return undefined;
  }
  const entryContext = `${context}: cancellation`;
  const record = asRecord(obj.cancellation, context, "cancellation");
  return {
    plan: requireString(record, "plan", entryContext),
    ends: requireOneOf(record, "ends", CANCELLATION_ENDS, entryContext),
    refund: requireOneOf(record, "refund", CANCELLATION_REFUNDS, entryContext),
    note: requireString(record, "note", entryContext),
    sourceUrls: parseListedUrls(record, sources, entryContext),
  };
}

/** The answers and their sources must be the same in both languages; plan names and notes are translated. */
export function cancellationParityIssues(ja: Cancellation | undefined, en: Cancellation | undefined): string[] {
  const describeValue = (value: Cancellation | undefined) =>
    value ? [value.ends, value.refund, ...value.sourceUrls].join(",") : "none set";
  return describeValue(ja) === describeValue(en)
    ? []
    : [`cancellation differs between ja/en (ja=${describeValue(ja)} / en=${describeValue(en)})`];
}

export interface CancellationGroup {
  ends: CancellationEnds;
  /** Sorted by slug. */
  articles: Article[];
}

/** Articles that state `cancellation`, grouped by when the plan ends. Empty groups are dropped. */
export function groupByCancellation(articles: readonly Article[]): CancellationGroup[] {
  return CANCELLATION_ENDS.map((ends) => ({
    ends,
    articles: articles
      .filter((article) => article.ja.frontmatter.cancellation?.ends === ends)
      .sort((a, b) => a.slug.localeCompare(b.slug)),
  })).filter((group) => group.articles.length > 0);
}
