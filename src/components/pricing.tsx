import { formatPrice, type Currency, type PriceTerms, type Pricing } from "@/engine/articles/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

function PriceCell({
  term,
  plan,
  currency,
  locale,
  dict,
}: {
  term: keyof PriceTerms;
  plan: Pricing["plans"][number];
  currency: Currency;
  locale: Locale;
  dict: Dictionary;
}) {
  const amount = plan[term];
  const inApp = plan.inApp?.[term];
  const price = (value: number) => formatPrice(value, currency, locale);
  return (
    <td>
      {amount === undefined ? <span className="price-none">{dict.pricing.notOffered}</span> : price(amount)}
      {term === "yearly" && amount !== undefined && (
        <small>{dict.pricing.perMonth.replace("{price}", price(amount / 12))}</small>
      )}
      {inApp !== undefined && <small>{dict.pricing.inApp.replace("{price}", price(inApp))}</small>}
    </td>
  );
}

/** What one service costs: whether it can be used free, a table of its plans, and what the price depends on. */
export function PricingDetails({
  service,
  pricing,
  locale,
  dict,
}: {
  service: string;
  pricing: Pricing;
  locale: Locale;
  dict: Dictionary;
}) {
  // A column that no plan has an amount for would only hold dashes, so it is left out.
  const terms = (["monthly", "yearly"] as const).filter((term) => pricing.plans.some((plan) => plan[term] !== undefined));
  return (
    <>
      <p className="price-free">
        <span className={`topic-badge ${pricing.free ? "price-free-yes" : "price-free-no"}`}>
          {pricing.free ? dict.pricing.free : dict.pricing.notFree}
        </span>
      </p>
      <table className="price-table">
        <caption className="visually-hidden">{dict.pricing.tableCaption.replace("{service}", service)}</caption>
        <thead>
          <tr>
            <th scope="col">{dict.pricing.plan}</th>
            {terms.map((term) => (
              <th key={term} scope="col">
                {dict.pricing[term]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pricing.plans.map((plan) => (
            <tr key={plan.name}>
              <th scope="row">
                {plan.name}
                {plan.people && <small>{dict.pricing.people.replace("{people}", String(plan.people))}</small>}
              </th>
              {terms.map((term) => (
                <PriceCell key={term} term={term} plan={plan} currency={pricing.currency} locale={locale} dict={dict} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="topic-note">{pricing.note}</p>
    </>
  );
}

/**
 * The prices of one service (article page) or of two side by side (comparison page), with a link to the
 * index of all services.
 */
export function PricingBox({
  sides,
  locale,
  dict,
}: {
  sides: { service: string; pricing: Pricing }[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="anatomy-block" aria-label={dict.pricing.boxTitle}>
      <p className="anatomy-block-title">{dict.pricing.boxTitle}</p>
      <div className="training-sides">
        {sides.map(({ service, pricing }) => (
          <div key={service}>
            {sides.length > 1 && <p className="training-service">{service}</p>}
            <PricingDetails service={service} pricing={pricing} locale={locale} dict={dict} />
          </div>
        ))}
      </div>
      <p className="topic-more">
        <a href={`/${locale}/prices`}>
          {dict.pricing.boxLink}
          <span aria-hidden="true"> →</span>
        </a>
      </p>
    </section>
  );
}
