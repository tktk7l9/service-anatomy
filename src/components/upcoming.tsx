import { changesAhead, lastDayAhead, type UpcomingChange } from "@/engine/articles/upcoming";
import { formatDayOrMonth } from "@/engine/format/date";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** When a change comes and what sort it is. */
export function ChangeHead({
  change,
  locale,
  dict,
}: {
  change: UpcomingChange;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <p className="incident-head">
      <time className="change-date" dateTime={change.date}>
        {formatDayOrMonth(change.date, locale)}
      </time>{" "}
      <span className={`topic-badge change-${change.kind}`}>{dict.upcoming.kinds[change.kind]}</span>
    </p>
  );
}

/** What changes, and what a user can do before the day. */
export function ChangeText({ change, dict }: { change: UpcomingChange; dict: Dictionary }) {
  return (
    <>
      <p className="incident-summary">{change.summary}</p>
      {change.advice && (
        <p className="topic-note">
          <strong>{dict.upcoming.advice}:</strong> {change.advice}
        </p>
      )}
    </>
  );
}

/**
 * The changes of one service that are still ahead, on its article page. Nothing when there are none.
 * `data-until` lets src/scripts/past-items.ts remove what has passed since the build.
 */
export function UpcomingBox({
  changes,
  today,
  locale,
  dict,
}: {
  changes: UpcomingChange[] | undefined;
  today: string;
  locale: Locale;
  dict: Dictionary;
}) {
  const ahead = changesAhead(changes, today);
  if (ahead.length === 0) return null;
  return (
    <section
      className="anatomy-block"
      aria-label={dict.upcoming.boxTitle}
      data-until={lastDayAhead(ahead[ahead.length - 1].date)}
    >
      <p className="anatomy-block-title">{dict.upcoming.boxTitle}</p>
      <ul className="incident-box-list">
        {ahead.map((change) => (
          <li key={`${change.date} ${change.title}`} data-until={lastDayAhead(change.date)}>
            <ChangeHead change={change} locale={locale} dict={dict} />
            <p className="change-title">{change.title}</p>
            <ChangeText change={change} dict={dict} />
          </li>
        ))}
      </ul>
      <p className="topic-more">
        <a href={`/${locale}/upcoming`}>
          {dict.upcoming.boxLink}
          <span aria-hidden="true"> →</span>
        </a>
      </p>
    </section>
  );
}
