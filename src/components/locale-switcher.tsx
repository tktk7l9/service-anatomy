"use client";

import { IntentLink } from "./intent-link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

const LOCALE_SEGMENT = /^\/(ja|en)(?=\/|$)/;

/** Replaces only the locale segment while keeping the current path. */
export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const next: Locale = locale === "ja" ? "en" : "ja";
  const target =
    pathname && LOCALE_SEGMENT.test(pathname)
      ? pathname.replace(LOCALE_SEGMENT, `/${next}`)
      : `/${next}`;
  return (
    <IntentLink href={target} className="locale-switch" rel="alternate" hrefLang={next}>
      {label}
    </IntentLink>
  );
}
