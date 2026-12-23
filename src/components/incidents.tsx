import type { Incident } from "@/engine/articles/incidents";
import { formatDate } from "@/engine/format/date";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** One leak or break-in: when, how sure, what left, and what a user can do. */
export function IncidentDetails({
  incident,
  locale,
  dict,
}: {
  incident: Incident;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <>
      <p className="incident-head">
        <time dateTime={incident.date}>{formatDate(incident.date, locale)}</time>{" "}
        <span className={`topic-badge incident-${incident.kind}`}>{dict.incidents.kinds[incident.kind]}</span>
      </p>
      <p className="incident-summary">{incident.summary}</p>
      {incident.via && (
        <p className="topic-note">
          {dict.incidents.via}: {incident.via}
        </p>
      )}
      {incident.advice && (
        <p className="topic-note">
          <strong>{dict.incidents.advice}:</strong> {incident.advice}
        </p>
      )}
    </>
  );
}

/** The incidents of one service, newest first, on its article page, with a link to the index. */
export function IncidentsBox({
  incidents,
  locale,
  dict,
}: {
  incidents: Incident[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="anatomy-block" aria-label={dict.incidents.boxTitle}>
      <p className="anatomy-block-title">{dict.incidents.boxTitle}</p>
      <ul className="incident-box-list">
        {[...incidents]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((incident) => (
            <li key={`${incident.date} ${incident.summary}`}>
              <IncidentDetails incident={incident} locale={locale} dict={dict} />
            </li>
          ))}
      </ul>
      <p className="topic-more">
        <a href={`/${locale}/incidents`}>
          {dict.incidents.boxLink}
          <span aria-hidden="true"> →</span>
        </a>
      </p>
    </section>
  );
}
