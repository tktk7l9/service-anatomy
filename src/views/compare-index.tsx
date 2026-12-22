import { JsonLd } from "@/components/json-ld";
import { ListFilter } from "@/components/list-filter";
import {
  ALL_COMPARISONS,
  comparisonHasAdvertising,
  resolveComparison,
  type ComparisonItem,
} from "@/engine/comparisons";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function compareIndexMeta(dict: Dictionary): PageMeta {
  return { path: "/compare", title: dict.compare.indexTitle, description: dict.compare.indexLead };
}

// Same condition as the comparison page itself: advertising is present when either compared
// article has an affiliate link. The listing shows "PR" before the reader opens the page.
function hasAdvertising(comparison: ComparisonItem, locale: Locale): boolean {
  const resolved = resolveComparison(comparison);
  return resolved ? comparisonHasAdvertising(resolved, locale) : false;
}

export function CompareIndexView({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const itemList = buildItemList(
    ALL_COMPARISONS.map((comparison) => ({
      url: `${BASE_URL}/${locale}/compare/${comparison.slug}`,
    })),
  );
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.compare.indexTitle, url: `${BASE_URL}/${locale}/compare` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <h1>{dict.compare.indexTitle}</h1>
        <p className="count">
          {ALL_COMPARISONS.length} {dict.compare.countSuffix}
        </p>
        <p>{dict.compare.indexLead}</p>
      </header>
      <ListFilter
        listId="compare-index"
        label={dict.filter.comparisons}
        countTemplate={dict.filter.count}
        emptyMessage={dict.filter.empty}
      />
      <ul id="compare-index" className="compare-list">
        {ALL_COMPARISONS.map((comparison) => {
          const { frontmatter } = comparison[locale];
          return (
            <li key={comparison.slug} className="compare-list-item">
              <a href={`/${locale}/compare/${comparison.slug}`}>
                {hasAdvertising(comparison, locale) && (
                  <p className="kicker">
                    <span className="kicker-pr">{dict.article.affiliatePr}</span>
                  </p>
                )}
                <p className="compare-list-title">{frontmatter.title}</p>
                <p className="compare-list-lead">{frontmatter.lead}</p>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
