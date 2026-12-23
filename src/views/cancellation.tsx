import { CancellationDetails } from "@/components/cancellation";
import { JsonLd } from "@/components/json-ld";
import { TopicSources } from "@/components/topic-sources";
import { cancellationGroups } from "@/engine/articles";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Built from the `cancellation` frontmatter of the articles (src/engine/articles/cancellation.ts).

export function cancellationMeta(dict: Dictionary): PageMeta {
  return {
    path: "/cancel",
    title: dict.cancellation.indexTitle,
    description: dict.cancellation.indexLead,
  };
}

export function CancellationView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const groups = cancellationGroups();
  const slugs = groups.flatMap((group) => group.articles.map((article) => article.slug));

  const itemList = buildItemList(slugs.map((slug) => ({ url: `${BASE_URL}/${locale}/articles/${slug}` })));
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.cancellation.indexTitle, url: `${BASE_URL}/${locale}/cancel` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <h1>{dict.cancellation.indexTitle}</h1>
        <p className="count">{dict.cancellation.count.replace("{count}", String(slugs.length))}</p>
        <p className="listing-lead">{dict.cancellation.indexLead}</p>
      </header>
      <section className="incident-steps" aria-labelledby="cancel-tips">
        <h2 id="cancel-tips">{dict.cancellation.tipsTitle}</h2>
        <ol>
          {dict.cancellation.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ol>
      </section>
      {groups.map(({ ends, articles }) => (
        <section key={ends} className="training-group" aria-labelledby={`cancel-${ends}`}>
          <h2 id={`cancel-${ends}`}>{dict.cancellation.groups[ends].title}</h2>
          <p>{dict.cancellation.groups[ends].lead}</p>
          <ul className="topic-list">
            {articles.map((article) => {
              const { service, cancellation, sources } = article[locale].frontmatter;
              return (
                <li key={article.slug} className="topic-item">
                  <h3>
                    <a href={`/${locale}/articles/${article.slug}`}>{service}</a>
                  </h3>
                  <CancellationDetails cancellation={cancellation!} dict={dict} />
                  <TopicSources sources={sources} urls={cancellation!.sourceUrls} locale={locale} dict={dict} />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
