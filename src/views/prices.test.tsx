import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ALL_ARTICLES, appMarkups } from "@/engine/articles";
import { formatPrice } from "@/engine/articles/pricing";
import { getDictionary } from "@/i18n/dictionaries";
import { PricesView, pricesMeta } from "./prices";

const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.pricing);

describe.each(["ja", "en"] as const)("price index (%s)", (locale) => {
  it("lists every article that states its prices once, under its category, with its plans, note and sources", async () => {
    const dict = await getDictionary(locale);
    render(<PricesView locale={locale} dict={dict} />);
    expect(screen.getByText(dict.pricing.count.replace("{count}", String(stated.length)))).toBeVisible();

    for (const article of stated) {
      const { service, category, pricing, sources } = article[locale].frontmatter;
      const group = screen.getByRole("region", { name: dict.categories[category] });
      const heading = within(group).getByRole("heading", { level: 3, name: service });
      expect(within(heading).getByRole("link")).toHaveAttribute("href", `/${locale}/articles/${article.slug}`);
      const item = heading.closest("li")!;
      expect(item).toHaveTextContent(pricing!.free ? dict.pricing.free : dict.pricing.notFree);
      expect(item).toHaveTextContent(pricing!.note);
      for (const plan of pricing!.plans) {
        expect(item).toHaveTextContent(plan.name);
        expect(item).toHaveTextContent(formatPrice((plan.monthly ?? plan.yearly)!, pricing!.currency, locale));
      }
      for (const url of pricing!.sourceUrls) {
        const label = sources.find((source) => source.url === url)!.label;
        expect(within(item).getByRole("link", { name: label })).toHaveAttribute("href", url);
      }
    }
  });

  it("puts the plans that cost more inside the app in one table that leads to each service below", async () => {
    const dict = await getDictionary(locale);
    const { container } = render(<PricesView locale={locale} dict={dict} />);
    const section = screen.getByRole("region", { name: dict.pricing.markupTitle });
    const rows = within(section).getAllByRole("row").slice(1);
    expect(rows).toHaveLength(appMarkups().length);
    expect(rows.length).toBeGreaterThan(0);
    for (const [i, { article, web, inApp, perYear }] of appMarkups().entries()) {
      for (const amount of [web, inApp, perYear]) {
        expect(rows[i]).toHaveTextContent(formatPrice(amount, "JPY", locale));
      }
      const link = within(rows[i]).getByRole("link", { name: article[locale].frontmatter.service });
      expect(link).toHaveAttribute("href", `#${article.slug}`);
      expect(container.querySelector(`li[id="${article.slug}"]`)).not.toBeNull();
    }
  });

  it("starts with what to check, and leads to what happens after cancelling", async () => {
    const dict = await getDictionary(locale);
    render(<PricesView locale={locale} dict={dict} />);
    const tips = screen.getByRole("region", { name: dict.pricing.tipsTitle });
    expect(within(tips).getAllByRole("listitem")).toHaveLength(dict.pricing.tips.length);
    expect(within(tips).getByRole("link")).toHaveAttribute("href", `/${locale}/cancel`);
  });

  it("has a title and its own path", async () => {
    const dict = await getDictionary(locale);
    expect(pricesMeta(dict)).toMatchObject({ title: dict.pricing.indexTitle, path: "/prices" });
  });
});
