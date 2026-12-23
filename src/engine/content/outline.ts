/**
 * Compares a list that both languages of a file carry, apart from the wording: `outline` picks what
 * must be the same in each entry. Returns one message per difference.
 */
export function outlineIssues<T>(
  field: string,
  ja: readonly T[] | undefined,
  en: readonly T[] | undefined,
  outline: (entry: T) => string[],
): string[] {
  const jaEntries = (ja ?? []).map((entry) => outline(entry).join(" "));
  const enEntries = (en ?? []).map((entry) => outline(entry).join(" "));
  if (jaEntries.length !== enEntries.length) {
    return [`${field} count differs between ja/en (ja=${jaEntries.length} / en=${enEntries.length})`];
  }
  return jaEntries.flatMap((entry, i) =>
    entry === enEntries[i] ? [] : [`${field}[${i}] differs between ja/en (ja=${entry} / en=${enEntries[i]})`],
  );
}
