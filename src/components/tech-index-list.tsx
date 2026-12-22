"use client";

import type { Locale } from "@/i18n/config";
import { IntentLink } from "./intent-link";

/** [slug, display name, number of articles] */
export type TechIndexRow = readonly [slug: string, name: string, count: number];

/**
 * The tech index: over 1,100 links. A client component only for its size: the RSC payload carries
 * these short rows instead of the element tree of every <li> (it was more than half of the page).
 */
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
          <IntentLink href={`/${locale}/tech/${slug}`}>
            {name}
            <span className="tech-count">{count}</span>
          </IntentLink>
        </li>
      ))}
    </ul>
  );
}
