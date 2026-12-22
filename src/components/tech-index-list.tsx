import type { Locale } from "@/i18n/config";

/** [slug, display name, number of articles] */
export type TechIndexRow = readonly [slug: string, name: string, count: number];

/** The tech index: over 1,100 links. */
export function TechIndexList({
  id,
  rows,
  locale,
}: {
  id: string;
  rows: readonly TechIndexRow[];
  locale: Locale;
}) {
  return (
    <ul id={id} className="tag-list tech-index">
      {rows.map(([slug, name, count]) => (
        <li key={slug}>
          <a href={`/${locale}/tech/${slug}`}>
            {name}
            <span className="tech-count">{count}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
