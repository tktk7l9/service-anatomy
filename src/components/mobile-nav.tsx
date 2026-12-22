"use client";

import { IntentLink } from "./intent-link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LocaleSwitcher } from "./locale-switcher";

// On narrow widths, collapse the header's six items (articles / tech DB / comparisons / About / RSS / language)
// into a hamburger menu. Shown mutually exclusively with the desktop .site-nav via
// a CSS breakpoint (both are always in the DOM).

// Takes only the nav labels: props of a client component are written into the RSC payload, and
// passing the whole dictionary repeated every UI string of the site in the HTML of every page.
export function MobileNav({ locale, labels }: { locale: Locale; labels: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      // The panel unmounts, so hand focus back to the toggle instead of dropping it to <body>.
      toggleRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="mobile-nav">
      <button
        ref={toggleRef}
        type="button"
        className="mobile-nav-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="mobile-nav-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="visually-hidden">{labels.menu}</span>
      </button>
      {open && (
        <nav id="mobile-nav-panel" className="mobile-nav-panel" aria-label="Site">
          <IntentLink href={`/${locale}/articles`} onClick={close}>
            {labels.home}
          </IntentLink>
          <IntentLink href={`/${locale}/tech`} onClick={close}>
            {labels.tech}
          </IntentLink>
          <IntentLink href={`/${locale}/compare`} onClick={close}>
            {labels.compare}
          </IntentLink>
          <IntentLink href={`/${locale}/about`} onClick={close}>
            {labels.about}
          </IntentLink>
          <a href={`/${locale}/rss.xml`}>{labels.rss}</a>
          <LocaleSwitcher locale={locale} label={labels.switchLocale} />
        </nav>
      )}
    </div>
  );
}
