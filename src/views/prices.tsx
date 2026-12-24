import { JsonLd } from "@/components/json-ld";
import { PricingDetails } from "@/components/pricing";
import { TopicSources } from "@/components/topic-sources";
import { appMarkups, pricingGroups } from "@/engine/articles";
import { formatPrice } from "@/engine/articles/pricing";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Built from the `pricing` frontmatter of the articles (src/engine/articles/pricing.ts).

export function pricesMeta(dict: Dictionary): PageMeta {
  return {
    path: "/prices",
    title: dict.pricing.indexTitle,
    description: dict.pricing.indexLead,
  };
}

/** The plans that cost more when bought inside the phone app, with both prices and the yearly difference. */
function AppMarkupTable({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const yen = (amount: number) => formatPrice(amount, "JPY", locale);
  return (
    <section className="training-group" aria-labelledby="prices-in-app">
      <h2 id="prices-in-app">{dict.pricing.markupTitle}</h2>
      <p>{dict.pricing.markupLead}</p>
      <table className="price-table">
        <thead>
          <tr>
            <th scope="col">{dict.pricing.plan}</th>
            <th scope="col">{dict.pricing.markupWeb}</th>
            <th scope="col">{dict.pricing.markupApp}</th>
            <th scope="col">{dict.pricing.markupExtra}</th>
          </tr>
        </thead>
        <tbody>
          {appMarkups().map(({ article, planIndex, term, web, inApp, perYear }) => {
            const { service, pricing } = article[locale].frontmatter;
            const withTerm = (amount: number) => dict.pricing.perTerm[term].replace("{price}", yen(amount));
            return (
              <tr key={article.slug}>
                <th scope="row">
                  <a href={`#${article.slug}`}>{service}</a>
                  <small>{pricing!.plans[planIndex].name}</small>
                </th>
                <td>{withTerm(web)}</td>
                <td>{withTerm(inApp)}</td>
                <td>
                  <strong>{yen(perYear)}</strong>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

export function PricesView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const groups = pricingGroups();
  const slugs = groups.flatMap((group) => group.articles.map((article) => article.slug));

  const itemList = buildItemList(slugs.map((slug) => ({ url: `${BASE_URL}/${locale}/articles/${slug}` })));
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.pricing.indexTitle, url: `${BASE_URL}/${locale}/prices` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <h1>{dict.pricing.indexTitle}</h1>
        <p className="count">{dict.pricing.count.replace("{count}", String(slugs.length))}</p>
        <p className="listing-lead">{dict.pricing.indexLead}</p>
      </header>
      <section className="incident-steps" aria-labelledby="prices-tips">
        <h2 id="prices-tips">{dict.pricing.tipsTitle}</h2>
        <ol>
          {dict.pricing.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ol>
        <p className="topic-more">
          <a href={`/${locale}/cancel`}>
            {dict.pricing.cancelLink}
            <span aria-hidden="true"> →</span>
          </a>
        </p>
      </section>
      <AppMarkupTable locale={locale} dict={dict} />
      {groups.map(({ category, articles }) => (
        <section key={category} className="training-group" aria-labelledby={`prices-${category}`}>
          <h2 id={`prices-${category}`}>{dict.categories[category]}</h2>
          <ul className="topic-list">
            {articles.map((article) => {
              const { service, pricing, sources } = article[locale].frontmatter;
              return (
                <li key={article.slug} id={article.slug} className="topic-item">
                  <h3>
                    <a href={`/${locale}/articles/${article.slug}`}>{service}</a>
                  </h3>
                  <PricingDetails service={service} pricing={pricing!} locale={locale} dict={dict} />
                  <TopicSources sources={sources} urls={pricing!.sourceUrls} locale={locale} dict={dict} />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
