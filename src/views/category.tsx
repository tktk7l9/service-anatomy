import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { articlesByCategory } from "@/engine/articles";
import type { CategoryId } from "@/engine/articles/taxonomy";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function categoryMeta(category: CategoryId, dict: Dictionary): PageMeta {
  return { path: `/category/${category}`, title: dict.categories[category] };
}

export function CategoryView({
  category,
  locale,
  dict,
}: {
  category: CategoryId;
  locale: Locale;
  dict: Dictionary;
}) {
  const articles = articlesByCategory(category);
  const label = dict.categories[category];

  const itemList = buildItemList(
    articles.map((article) => ({
      url: `${BASE_URL}/${locale}/articles/${article.slug}`,
    })),
  );
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: label, url: `${BASE_URL}/${locale}/category/${category}` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <p className="kicker">{dict.listing.categoryTitle}</p>
        <h1>{label}</h1>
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
