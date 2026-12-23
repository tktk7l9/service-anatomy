import type { Locale } from "@/i18n/config";

// Paragraphs that read as a wall of text on a phone. The limits are about 20 lines at the mobile
// text width; articles had single paragraphs of up to 1,800 characters before the check existed.

export const PARAGRAPH_LIMITS: Record<Locale, number> = { ja: 480, en: 1000 };

const BLOCK_START = /^(?:#|[-*] |\d+\. |\||:::?|>|```)/;

/** The paragraphs of a Markdown body longer than `limit` characters. Lists, tables and headings are not counted. */
export function longParagraphs(body: string, limit: number): string[] {
  // One line per paragraph is how every body is written, so lines and paragraphs are the same here.
  return body.split("\n").filter((line) => line.length > limit && !BLOCK_START.test(line));
}
