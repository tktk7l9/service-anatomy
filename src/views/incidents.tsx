import { IncidentDetails } from "@/components/incidents";
import { JsonLd } from "@/components/json-ld";
import { ListFilter } from "@/components/list-filter";
import { TopicSources } from "@/components/topic-sources";
import { allIncidents } from "@/engine/articles";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Built from the `incidents` frontmatter of the articles (src/engine/articles/incidents.ts).

const LIST_ID = "incidents";

export function incidentsMeta(dict: Dictionary): PageMeta {
  return {
    path: "/incidents",
    title: dict.incidents.indexTitle,
    description: dict.incidents.indexLead,
  };
}

export function IncidentsView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const entries = allIncidents();
  const slugs = [...new Set(entries.map(({ article }) => article.slug))];

  const itemList = buildItemList(slugs.map((slug) => ({ url: `${BASE_URL}/${locale}/articles/${slug}` })));
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.incidents.indexTitle, url: `${BASE_URL}/${locale}/incidents` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <h1>{dict.incidents.indexTitle}</h1>
        <p className="count">
          {dict.incidents.count
            .replace("{count}", String(entries.length))
            .replace("{services}", String(slugs.length))}
        </p>
        <p className="listing-lead">{dict.incidents.indexLead}</p>
        <p className="listing-lead">{dict.incidents.scopeNote}</p>
      </header>
      <section className="incident-steps" aria-labelledby="incident-steps">
        <h2 id="incident-steps">{dict.incidents.firstStepsTitle}</h2>
        <ol>
          {dict.incidents.firstSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <ListFilter
        listId={LIST_ID}
        label={dict.incidents.filterLabel}
        countTemplate={dict.incidents.filterCount}
        emptyMessage={dict.incidents.filterEmpty}
      />
      <ul id={LIST_ID} className="topic-list">
        {entries.map(({ article, index }) => {
          const { service, incidents, sources } = article[locale].frontmatter;
          const incident = incidents![index];
          return (
            <li key={`${article.slug} ${index}`} className="topic-item">
              <h2>
                <a href={`/${locale}/articles/${article.slug}`}>{service}</a>
              </h2>
              <IncidentDetails incident={incident} locale={locale} dict={dict} />
              <TopicSources sources={sources} urls={incident.sourceUrls} locale={locale} dict={dict} />
            </li>
          );
        })}
      </ul>
    </>
  );
}
