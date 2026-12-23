import type { Locale } from "@/i18n/config";

/** Links to the same page in the other language. */
export function LocaleSwitcher({
  locale,
  path,
  label,
}: {
  locale: Locale;
  /** Path of the current page after the locale ("" on the home page). */
  path: string;
  label: string;
}) {
  const next: Locale = locale === "ja" ? "en" : "ja";
  return (
    <a href={`/${next}${path}`} className="locale-switch" rel="alternate" hrefLang={next}>
      {label}
    </a>
  );
}
