import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ALL_ARTICLES } from "@/engine/articles";
import { getDictionary } from "@/i18n/dictionaries";
import { AiTrainingView, aiTrainingMeta } from "./ai-training";

const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.aiTraining);

describe.each(["ja", "en"] as const)("AI training index (%s)", (locale) => {
  it("lists every article that states it once, with its plans, note and sources", async () => {
    const dict = await getDictionary(locale);
    render(<AiTrainingView locale={locale} dict={dict} />);
    expect(screen.getByText(dict.aiTraining.count.replace("{count}", String(stated.length)))).toBeVisible();

    for (const article of stated) {
      const { service, aiTraining, sources } = article[locale].frontmatter;
      const heading = screen.getByRole("heading", { level: 3, name: service });
      expect(within(heading).getByRole("link")).toHaveAttribute("href", `/${locale}/articles/${article.slug}`);
      const item = heading.closest("li")!;
      expect(item).toHaveTextContent(aiTraining!.note);
      for (const plan of aiTraining!.plans) {
        expect(within(item).getByText(plan.name).closest("li")).toHaveTextContent(dict.aiTraining.uses[plan.use]);
      }
      for (const url of aiTraining!.sourceUrls) {
        const label = sources.find((source) => source.url === url)!.label;
        expect(within(item).getByRole("link", { name: label })).toHaveAttribute("href", url);
      }
    }
  });

  it("puts each service under the heading for its first plan", async () => {
    const dict = await getDictionary(locale);
    render(<AiTrainingView locale={locale} dict={dict} />);
    for (const article of stated) {
      const { service, aiTraining } = article[locale].frontmatter;
      const group = screen.getByRole("region", { name: dict.aiTraining.groups[aiTraining!.plans[0].use].title });
      expect(within(group).getByRole("heading", { level: 3, name: service })).toBeVisible();
    }
  });

  it("has a title and its own path", async () => {
    const dict = await getDictionary(locale);
    expect(aiTrainingMeta(dict)).toMatchObject({
      title: dict.aiTraining.indexTitle,
      path: "/ai-training",
    });
  });
});
