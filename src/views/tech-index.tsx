import { JsonLd } from "@/components/json-ld";
import { ListFilter } from "@/components/list-filter";
import { TechIndexList } from "@/components/tech-index-list";
import { allTech } from "@/engine/articles";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function techIndexMeta(dict: Dictionary): PageMeta {
  return { path: "/tech", title: dict.tech.indexTitle, description: dict.tech.indexLead };
}

export function TechIndexView({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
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
