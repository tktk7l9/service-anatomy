import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ListFilter } from "@/components/list-filter";
import { TechIndexList } from "@/components/tech-index-list";
import { allTech } from "@/engine/articles";
import { languageAlternates } from "@/engine/seo/alternates";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import { BASE_URL } from "@/engine/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = await getDictionary(rawLocale as Locale);
  return {
    title: dict.tech.indexTitle,
    description: dict.tech.indexLead,
    alternates: {
      canonical: `/${rawLocale}/tech`,
      languages: languageAlternates("/tech"),
    },
  };
}

export default async function TechIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const tech = allTech();

  // Only tech that several articles share: most of the 1,100+ entries lead to a single article,
  // and listing them all made this JSON 128 KB of the HTML. The list below links every entry.
  const itemList = buildItemList(
    tech
      .filter((entry) => entry.count > 1)
      .map((entry) => ({ url: `${BASE_URL}/${locale}/tech/${entry.slug}` })),
  );
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.tech.indexTitle, url: `${BASE_URL}/${locale}/tech` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <p className="kicker">{dict.listing.techTitle}</p>
        <h1>{dict.tech.indexTitle}</h1>
        <p className="count">{dict.tech.indexLead}</p>
      </header>
      <ListFilter
        listId="tech-index"
        label={dict.filter.tech}
        countTemplate={dict.filter.count}
        emptyMessage={dict.filter.empty}
      />
      <TechIndexList
        id="tech-index"
        locale={locale}
        rows={tech.map(({ slug, name, count }) => [slug, name, count] as const)}
      />
    </>
  );
}
