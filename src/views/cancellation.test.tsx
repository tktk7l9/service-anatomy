import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ALL_ARTICLES } from "@/engine/articles";
import { getDictionary } from "@/i18n/dictionaries";
import { CancellationView, cancellationMeta } from "./cancellation";

const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.cancellation);

describe.each(["ja", "en"] as const)("cancellation index (%s)", (locale) => {
  it("lists every article that states it once, under its answer, with its note and sources", async () => {
    const dict = await getDictionary(locale);
    render(<CancellationView locale={locale} dict={dict} />);
    expect(screen.getByText(dict.cancellation.count.replace("{count}", String(stated.length)))).toBeVisible();

    for (const article of stated) {
      const { service, cancellation, sources } = article[locale].frontmatter;
      const { plan, ends, refund, note, sourceUrls } = cancellation!;
      const group = screen.getByRole("region", { name: dict.cancellation.groups[ends].title });
      const heading = within(group).getByRole("heading", { level: 3, name: service });
      expect(within(heading).getByRole("link")).toHaveAttribute("href", `/${locale}/articles/${article.slug}`);
      const item = heading.closest("li")!;
      for (const text of [plan, dict.cancellation.ends[ends], dict.cancellation.refunds[refund], note]) {
        expect(item).toHaveTextContent(text);
      }
      for (const url of sourceUrls) {
        const label = sources.find((source) => source.url === url)!.label;
        expect(within(item).getByRole("link", { name: label })).toHaveAttribute("href", url);
      }
    }
  });

  it("starts with what to check whatever the service", async () => {
    const dict = await getDictionary(locale);
    render(<CancellationView locale={locale} dict={dict} />);
    const tips = screen.getByRole("region", { name: dict.cancellation.tipsTitle });
    expect(within(tips).getAllByRole("listitem")).toHaveLength(dict.cancellation.tips.length);
  });

  it("has a title and its own path", async () => {
    const dict = await getDictionary(locale);
    expect(cancellationMeta(dict)).toMatchObject({ title: dict.cancellation.indexTitle, path: "/cancel" });
  });
});
