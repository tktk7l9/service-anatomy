import { DISCLOSURE_PATH } from "@/engine/articles/disclosure";
import type { PageMeta } from "@/engine/seo/page-head";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function aboutMeta(dict: Dictionary): PageMeta {
  return { path: "/about", title: dict.about.title };
}

export function AboutView({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="static-page">
      <h1>{dict.about.title}</h1>
      <p className="article-lead">{dict.about.lead}</p>
      {dict.about.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <h2>{dict.about.methodologyTitle}</h2>
      <ul>
        {dict.about.methodology.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>{dict.about.dataTitle}</h2>
      <p>{dict.about.dataBody}</p>
      <p>
        <a href="/api/anatomy.json">/api/anatomy.json</a>
      </p>
      <h2>{dict.about.disclaimerTitle}</h2>
      <p>{dict.about.disclaimerBody}</p>
      <p>
        <a href={`/${locale}${DISCLOSURE_PATH}`}>{dict.about.disclosureLink}</a>
      </p>
    </div>
  );
}
