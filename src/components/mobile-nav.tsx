import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LocaleSwitcher } from "./locale-switcher";

// On narrow widths, collapse the header's six items (articles / tech DB / comparisons / About / RSS / language)
// into a hamburger menu. Shown mutually exclusively with the desktop .site-nav via
// a CSS breakpoint (both are always in the DOM).
// Markup only: src/scripts/mobile-nav.ts opens and closes the panel.

export function MobileNav({
  locale,
  path,
  labels,
}: {
  locale: Locale;
  path: string;
  labels: Dictionary["nav"];
}) {
  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="mobile-nav-toggle"
        aria-expanded={false}
        aria-controls="mobile-nav-panel"
      >
        <span className="mobile-nav-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="visually-hidden">{labels.menu}</span>
      </button>
      <nav id="mobile-nav-panel" className="mobile-nav-panel" aria-label="Site" hidden>
        <a href={`/${locale}/articles`}>{labels.home}</a>
        <a href={`/${locale}/tech`}>{labels.tech}</a>
        <a href={`/${locale}/compare`}>{labels.compare}</a>
        <a href={`/${locale}/about`}>{labels.about}</a>
        <a href={`/${locale}/rss.xml`} data-astro-prefetch="false">
          {labels.rss}
        </a>
        <LocaleSwitcher locale={locale} path={path} label={labels.switchLocale} />
      </nav>
    </div>
  );
}
