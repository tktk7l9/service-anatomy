import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ALL_ARTICLES } from "@/engine/articles";
import { isMonthOnly, lastDayAhead } from "@/engine/articles/upcoming";
import { getDictionary } from "@/i18n/dictionaries";
import { initListFilters } from "@/scripts/list-filter";
import { UpcomingView, upcomingCalendar, upcomingMeta } from "./upcoming";

// Before every entry's date, so that the tests do not depend on the day they run.
const EARLY = "2020-01-01";
const stated = ALL_ARTICLES.filter((article) => article.ja.frontmatter.upcoming);
const total = stated.reduce((sum, article) => sum + article.ja.frontmatter.upcoming!.length, 0);

describe.each(["ja", "en"] as const)("coming changes (%s)", (locale) => {
  it("lists every change with its date, kind, advice and sources", async () => {
    const dict = await getDictionary(locale);
    render(<UpcomingView locale={locale} dict={dict} today={EARLY} />);
    for (const article of stated) {
      const { service, upcoming, sources } = article[locale].frontmatter;
      for (const change of upcoming!) {
        const item = screen
          .getAllByText(change.summary)
          .map((summary) => summary.closest("li")!)
          .find((candidate) => within(candidate).queryByRole("link", { name: service }))!;
        expect(within(item).getByRole("link", { name: service })).toHaveAttribute(
          "href",
          `/${locale}/articles/${article.slug}`,
        );
        expect(item).toHaveAttribute("data-until", lastDayAhead(change.date));
        expect(item).toHaveTextContent(change.title);
        expect(item).toHaveTextContent(dict.upcoming.kinds[change.kind]);
        if (change.advice) expect(item).toHaveTextContent(change.advice);
        for (const url of change.sourceUrls) {
          const label = sources.find((source) => source.url === url)!.label;
          expect(within(item).getByRole("link", { name: label })).toHaveAttribute("href", url);
        }
      }
    }
  });

  it("says how many there are and on which day, and leaves out what has passed", async () => {
    const dict = await getDictionary(locale);
    const { rerender, container } = render(<UpcomingView locale={locale} dict={dict} today={EARLY} />);
    expect(container.querySelectorAll(".topic-item")).toHaveLength(total);
    expect(container.querySelector(".count")).toHaveTextContent(new RegExp(`${total}.*${stated.length}.*2020`));

    rerender(<UpcomingView locale={locale} dict={dict} today="9999-12-31" />);
    expect(container.querySelectorAll(".topic-item")).toHaveLength(0);
  });

  it("offers the calendar as a subscription and as a file", async () => {
    const dict = await getDictionary(locale);
    render(<UpcomingView locale={locale} dict={dict} today={EARLY} />);
    expect(screen.getByRole("link", { name: dict.upcoming.subscribe })).toHaveAttribute(
      "href",
      expect.stringMatching(new RegExp(`^webcal://[^/]+/${locale}/upcoming\\.ics$`)),
    );
    expect(screen.getByRole("link", { name: dict.upcoming.download })).toHaveAttribute(
      "href",
      `/${locale}/upcoming.ics`,
    );
  });

  it("can be filtered, and says that an empty result proves nothing", async () => {
    const dict = await getDictionary(locale);
    render(<UpcomingView locale={locale} dict={dict} today={EARLY} />);
    initListFilters();
    fireEvent.input(screen.getByRole("searchbox", { name: dict.upcoming.filterLabel }), {
      target: { value: "zzzz" },
    });
    expect(screen.getByRole("status")).toHaveTextContent(dict.upcoming.filterEmpty);
  });

  it("the calendar has one entry with its own id per change whose day is known", async () => {
    const calendar = upcomingCalendar(locale, await getDictionary(locale), EARLY).replaceAll("\r\n ", "");
    const uids = [...calendar.matchAll(/^UID:(.*)$/gm)].map((match) => match[1]);
    const days = stated.flatMap((article) =>
      article.ja.frontmatter
        .upcoming!.filter((change) => !isMonthOnly(change.date))
        .map((change) => expect.stringContaining(`${article.slug}-${change.date}-${change.kind}@`)),
    );
    expect(uids).toHaveLength(days.length);
    expect(uids).toEqual(expect.arrayContaining(days));
    expect(new Set(uids).size).toBe(uids.length);
  });

  it("has a title and its own path", async () => {
    const dict = await getDictionary(locale);
    expect(upcomingMeta(dict)).toMatchObject({ title: dict.upcoming.indexTitle, path: "/upcoming" });
  });
});
