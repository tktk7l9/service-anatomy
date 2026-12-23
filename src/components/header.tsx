import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";

/** Brand mark with a reticle (crosshair / anatomical chart) motif. */
function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" width="20" height="20" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="16" cy="16" r="11.5" />
        <line x1="16" y1="1.5" x2="16" y2="8" />
        <line x1="16" y1="24" x2="16" y2="30.5" />
        <line x1="1.5" y1="16" x2="8" y2="16" />
        <line x1="24" y1="16" x2="30.5" y2="16" />
      </g>
      <circle cx="16" cy="16" r="3" fill="currentColor" />
    </svg>
  );
}

export function Header({
  locale,
  path,
  dict,
}: {
  locale: Locale;
  /** Path of the current page after the locale, for the language switch. */
  path: string;
  dict: Dictionary;
}) {
  return (
    <header className="site-header">
      <div className="container">
        <a href={`/${locale}`} className="brand">
          <BrandMark />
          <span>{dict.meta.siteName}</span>
        </a>
        <nav className="site-nav" aria-label="Site">
          <a href={`/${locale}/articles`}>{dict.nav.home}</a>
          <a href={`/${locale}/tech`}>{dict.nav.tech}</a>
          <a href={`/${locale}/compare`}>{dict.nav.compare}</a>
          <a href={`/${locale}/about`}>{dict.nav.about}</a>
          <a href={`/${locale}/rss.xml`} data-astro-prefetch="false">
            {dict.nav.rss}
          </a>
          <LocaleSwitcher locale={locale} path={path} label={dict.nav.switchLocale} />
        </nav>
        <MobileNav locale={locale} path={path} labels={dict.nav} />
      </div>
    </header>
  );
}
