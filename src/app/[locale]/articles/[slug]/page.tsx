import type { Metadata } from "next";
import { IntentLink } from "@/components/intent-link";
import { notFound } from "next/navigation";
import { AiTrainingBox } from "@/components/ai-training";
import { ArticleBody } from "@/components/article-body";
import { ArticleCard } from "@/components/article-card";
import { HeroArt } from "@/components/hero-art";
import { JsonLd } from "@/components/json-ld";
import { AffiliateCard } from "@/components/affiliate-card";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { LinkCard } from "@/components/link-card";
import { ScoreTrend } from "@/components/score-trend";
import { SourcesList } from "@/components/sources-list";
import { Toc } from "@/components/toc";
import { ALL_ARTICLES, articleBySlug, ogCardFor, relatedTo } from "@/engine/articles";
import { affiliateOf } from "@/engine/articles/disclosure";
import { comparisonHasAdvertising, comparisonsFor } from "@/engine/comparisons";
import { buildScoreTrend } from "@/engine/articles/revision-trend";
import { formatDate } from "@/engine/format/date";
import { estimateReadingMinutes, formatReadingTime } from "@/engine/format/reading-time";
import { renderMarkdown } from "@/engine/markdown/render";
import { extractToc } from "@/engine/markdown/toc";
import { languageAlternates } from "@/engine/seo/alternates";
import { buildBlogPosting, buildBreadcrumbList } from "@/engine/seo/jsonld";
import { BASE_URL } from "@/engine/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// content/ Markdown is read only at build time. If this stays dynamic, on Cloudflare
// Workers a process.cwd()-relative readdirSync runs at request time, looks for content/,
// which is not in the bundle, and every article breaks. dynamicParams=false makes unlisted paths 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ARTICLES.map((article) => ({ slug: article.slug }));
}

async function resolve(params: Promise<{ locale: string; slug: string }>) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return null;
  const article = articleBySlug(slug);
  if (!article) return null;
  return { locale: rawLocale as Locale, article };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};
  const { locale, article } = resolved;
  const { frontmatter } = article[locale];
  const path = `/articles/${article.slug}`;
  return {
    title: frontmatter.title,
    description: frontmatter.description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "article",
      publishedTime: frontmatter.publishedAt,
      modifiedTime: frontmatter.updatedAt,
      title: frontmatter.title,
      description: frontmatter.description,
      url: `${BASE_URL}/${locale}${path}`,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  const { locale, article } = resolved;
  const { frontmatter, body } = article[locale];
  const dict = await getDictionary(locale);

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
          <IntentLink href={`/${locale}/category/${frontmatter.category}`}>
            {dict.categories[frontmatter.category]}
          </IntentLink>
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

          {frontmatter.aiTraining && (
            <AiTrainingBox
              sides={[{ service: frontmatter.service, training: frontmatter.aiTraining }]}
              locale={locale}
              dict={dict}
            />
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
                    <IntentLink href={`/${locale}/compare/${entry.comparison.slug}`}>
                      {comparisonHasAdvertising(entry, locale) && (
                        <p className="kicker">
                          <span className="kicker-pr">{dict.article.affiliatePr}</span>
                        </p>
                      )}
                      <p className="compare-list-title">{entry.comparison[locale].frontmatter.title}</p>
                      <p className="compare-list-lead">
                        {dict.article.comparedWith}: {entry.other[locale].frontmatter.service}
                      </p>
                    </IntentLink>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ul className="tag-list">
            {frontmatter.tags.map((tag) => (
              <li key={tag}>
                <IntentLink href={`/${locale}/tag/${tag}`}>#{tag}</IntentLink>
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
