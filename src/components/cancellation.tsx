import type { Cancellation } from "@/engine/articles/cancellation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** What happens to one paid plan after it is cancelled: until when it works, and refunds. */
export function CancellationDetails({ cancellation, dict }: { cancellation: Cancellation; dict: Dictionary }) {
  const { plan, ends, refund, note } = cancellation;
  return (
    <>
      <p className="cancel-plan">{plan}</p>
      <ul className="cancel-badges">
        <li className={`topic-badge cancel-${ends}`}>{dict.cancellation.ends[ends]}</li>
        <li className={`topic-badge refund-${refund}`}>{dict.cancellation.refunds[refund]}</li>
      </ul>
      <p className="topic-note">{note}</p>
    </>
  );
}

/**
 * The answer for one service (article page) or for two side by side (comparison page), with a link
 * to the index of all services.
 */
export function CancellationBox({
  sides,
  locale,
  dict,
}: {
  sides: { service: string; cancellation: Cancellation }[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="anatomy-block" aria-label={dict.cancellation.boxTitle}>
      <p className="anatomy-block-title">{dict.cancellation.boxTitle}</p>
      <div className="training-sides">
        {sides.map(({ service, cancellation }) => (
          <div key={service}>
            {sides.length > 1 && <p className="training-service">{service}</p>}
            <CancellationDetails cancellation={cancellation} dict={dict} />
          </div>
        ))}
      </div>
      <p className="topic-more">
        <a href={`/${locale}/cancel`}>
          {dict.cancellation.boxLink}
          <span aria-hidden="true"> →</span>
        </a>
      </p>
    </section>
  );
}
