"use client";

import { useEffect, useId, useRef, useState } from "react";
import { foldText, matchesWords, queryWords } from "@/engine/format/text-match";

const QUERY_PARAM = "q";
// Browsers limit how often a page may call replaceState (Safari throws after 100 calls in 30 s).
const URL_DELAY_MS = 300;

/** Keeps the query in the URL, so going back from an article finds the list still filtered. */
function writeQueryToUrl(query: string): void {
  const url = new URL(window.location.href);
  if ((url.searchParams.get(QUERY_PARAM) ?? "") === query) return;
  if (query) url.searchParams.set(QUERY_PARAM, query);
  else url.searchParams.delete(QUERY_PARAM);
  window.history.replaceState(null, "", url);
}

/**
 * Filter box above a long list. It hides the items of the list with the given id whose text does
 * not contain every typed word. It works on the rendered items instead of taking them as props:
 * props of a client component are written into the page a second time (the RSC payload), and these
 * lists have up to 1,100 entries. React never sets `hidden` on the items, so it does not undo it.
 */
export function ListFilter({
  listId,
  label,
  countTemplate,
  emptyMessage,
}: {
  listId: string;
  label: string;
  /** Contains "{count}". */
  countTemplate: string;
  emptyMessage: string;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<{ element: HTMLElement; text: string }[] | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** Number of items shown, or null while nothing is typed. */
  const [shown, setShown] = useState<number | null>(null);

  function applyFilter(query: string) {
    itemsRef.current ??= [...(document.getElementById(listId)?.children ?? [])].map((element) => ({
      element: element as HTMLElement,
      text: foldText(element.textContent ?? ""),
    }));
    const words = queryWords(query);
    let count = 0;
    for (const { element, text } of itemsRef.current) {
      const matches = matchesWords(text, words);
      element.hidden = !matches;
      if (matches) count += 1;
    }
    setShown(words.length > 0 ? count : null);
  }

  // The page is static, so a query in the URL, or one typed before hydration, is applied here.
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const initial = input.value || new URLSearchParams(window.location.search).get(QUERY_PARAM) || "";
    if (initial) {
      input.value = initial;
      applyFilter(initial);
    }
    return () => clearTimeout(timerRef.current);
    // Runs once: the list and the box are rendered together and never change on their own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div role="search" className="list-filter">
      <label htmlFor={inputId}>{label}</label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        autoComplete="off"
        onChange={(event) => {
          const query = event.target.value;
          applyFilter(query);
          clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => writeQueryToUrl(query.trim()), URL_DELAY_MS);
        }}
        // Following a link right after typing must not lose the query.
        onBlur={(event) => {
          clearTimeout(timerRef.current);
          writeQueryToUrl(event.target.value.trim());
        }}
      />
      {/* Always mounted, so screen readers announce the count as it changes. */}
      <p className="list-filter-status" role="status">
        {shown === null ? "" : shown === 0 ? emptyMessage : countTemplate.replace("{count}", String(shown))}
      </p>
    </div>
  );
}
