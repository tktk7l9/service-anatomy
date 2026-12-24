import { AffiliateNotice } from "@/components/affiliate-notice";
import { AiTrainingBox } from "@/components/ai-training";
import { CancellationBox } from "@/components/cancellation";
import { ComparisonAffiliates } from "@/components/comparison-affiliates";
import { ComparisonScorecard } from "@/components/comparison-scorecard";
import { ComparisonTechStack } from "@/components/comparison-techstack";
import { JsonLd } from "@/components/json-ld";
import { PricingBox } from "@/components/pricing";
import { SourcesList } from "@/components/sources-list";
import { affiliateSlots } from "@/engine/articles/disclosure";
import type { ComparisonItem, ResolvedComparison } from "@/engine/comparisons";
import { techOverlap } from "@/engine/comparisons/diff";
import { formatDate } from "@/engine/format/date";
import { renderMarkdown } from "@/engine/markdown/render";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function comparisonMeta(comparison: ComparisonItem, locale: Locale): PageMeta {
  const { frontmatter } = comparison[locale];
  return {
    path: `/compare/${comparison.slug}`,
    title: frontmatter.title,
    description: frontmatter.description,
    article: { publishedAt: frontmatter.publishedAt, updatedAt: frontmatter.updatedAt },
  };
}

export function ComparisonView({
  comparison,
  articleA,
  articleB,
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
} & ResolvedComparison) {
  const { frontmatter, body } = comparison[locale];

  const html = renderMarkdown(body, {
    ...dict.article.callouts,
    table: dict.article.tableRegion,
  });
  const serviceA = articleA[locale].frontmatter.service;
  const serviceB = articleB[locale].frontmatter.service;
  const trainingA = articleA[locale].frontmatter.aiTraining;
  const trainingB = articleB[locale].frontmatter.aiTraining;
  const pricingA = articleA[locale].frontmatter.pricing;
  const pricingB = articleB[locale].frontmatter.pricing;
  const cancellationA = articleA[locale].frontmatter.cancellation;
  const cancellationB = articleB[locale].frontmatter.cancellation;
  const diff = techOverlap(articleA[locale].frontmatter.techStack, articleB[locale].frontmatter.techStack);
  const url = `${BASE_URL}/${locale}/compare/${comparison.slug}`;
  // Affiliate links come from the two compared articles. This one list drives both the notice
  // above the body and the PR cards after it; it is empty when neither article has a link.
  const affiliates = affiliateSlots([
    { slug: articleA.slug, frontmatter: articleA[locale].frontmatter },
    { slug: articleB.slug, frontmatter: articleB[locale].frontmatter },
  ]);

  const itemList = buildItemList([
    { url: `${BASE_URL}/${locale}/articles/${articleA.slug}` },
    { url: `${BASE_URL}/${locale}/articles/${articleB.slug}` },
  ]);
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.compare.indexTitle, url: `${BASE_URL}/${locale}/compare` },
    { name: frontmatter.title, url },
  ]);

  return (
    <article>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />

      <header className="article-header">
        <p className="kicker">
          <a href={`/${locale}/compare`}>{dict.compare.indexTitle}</a>
          <time dateTime={frontmatter.publishedAt}>{formatDate(frontmatter.publishedAt, locale)}</time>
        </p>
        <h1>{frontmatter.title}</h1>
        <p className="article-lead">{frontmatter.lead}</p>
        <div className="article-meta">
          <span>
            {dict.article.lastVerified}:{" "}
            <time dateTime={frontmatter.lastVerified}>{formatDate(frontmatter.lastVerified, locale)}</time>
          </span>
          <span>
            <a href={`/${locale}/articles/${articleA.slug}`}>
              {serviceA} — {dict.compare.readArticle} ↗
            </a>
          </span>
          <span>
            <a href={`/${locale}/articles/${articleB.slug}`}>
              {serviceB} — {dict.compare.readArticle} ↗
            </a>
          </span>
        </div>
        {affiliates.length > 0 && <AffiliateNotice locale={locale} dict={dict} />}
      </header>

      <ComparisonScorecard
        serviceA={serviceA}
        serviceB={serviceB}
        scoresA={articleA[locale].frontmatter.scores}
        scoresB={articleB[locale].frontmatter.scores}
        dict={dict}
      />

      <ComparisonTechStack diff={diff} serviceA={serviceA} serviceB={serviceB} locale={locale} dict={dict} />

      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

      {pricingA && pricingB && (
        <PricingBox
          sides={[
            { service: serviceA, pricing: pricingA },
            { service: serviceB, pricing: pricingB },
          ]}
          locale={locale}
          dict={dict}
        />
      )}

      {cancellationA && cancellationB && (
        <CancellationBox
          sides={[
            { service: serviceA, cancellation: cancellationA },
            { service: serviceB, cancellation: cancellationB },
          ]}
          locale={locale}
          dict={dict}
        />
      )}

      {trainingA && trainingB && (
        <AiTrainingBox
          sides={[
            { service: serviceA, training: trainingA },
            { service: serviceB, training: trainingB },
          ]}
          locale={locale}
          dict={dict}
        />
      )}

      <ComparisonAffiliates slots={affiliates} locale={locale} dict={dict} />

      <SourcesList sources={frontmatter.sources} locale={locale} dict={dict} />

      <p className="article-disclaimer">{dict.article.disclaimer}</p>
    </article>
  );
}
