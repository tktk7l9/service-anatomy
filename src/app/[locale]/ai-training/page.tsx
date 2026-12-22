import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiTrainingPlans } from "@/components/ai-training";
import { IntentLink } from "@/components/intent-link";
import { JsonLd } from "@/components/json-ld";
import { aiTrainingGroups } from "@/engine/articles";
import type { ArticleFrontmatter } from "@/engine/articles/schema";
import { formatDate } from "@/engine/format/date";
import { languageAlternates } from "@/engine/seo/alternates";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import { BASE_URL } from "@/engine/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

// Built from the `aiTraining` frontmatter of the articles (src/engine/articles/ai-training.ts).

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = await getDictionary(rawLocale as Locale);
  return {
    title: dict.aiTraining.indexTitle,
    description: dict.aiTraining.indexLead,
    alternates: {
      canonical: `/${rawLocale}/ai-training`,
      languages: languageAlternates("/ai-training"),
    },
  };
}

function ServiceEntry({
  slug,
  frontmatter,
  locale,
  dict,
}: {
  slug: string;
  frontmatter: ArticleFrontmatter;
  locale: Locale;
  dict: Dictionary;
}) {
  const { aiTraining, sources, service } = frontmatter;
  if (!aiTraining) return null;
  return (
    <li className="training-item">
      <h3>
        <IntentLink href={`/${locale}/articles/${slug}`}>{service}</IntentLink>
      </h3>
      <AiTrainingPlans plans={aiTraining.plans} dict={dict} />
      <p className="training-note">{aiTraining.note}</p>
      <ul className="training-sources" aria-label={dict.article.sources}>
        {sources
          .filter((source) => aiTraining.sourceUrls.includes(source.url))
          .map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer" target="_blank">
                {source.label}
              </a>{" "}
              ({dict.article.accessedAt}: {formatDate(source.accessedAt, locale)})
            </li>
          ))}
      </ul>
    </li>
  );
}

export default async function AiTrainingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const groups = aiTrainingGroups();
  const count = groups.reduce((sum, group) => sum + group.articles.length, 0);

  const itemList = buildItemList(
    groups.flatMap((group) =>
      group.articles.map((article) => ({ url: `${BASE_URL}/${locale}/articles/${article.slug}` })),
    ),
  );
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.aiTraining.indexTitle, url: `${BASE_URL}/${locale}/ai-training` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <h1>{dict.aiTraining.indexTitle}</h1>
        <p className="count">{dict.aiTraining.count.replace("{count}", String(count))}</p>
        <p className="listing-lead">{dict.aiTraining.indexLead}</p>
        <p className="listing-lead">{dict.aiTraining.groupingNote}</p>
      </header>
      {groups.map(({ use, articles }) => (
        <section key={use} className="training-group" aria-labelledby={`training-${use}`}>
          <h2 id={`training-${use}`}>{dict.aiTraining.groups[use].title}</h2>
          <p>{dict.aiTraining.groups[use].lead}</p>
          <ul className="training-list">
            {articles.map((article) => (
              <ServiceEntry
                key={article.slug}
                slug={article.slug}
                frontmatter={article[locale].frontmatter}
                locale={locale}
                dict={dict}
              />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
