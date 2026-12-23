import { JsonLd } from "@/components/json-ld";
import { ListFilter } from "@/components/list-filter";
import { TopicSources } from "@/components/topic-sources";
import { ChangeHead, ChangeText } from "@/components/upcoming";
import { allUpcoming } from "@/engine/articles";
import { isMonthOnly, lastDayAhead } from "@/engine/articles/upcoming";
import { buildCalendar } from "@/engine/feed/ics";
import { formatDate } from "@/engine/format/date";
import { buildBreadcrumbList, buildItemList } from "@/engine/seo/jsonld";
import type { PageMeta } from "@/engine/seo/page-head";
import { BASE_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Built from the `upcoming` frontmatter of the articles (src/engine/articles/upcoming.ts).

const LIST_ID = "upcoming";
const CALENDAR_FILE = "upcoming.ics";

export function upcomingMeta(dict: Dictionary): PageMeta {
  return {
    path: "/upcoming",
    title: dict.upcoming.indexTitle,
    description: dict.upcoming.indexLead,
  };
}

/** The calendar file: every change whose day is known. */
export function upcomingCalendar(locale: Locale, dict: Dictionary, today: string): string {
  return buildCalendar({
    name: dict.upcoming.calendarName,
    events: allUpcoming(today)
      .filter(({ date }) => !isMonthOnly(date))
      .map(({ article, index, date }) => {
        const { service, upcoming, updatedAt } = article[locale].frontmatter;
        const { kind, title, summary, advice } = upcoming![index];
        const url = `${BASE_URL}/${locale}/articles/${article.slug}`;
        return {
          uid: `${article.slug}-${date}-${kind}@${new URL(BASE_URL).hostname}`,
          date,
          title: `${service}: ${title}`,
          description: [summary, advice, url].filter(Boolean).join("\n"),
          url,
          updatedAt,
        };
      }),
  });
}

export function UpcomingView({ locale, dict, today }: { locale: Locale; dict: Dictionary; today: string }) {
  const entries = allUpcoming(today);
  const slugs = [...new Set(entries.map(({ article }) => article.slug))];
  const calendarUrl = `${BASE_URL}/${locale}/${CALENDAR_FILE}`;

  const itemList = buildItemList(slugs.map((slug) => ({ url: `${BASE_URL}/${locale}/articles/${slug}` })));
  const breadcrumbs = buildBreadcrumbList([
    { name: dict.nav.home, url: `${BASE_URL}/${locale}` },
    { name: dict.upcoming.indexTitle, url: `${BASE_URL}/${locale}/upcoming` },
  ]);

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbs} />
      <header className="listing-header">
        <h1>{dict.upcoming.indexTitle}</h1>
        <p className="count">
          {dict.upcoming.count
            .replace("{count}", String(entries.length))
            .replace("{services}", String(slugs.length))
            .replace("{date}", formatDate(today, locale))}
        </p>
        <p className="listing-lead">{dict.upcoming.indexLead}</p>
        <p className="listing-lead">{dict.upcoming.scopeNote}</p>
        <p className="listing-lead">
          {/* webcal: opens the calendar app and keeps the entries up to date; the file is a one-time copy. */}
          <a href={calendarUrl.replace(/^https:/, "webcal:")}>{dict.upcoming.subscribe}</a>
          <br />
          <a href={`/${locale}/${CALENDAR_FILE}`} download>
            {dict.upcoming.download}
          </a>
        </p>
      </header>
      <ListFilter
        listId={LIST_ID}
        label={dict.upcoming.filterLabel}
        countTemplate={dict.upcoming.filterCount}
        emptyMessage={dict.upcoming.filterEmpty}
      />
      <ul id={LIST_ID} className="topic-list">
        {entries.map(({ article, index }) => {
          const { service, upcoming, sources } = article[locale].frontmatter;
          const change = upcoming![index];
          return (
            <li
              key={`${article.slug} ${index}`}
              className="topic-item"
              data-until={lastDayAhead(change.date)}
            >
              <ChangeHead change={change} locale={locale} dict={dict} />
              <h2>
                <a href={`/${locale}/articles/${article.slug}`}>{service}</a>
                <span className="change-heading">{change.title}</span>
              </h2>
              <ChangeText change={change} dict={dict} />
              <TopicSources sources={sources} urls={change.sourceUrls} locale={locale} dict={dict} />
            </li>
          );
        })}
      </ul>
    </>
  );
}
