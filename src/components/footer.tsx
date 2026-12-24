import { DISCLOSURE_PATH } from "@/engine/articles/disclosure";
import { GITHUB_URL } from "@/engine/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>{dict.footer.disclaimer}</p>
        <p>{dict.footer.trademark}</p>
        <p>
          <a href={`/${locale}/ai-training`}>{dict.footer.aiTraining}</a>
        </p>
        <p>
          <a href={`/${locale}/prices`}>{dict.footer.prices}</a>
        </p>
        <p>
          <a href={`/${locale}/cancel`}>{dict.footer.cancellation}</a>
        </p>
        <p>
          <a href={`/${locale}/incidents`}>{dict.footer.incidents}</a>
        </p>
        <p>
          <a href={`/${locale}/upcoming`}>{dict.footer.upcoming}</a>
        </p>
        <p>
          <a href={`/${locale}${DISCLOSURE_PATH}`}>{dict.footer.disclosure}</a>
        </p>
        <p>
          © {new Date().getFullYear()} {dict.meta.siteName} ·{" "}
          <a href={GITHUB_URL} rel="noopener noreferrer" target="_blank">
            {dict.footer.github} ↗
          </a>
        </p>
      </div>
    </footer>
  );
}
