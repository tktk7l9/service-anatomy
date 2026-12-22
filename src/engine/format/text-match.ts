// Text matching for the filters above the listing pages (src/components/list-filter.tsx).

const KATAKANA = /[ァ-ヶ]/g;
const KATAKANA_TO_HIRAGANA = 0x60;

/**
 * Folds the differences a reader does not think about when typing: letter case, full-width and
 * half-width forms (NFKC), and katakana versus hiragana.
 */
export function foldText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(KATAKANA, (char) => String.fromCharCode(char.charCodeAt(0) - KATAKANA_TO_HIRAGANA));
}

/** The words of a query, folded. Spaces (full-width ones included) separate words. */
export function queryWords(query: string): string[] {
  return foldText(query).split(/\s+/).filter(Boolean);
}

/** True when the folded text contains every word. No words match everything. */
export function matchesWords(foldedText: string, words: readonly string[]): boolean {
  return words.every((word) => foldedText.includes(word));
}
