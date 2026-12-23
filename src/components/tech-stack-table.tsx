import type { ReactNode } from "react";
import type { TechStackEntry } from "@/engine/articles/schema";
import { techRefs, type TechUse } from "@/engine/articles/tech";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Renders the frontmatter techStack (inserted at the ::techstack position in the article body).
// confidence is a 3-level badge. confirmed must link to its evidenceUrl (primary source).
// Tech names link to the cross-cutting /tech/<slug> page (list of services using the same tech).

/** Replaces only the tech-token parts of name with links to the cross-cutting pages. */
function linkifyTechName(name: string, locale: Locale): ReactNode[] {
  const refs = techRefs(name);
  const nodes: ReactNode[] = [];
  let rest = name;
  let key = 0;
  for (const ref of refs) {
    const at = rest.indexOf(ref.name);
    /* v8 ignore next -- techRefs tokens always come from name, so there is no not-found path */
    if (at === -1) continue;
    if (at > 0) {
      nodes.push(rest.slice(0, at));
    }
    nodes.push(
      <a key={key++} href={`/${locale}/tech/${ref.slug}`}>
        {ref.name}
      </a>,
    );
    rest = rest.slice(at + ref.name.length);
  }
  if (rest !== "") {
    nodes.push(rest);
  }
  return nodes;
}

function ConfidenceBadge({ entry, dict }: { entry: TechStackEntry; dict: Dictionary }) {
  return <span className={`conf-badge conf-${entry.confidence}`}>{dict.article.confidence[entry.confidence]}</span>;
}

/** The evidence, linked when there is a URL. */
function Evidence({ entry }: { entry: TechStackEntry }) {
  return entry.evidenceUrl ? (
    <a href={entry.evidenceUrl} rel="noopener noreferrer" target="_blank">
      {entry.evidence}
    </a>
  ) : (
    entry.evidence
  );
}

export function TechStackTable({
  entries,
  locale,
  dict,
}: {
  entries: TechStackEntry[];
  locale: Locale;
  dict: Dictionary;
}) {
  const headers = dict.article.techStackHeaders;
  return (
    <section className="anatomy-block" aria-label={dict.article.techStackTitle}>
      <p className="anatomy-block-title">{dict.article.techStackTitle}</p>
      <p className="anatomy-block-note">{dict.article.techStackNote}</p>
      <div className="table-scroll">
        <table className="techstack-table">
          <thead>
            <tr>
              <th scope="col">{headers.layer}</th>
              <th scope="col">{headers.name}</th>
              <th scope="col">{headers.confidence}</th>
              <th scope="col">{headers.evidence}</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, i) => (
              <tr key={i}>
                <td className="techstack-layer">{entry.layer}</td>
                <td className="techstack-name">{linkifyTechName(entry.name, locale)}</td>
                <td>
                  <ConfidenceBadge entry={entry} dict={dict} />
                </td>
                <td className="techstack-evidence">
                  <Evidence entry={entry} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/**
 * The other way round, on /tech/<slug>: which services name one technology, and on what evidence.
 * A list, not a table: five columns would leave a phone with one word per line.
 */
export function TechEvidenceList({ uses, locale, dict }: { uses: TechUse[]; locale: Locale; dict: Dictionary }) {
  return (
    <section className="anatomy-block" aria-labelledby="tech-evidence">
      <h2 className="anatomy-block-title" id="tech-evidence">
        {dict.tech.evidenceTitle}
      </h2>
      <p className="anatomy-block-note">{dict.tech.evidenceNote}</p>
      <ul className="tech-evidence">
        {uses.map(({ article, entry }, i) => (
          <li key={i}>
            <p className="tech-evidence-service">
              <a href={`/${locale}/articles/${article.slug}`}>{article[locale].frontmatter.service}</a>
              <ConfidenceBadge entry={entry} dict={dict} />
            </p>
            <div>
              <p className="tech-evidence-use">
                {entry.layer}
                {dict.tech.layerSeparator}
                {entry.name}
              </p>
              <p className="techstack-evidence">
                <Evidence entry={entry} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
