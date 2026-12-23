/** "YYYY-MM-DD" in the reader's time zone. */
function localDay(now: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * Removes what is only true until a day (`data-until="YYYY-MM-DD"`, the last day it holds). The build leaves
 * out the entries that are over by then, but days can pass before the next build.
 */
export function removePastItems(now = new Date()): void {
  const today = localDay(now);
  for (const element of document.querySelectorAll<HTMLElement>("[data-until]")) {
    if (element.dataset.until! < today) element.remove();
  }
}
