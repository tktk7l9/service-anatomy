import { asRecord, fail, parseListedUrls, requireArray, requireString, type SourceRef } from "@/engine/content/validators";
import type { Locale } from "@/i18n/config";
import type { Article } from "./load";
import { CATEGORY_IDS, type CategoryId } from "./taxonomy";

// What it costs one person (or one family) to use a service. Articles about services that people pay for
// themselves state it in the frontmatter (`pricing`), and /[locale]/prices, the article pages, the comparison
// pages and /api/anatomy.json are all built from that one place, so a price rise is edited in the article only.

export const CURRENCIES = ["JPY", "USD", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Amounts in the currency of the `pricing` entry, as the service charges them. At least one is set. */
export interface PriceTerms {
  /** One month, when paying month by month. */
  monthly?: number;
  /** One year, when paying for the year at once. */
  yearly?: number;
}

export interface PricingPlan extends PriceTerms {
  name: string;
  /** The price of the same plan when it is bought inside the phone app, if that differs. */
  inApp?: PriceTerms;
  /** How many people one payment covers, for plans meant to be shared. */
  people?: number;
}

export interface Pricing {
  currency: Currency;
  /** Whether the service can be used without paying, with no end date (a trial does not count). */
  free: boolean;
  /** The plans one person or family would choose from, cheapest first. */
  plans: PricingPlan[];
  /** What the price depends on: where to buy, what is left out, what changed lately. */
  note: string;
  /** Each must also be listed in the article's sources, which hold the label and the date checked. */
  sourceUrls: string[];
}

function parseAmount(record: Record<string, unknown>, field: "monthly" | "yearly", context: string): number | undefined {
  const value = record[field];
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    fail(context, `${field} must be a number above 0`);
  }
  return value;
}

function parseTerms(record: Record<string, unknown>, context: string): PriceTerms {
  const monthly = parseAmount(record, "monthly", context);
  const yearly = parseAmount(record, "yearly", context);
  if (monthly === undefined && yearly === undefined) {
    fail(context, "needs monthly or yearly");
  }
  return { ...(monthly !== undefined && { monthly }), ...(yearly !== undefined && { yearly }) };
}

function parsePlan(raw: unknown, context: string): PricingPlan {
  const record = asRecord(raw, context, "element");
  const plan: PricingPlan = { name: requireString(record, "name", context), ...parseTerms(record, context) };
  if (record.inApp !== undefined) {
    const inAppContext = `${context}.inApp`;
    plan.inApp = parseTerms(asRecord(record.inApp, context, "inApp"), inAppContext);
    if (!compareInApp(plan)) {
      fail(inAppContext, "needs an amount for the same term as the plan");
    }
  }
  if (record.people !== undefined) {
    if (!Number.isInteger(record.people) || (record.people as number) < 2) {
      fail(context, "people must be a whole number, 2 or more");
    }
    plan.people = record.people as number;
  }
  return plan;
}

export function parsePricing(
  obj: Record<string, unknown>,
  sources: readonly SourceRef[],
  context: string,
): Pricing | undefined {
  if (obj.pricing === undefined) {
    return undefined;
  }
  const entryContext = `${context}: pricing`;
  const record = asRecord(obj.pricing, context, "pricing");
  const currency = requireString(record, "currency", entryContext);
  if (!(CURRENCIES as readonly string[]).includes(currency)) {
    fail(entryContext, `currency must be one of ${CURRENCIES.join(" | ")}`);
  }
  if (typeof record.free !== "boolean") {
    fail(entryContext, "free must be true or false");
  }
  return {
    currency: currency as Currency,
    free: record.free,
    plans: requireArray(record, "plans", entryContext).map((raw, i) => parsePlan(raw, `${entryContext}.plans[${i}]`)),
    note: requireString(record, "note", entryContext),
    sourceUrls: parseListedUrls(record, sources, entryContext),
  };
}

/** Amounts, currency and sources must be the same in both languages; plan names and notes are translated. */
export function pricingParityIssues(ja: Pricing | undefined, en: Pricing | undefined): string[] {
  const describeValue = (value: Pricing | undefined) =>
    value
      ? JSON.stringify([
          value.currency,
          value.free,
          value.plans.map(({ monthly, yearly, inApp, people }) => ({ monthly, yearly, inApp, people })),
          value.sourceUrls,
        ])
      : "none set";
  return describeValue(ja) === describeValue(en)
    ? []
    : [`pricing differs between ja/en (ja=${describeValue(ja)} / en=${describeValue(en)})`];
}

/** 12800 → "12,800円" / "¥12,800"; 19.99 → "19.99ドル" / "$19.99". Cents are shown only when there are any. */
export function formatPrice(amount: number, currency: Currency, locale: Locale): string {
  const digits = currency === "JPY" || Number.isInteger(amount) ? 0 : 2;
  const text = amount.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  if (locale === "ja") {
    return `${text}${{ JPY: "円", USD: "ドル", EUR: "ユーロ" }[currency]}`;
  }
  return `${{ JPY: "¥", USD: "$", EUR: "€" }[currency]}${text}`;
}

export interface AppExtra {
  term: keyof PriceTerms;
  /** Both amounts are for `term`. */
  web: number;
  inApp: number;
  /** The difference over a year. Below 0 when the app is cheaper. */
  perYear: number;
}

/**
 * What changes when the plan is bought inside the app. Compares the same term: month by month where both
 * have it, otherwise the yearly price. Undefined when there is nothing to compare.
 */
export function compareInApp({ monthly, yearly, inApp }: PricingPlan): AppExtra | undefined {
  if (monthly !== undefined && inApp?.monthly !== undefined) {
    return { term: "monthly", web: monthly, inApp: inApp.monthly, perYear: (inApp.monthly - monthly) * 12 };
  }
  if (yearly !== undefined && inApp?.yearly !== undefined) {
    return { term: "yearly", web: yearly, inApp: inApp.yearly, perYear: inApp.yearly - yearly };
  }
  return undefined;
}

export interface AppMarkup extends AppExtra {
  article: Article;
  /** Position in `pricing.plans`, the same in both languages. */
  planIndex: number;
}

/**
 * The plans that cost more inside the app, largest difference first; one per service, the one with the largest
 * difference. Only yen prices: the app stores charge people in Japan in yen, so other currencies do not compare.
 */
export function listAppMarkups(articles: readonly Article[]): AppMarkup[] {
  return articles
    .flatMap((article): AppMarkup[] => {
      const pricing = article.ja.frontmatter.pricing;
      if (pricing?.currency !== "JPY") {
        return [];
      }
      return pricing.plans
        .flatMap((plan, planIndex): AppMarkup[] => {
          const extra = compareInApp(plan);
          return extra && extra.perYear > 0 ? [{ article, planIndex, ...extra }] : [];
        })
        .sort((a, b) => b.perYear - a.perYear)
        .slice(0, 1);
    })
    .sort((a, b) => b.perYear - a.perYear);
}

export interface PricingGroup {
  category: CategoryId;
  /** Sorted by slug. */
  articles: Article[];
}

/** Articles that state `pricing`, by category in the site's own order. Empty groups are dropped. */
export function groupByPricing(articles: readonly Article[]): PricingGroup[] {
  return CATEGORY_IDS.map((category) => ({
    category,
    articles: articles
      .filter(({ ja }) => ja.frontmatter.pricing && ja.frontmatter.category === category)
      .sort((a, b) => a.slug.localeCompare(b.slug)),
  })).filter((group) => group.articles.length > 0);
}
