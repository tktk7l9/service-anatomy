import { AiTrainingBox } from "@/components/ai-training";
import { CancellationBox } from "@/components/cancellation";
import { ArticleBody } from "@/components/article-body";
import { ArticleCard } from "@/components/article-card";
import { HeroArt } from "@/components/hero-art";
import { IncidentsBox } from "@/components/incidents";
import { PricingBox } from "@/components/pricing";
import { UpcomingBox } from "@/components/upcoming";
import { JsonLd } from "@/components/json-ld";
import { AffiliateCard } from "@/components/affiliate-card";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { LinkCard } from "@/components/link-card";
import { ScoreTrend } from "@/components/score-trend";
import { SourcesList } from "@/components/sources-list";
import { Toc } from "@/components/toc";
import { ogCardFor, relatedTo, type Article } from "@/engine/articles";
import { affiliateOf } from "@/engine/articles/disclosure";
import { comparisonHasAdvertising, comparisonsFor } from "@/engine/comparisons";
import { buildScoreTrend } from "@/engine/articles/revision-trend";
import { formatDate } from "@/engine/format/date";
import { estimateReadingMinutes, formatReadingTime } from "@/engine/format/reading-time";
import { renderMarkdown } from "@/engine/markdown/render";
import { extractToc } from "@/engine/markdown/toc";
import { buildBlogPosting, buildBreadcrumbList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL, SITE_SHARE_IMAGE } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function articleMeta(article: Article, locale: Locale): PageMeta {
  const { frontmatter } = article[locale];
  const path = `/articles/${article.slug}`;
  return {
    path,
    title: frontmatter.title,
    description: frontmatter.description,
    article: { publishedAt: frontmatter.publishedAt, updatedAt: frontmatter.updatedAt },
    image: { ...SITE_SHARE_IMAGE, path: `/${locale}${path}/opengraph-image.png` },
  };
}

export function ArticleView({
  article,
  locale,
  dict,
  today,
}: {
  article: Article;
  locale: Locale;
  dict: Dictionary;
  /** "YYYY-MM-DD": changes announced for an earlier day are left out. */
  today: string;
}) {
  const { frontmatter, body } = article[locale];

  const html = renderMarkdown(body, {
    ...dict.article.callouts,
    table: dict.article.tableRegion,
  });
  const toc = extractToc(body);
  const ogCard = ogCardFor(article.slug);
  const related = relatedTo(article);
  const comparisons = comparisonsFor(article.slug);
  const scoreTrend = frontmatter.revisions
    ? buildScoreTrend(frontmatter.revisions, frontmatter.scores, frontmatter.updatedAt)
    : null;
  const url = `${BASE_URL}/${locale}/articles/${article.slug}`;
  const readingTime = formatReadingTime(estimateReadingMinutes(body, locale), locale);
  // One condition drives both the notice above the body and the PR card after it.
  const affiliate = affiliateOf(frontmatter);

  const blogPosting = buildBlogPosting({
    url,
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.publishedAt,
    dateModified: frontmatter.updatedAt,
    locale,
    siteName: dict.meta.siteName,
    serviceName: frontmatter.service,
    serviceUrl: frontmatter.serviceUrl,
    tags: frontmatter.tags,
  });
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    {
      name: dict.categories[frontmatter.category],
      url: `${BASE_URL}/${locale}/category/${frontmatter.category}`,
    },
    { name: frontmatter.title, url },
  ]);

  return (
    <article>
      <JsonLd data={blogPosting} />
      <JsonLd data={breadcrumbs} />

      <header className="article-header">
        <p className="kicker">
          <a href={`/${locale}/category/${frontmatter.category}`}>
            {dict.categories[frontmatter.category]}
          </a>
          <time dateTime={frontmatter.publishedAt}>
            {formatDate(frontmatter.publishedAt, locale)}
          </time>
          <span className="kicker-sub">{readingTime}</span>
        </p>
        <h1>{frontmatter.title}</h1>
        <p className="article-lead">{frontmatter.lead}</p>
        <div className="article-meta">
          <span>
            {dict.article.vendor}: <strong>{frontmatter.vendor}</strong>
          </span>
          <span>
            {dict.article.origin}: <strong>{frontmatter.origin}</strong>
          </span>
          {frontmatter.updatedAt !== frontmatter.publishedAt && (
            <span>
              {dict.article.updated}:{" "}
              <time dateTime={frontmatter.updatedAt}>
                {formatDate(frontmatter.updatedAt, locale)}
              </time>
            </span>
          )}
          <span>
            {dict.article.lastVerified}:{" "}
            <time dateTime={frontmatter.lastVerified}>
              {formatDate(frontmatter.lastVerified, locale)}
            </time>
          </span>
          <span>
            <a href={frontmatter.serviceUrl} rel="noopener noreferrer" target="_blank">
              {dict.article.visitService} ↗
            </a>
          </span>
        </div>
        {affiliate && <AffiliateNotice locale={locale} dict={dict} />}
      </header>

      <div className="article-hero">
        <HeroArt theme={frontmatter.heroTheme} label={frontmatter.service} className="card-art" />
      </div>

      <div className="article-layout">
        <Toc entries={toc} label={dict.article.toc} />
        <div>
          <ArticleBody html={html} frontmatter={frontmatter} locale={locale} dict={dict} />

          <UpcomingBox changes={frontmatter.upcoming} today={today} locale={locale} dict={dict} />

          {frontmatter.pricing && (
            <PricingBox
              sides={[{ service: frontmatter.service, pricing: frontmatter.pricing }]}
              locale={locale}
              dict={dict}
            />
          )}

          {frontmatter.cancellation && (
            <CancellationBox
              sides={[{ service: frontmatter.service, cancellation: frontmatter.cancellation }]}
              locale={locale}
              dict={dict}
            />
          )}

          {frontmatter.aiTraining && (
            <AiTrainingBox
              sides={[{ service: frontmatter.service, training: frontmatter.aiTraining }]}
              locale={locale}
              dict={dict}
            />
          )}

          {frontmatter.incidents && (
            <IncidentsBox incidents={frontmatter.incidents} locale={locale} dict={dict} />
          )}

          {ogCard && (
            <LinkCard card={ogCard} service={frontmatter.service} label={dict.article.visitService} />
          )}
          {affiliate && (
            <AffiliateCard affiliate={affiliate} service={frontmatter.service} locale={locale} dict={dict} />
          )}

          {/* Right after the reader finishes the article and meets the service's link: the
              head-to-head pages are the next step for someone deciding between services. */}
          {comparisons.length > 0 && (
            <section aria-label={dict.article.comparisons} className="article-comparisons">
              <p className="section-label">{dict.article.comparisons}</p>
              <ul className="compare-list">
                {comparisons.map((entry) => (
                  <li key={entry.comparison.slug} className="compare-list-item">
                    <a href={`/${locale}/compare/${entry.comparison.slug}`}>
                      {comparisonHasAdvertising(entry, locale) && (
                        <p className="kicker">
                          <span className="kicker-pr">{dict.article.affiliatePr}</span>
                        </p>
                      )}
                      <p className="compare-list-title">{entry.comparison[locale].frontmatter.title}</p>
                      <p className="compare-list-lead">
                        {dict.article.comparedWith}: {entry.other[locale].frontmatter.service}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ul className="tag-list">
            {frontmatter.tags.map((tag) => (
              <li key={tag}>
                <a href={`/${locale}/tag/${tag}`}>#{tag}</a>
              </li>
            ))}
          </ul>

          <SourcesList sources={frontmatter.sources} locale={locale} dict={dict} />

          {scoreTrend && <ScoreTrend checkpoints={scoreTrend} locale={locale} dict={dict} />}

          <p className="article-disclaimer">{dict.article.disclaimer}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-label={dict.article.related}>
          <p className="section-label">{dict.article.related}</p>
          <div className="article-grid">
            {related.map((other) => (
              <ArticleCard key={other.slug} article={other} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
