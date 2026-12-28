import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ALL_ARTICLES } from "@/engine/articles";
import { getDictionary } from "@/i18n/dictionaries";
import { initListFilters } from "@/scripts/list-filter";
import { IncidentsView, incidentsMeta } from "./incidents";

const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.incidents);

describe.each(["ja", "en"] as const)("incident index (%s)", (locale) => {
  it("lists every stated incident with its date, kind, advice and sources", async () => {
    const dict = await getDictionary(locale);
    render(<IncidentsView locale={locale} dict={dict} />);
    const total = stated.reduce((sum, article) => sum + article.ja.frontmatter.incidents!.length, 0);
    expect(
      screen.getByText(
        dict.incidents.count.replace("{count}", String(total)).replace("{services}", String(stated.length)),
      ),
    ).toBeVisible();

    for (const article of stated) {
      const { service, incidents, sources } = article[locale].frontmatter;
      const links = screen.getAllByRole("link", { name: service });
      expect(links).toHaveLength(incidents!.length);
      for (const incident of incidents!) {
        const item = screen.getByText(incident.summary).closest("li")!;
        expect(within(item).getByRole("link", { name: service })).toHaveAttribute(
          "href",
          `/${locale}/articles/${article.slug}`,
        );
        expect(item).toHaveTextContent(dict.incidents.kinds[incident.kind]);
        if (incident.advice) expect(item).toHaveTextContent(incident.advice);
        if (incident.via) expect(item).toHaveTextContent(incident.via);
        for (const url of incident.sourceUrls) {
          const label = sources.find((source) => source.url === url)!.label;
          expect(within(item).getByRole("link", { name: label })).toHaveAttribute("href", url);
        }
      }
    }
  });

  it("can be filtered by service name, and says that an empty result proves nothing", async () => {
    const dict = await getDictionary(locale);
    render(<IncidentsView locale={locale} dict={dict} />);
    initListFilters();
    const filter = screen.getByRole("searchbox", { name: dict.incidents.filterLabel });

    fireEvent.input(filter, { target: { value: "todoist" } });
    expect(screen.getByRole("heading", { level: 2, name: "Todoist" })).toBeVisible();
    expect(screen.queryByRole("heading", { level: 2, name: "Railway" })).toBeNull();

    // Every word may match anywhere in an entry, so ordinary words would find something sooner or later.
    fireEvent.input(filter, { target: { value: "qzxqzx" } });
    expect(screen.getByRole("status")).toHaveTextContent(dict.incidents.filterEmpty);
  });

  it("has a title and its own path", async () => {
    const dict = await getDictionary(locale);
    expect(incidentsMeta(dict)).toMatchObject({ title: dict.incidents.indexTitle, path: "/incidents" });
  });
});
