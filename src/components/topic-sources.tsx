import type { SourceRef } from "@/engine/content/validators";
import { formatDate } from "@/engine/format/date";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** The article's sources with the given URLs, as small print under an entry of a topic page. */
export function TopicSources({
  sources,
  urls,
  locale,
  dict,
}: {
  sources: SourceRef[];
  urls: string[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <ul className="topic-sources" aria-label={dict.article.sources}>
      {sources
        .filter((source) => urls.includes(source.url))
        .map((source) => (
          <li key={source.url}>
            <a href={source.url} rel="noopener noreferrer" target="_blank">
              {source.label}
            </a>{" "}
            ({dict.article.accessedAt}: {formatDate(source.accessedAt, locale)})
          </li>
        ))}
    </ul>
  );
}
