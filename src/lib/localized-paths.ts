import { locales, type Locale } from "@/i18n/config";

/**
 * getStaticPaths entries for a page under [locale]: every item once per locale. Only the paths
 * listed here exist; anything else is the 404 page.
 */
export function localizedPaths(): { params: { locale: Locale }; props: { locale: Locale } }[];
export function localizedPaths<T, P extends string>(
  items: readonly T[],
  param: P,
  value: (item: T) => string,
): { params: { locale: Locale } & Record<P, string>; props: { locale: Locale; item: T } }[];
export function localizedPaths(
  items?: readonly unknown[],
  param = "",
  value: (item: unknown) => string = String,
) {
  return locales.flatMap((locale) =>
    items
      ? items.map((item) => ({ params: { locale, [param]: value(item) }, props: { locale, item } }))
      : [{ params: { locale }, props: { locale } }],
  );
}
