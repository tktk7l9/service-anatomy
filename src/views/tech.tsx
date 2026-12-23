import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { TechEvidenceList } from "@/components/tech-stack-table";
import { articlesByTech } from "@/engine/articles";
import { techUses, type TechIndexEntry } from "@/engine/articles/tech";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import { listingDescription } from "@/engine/seo/listing-description";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function techMeta(entry: TechIndexEntry, locale: Locale, dict: Dictionary): PageMeta {
  const services = articlesByTech(entry.slug).map((article) => article[locale].frontmatter.service);
  return {
    path: `/tech/${entry.slug}`,
    title: entry.name,
    description: listingDescription(dict.listing.techDescription, entry.name, services, dict.listing),
  };
}

export function TechView({
  entry,
  locale,
  dict,
}: {
  entry: TechIndexEntry;
  locale: Locale;
  dict: Dictionary;
}) {
  const articles = articlesByTech(entry.slug);

  const itemList = buildItemList(
    articles.map((article) => ({
      url: `${BASE_URL}/${locale}/articles/${article.slug}`,
    })),
  );
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.tech.indexTitle, url: `${BASE_URL}/${locale}/tech` },
    { name: entry.name, url: `${BASE_URL}/${locale}/tech/${entry.slug}` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <p className="kicker">{dict.listing.techTitle}</p>
        <h1>{entry.name}</h1>
        <p className="count">
          {articles.length} {dict.listing.countSuffix}
        </p>
      </header>
      <TechEvidenceList uses={techUses(articles, entry.slug, locale)} locale={locale} dict={dict} />
      <div className="article-grid">
        {articles.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            locale={locale}
            dict={dict}
            headingLevel={2}
          />
        ))}
      </div>
    </>
  );
}
