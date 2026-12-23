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

function initListFilter(root: HTMLElement): void {
  const { listFilter = "", countTemplate = "", emptyMessage = "" } = root.dataset;
  const list = document.getElementById(listFilter);
  const input = root.querySelector("input");
  const status = root.querySelector('[role="status"]');
  if (!list || !input || !status) return;

  let items: { element: HTMLElement; text: string }[] | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function applyFilter(query: string): void {
    items ??= [...list!.children].map((element) => ({
      element: element as HTMLElement,
      text: foldText(element.textContent ?? ""),
    }));
    const words = queryWords(query);
    let count = 0;
    for (const { element, text } of items) {
      const matches = matchesWords(text, words);
      element.hidden = !matches;
      if (matches) count += 1;
    }
    if (words.length === 0) status!.textContent = "";
    else status!.textContent = count === 0 ? emptyMessage : countTemplate.replace("{count}", String(count));
  }

  input.addEventListener("input", () => {
    applyFilter(input.value);
    clearTimeout(timer);
    timer = setTimeout(() => writeQueryToUrl(input.value.trim()), URL_DELAY_MS);
  });
  // Following a link right after typing must not lose the query.
  input.addEventListener("blur", () => {
    clearTimeout(timer);
    writeQueryToUrl(input.value.trim());
  });

  // The page is static, so a query in the URL, or one typed before this script ran, is applied here.
  const initial = input.value || new URLSearchParams(window.location.search).get(QUERY_PARAM);
  if (initial) {
    input.value = initial;
    applyFilter(initial);
  }
}

/** Starts every filter box on the page (markup: src/components/list-filter.tsx). */
export function initListFilters(): void {
  for (const root of document.querySelectorAll<HTMLElement>("[data-list-filter]")) initListFilter(root);
}
