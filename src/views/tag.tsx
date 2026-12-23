import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { articlesByTag } from "@/engine/articles";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import { listingDescription } from "@/engine/seo/listing-description";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function tagMeta(tag: string, locale: Locale, dict: Dictionary): PageMeta {
  const services = articlesByTag(tag).map((article) => article[locale].frontmatter.service);
  return {
    path: `/tag/${tag}`,
    title: `#${tag}`,
    description: listingDescription(dict.listing.tagDescription, tag, services, dict.listing),
  };
}

export function TagView({
  tag,
  locale,
  dict,
}: {
  tag: string;
  locale: Locale;
  dict: Dictionary;
}) {
  const articles = articlesByTag(tag);

  const itemList = buildItemList(
    articles.map((article) => ({
      url: `${BASE_URL}/${locale}/articles/${article.slug}`,
    })),
  );
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: `#${tag}`, url: `${BASE_URL}/${locale}/tag/${tag}` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <p className="kicker">{dict.listing.tagTitle}</p>
        <h1>#{tag}</h1>
        <p className="count">
          {articles.length} {dict.listing.countSuffix}
        </p>
      </header>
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
