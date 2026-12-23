import { locales, type Locale } from "@/i18n/config";

// Shared by the hreflang links in <head> and in the sitemap.
// x-default is the fallback for searchers who match no language. The site's defaultLocale
// is ja, but the worldwide default in hreflang points to the English version.
const X_DEFAULT_LOCALE: Locale = "en";

/** hreflang → absolute URL of the same page in each language. `path` comes after the locale. */
export function absoluteLanguageAlternates(baseUrl: string, path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, `${baseUrl}/${locale}${path}`])),
    "x-default": `${baseUrl}/${X_DEFAULT_LOCALE}${path}`,
  };
}
