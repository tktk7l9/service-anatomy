// Shared primitives for the hand-written frontmatter validators (used by every content type: articles, comparisons, etc.).
// No zod (the policy is to test every branch at 100% coverage, so we add no dependency and
// failure messages include the file name). Dates must be written as quoted strings by convention —
// if gray-matter converts a bare YAML date into a Date, the string check rejects it.

export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
export const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface SourceRef {
  label: string;
  url: string;
  accessedAt: string;
}

export function fail(context: string, message: string): never {
  throw new Error(`${context}: ${message}`);
}

export function asRecord(value: unknown, context: string, label: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    fail(context, `${label} must be an object`);
  }
  return value as Record<string, unknown>;
}

export function requireString(obj: Record<string, unknown>, key: string, context: string): string {
  const value = obj[key];
  if (typeof value !== "string" || value.trim() === "") {
    fail(context, `${key} must be a non-empty string`);
  }
  return value;
}

export function requireIsoDate(obj: Record<string, unknown>, key: string, context: string): string {
  const value = requireString(obj, key, context);
  if (!ISO_DATE.test(value)) {
    fail(context, `${key} must be a quoted string in "YYYY-MM-DD" format`);
  }
  return value;
}

/** TDnet deletes every filing after about a month. The company's own investor pages keep the same PDF. */
const SHORT_LIVED_URL = /^https:\/\/www\.release\.tdnet\.info\//;

export function requireHttpsUrl(obj: Record<string, unknown>, key: string, context: string): string {
  const value = requireString(obj, key, context);
  if (!value.startsWith("https://")) {
    fail(context, `${key} must be a URL starting with https://`);
  }
  if (SHORT_LIVED_URL.test(value)) {
    fail(context, `${key} points to TDnet, which deletes filings after about a month: link the company's own copy`);
  }
  return value;
}

export function requireArray(obj: Record<string, unknown>, key: string, context: string): unknown[] {
  const value = obj[key];
  if (!Array.isArray(value) || value.length === 0) {
    fail(context, `${key} must be an array with at least one item`);
  }
  return value;
}

export function parseSources(obj: Record<string, unknown>, context: string): SourceRef[] {
  const urls = new Set<string>();
  return requireArray(obj, "sources", context).map((raw, i) => {
    const sourceContext = `${context}: sources[${i}]`;
    const record = asRecord(raw, sourceContext, "element");
    const url = requireHttpsUrl(record, "url", sourceContext);
    if (urls.has(url)) {
      fail(sourceContext, `url is already listed (${url})`);
    }
    urls.add(url);
    return {
      label: requireString(record, "label", sourceContext),
      url,
      accessedAt: requireIsoDate(record, "accessedAt", sourceContext),
    };
  });
}

/** The `sourceUrls` of a frontmatter entry: each must also be listed in the file's sources, which hold the label. */
export function parseListedUrls(
  obj: Record<string, unknown>,
  sources: readonly SourceRef[],
  context: string,
): string[] {
  return requireArray(obj, "sourceUrls", context).map((url) => {
    const source = sources.find((candidate) => candidate.url === url);
    return source?.url ?? fail(context, `sourceUrls must be listed in sources (${String(url)})`);
  });
}
