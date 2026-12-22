import { IntentLink } from "./intent-link";
import type { AiTraining, AiTrainingPlan } from "@/engine/articles/ai-training";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** The answer per plan: is what you put in used to train AI? */
export function AiTrainingPlans({ plans, dict }: { plans: AiTrainingPlan[]; dict: Dictionary }) {
  return (
    <ul className="training-plans">
      {plans.map((plan) => (
        <li key={plan.name}>
          <span>{plan.name}</span>{" "}
          <span className={`training-badge training-${plan.use}`}>{dict.aiTraining.uses[plan.use]}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The answer for one service (article page) or for two side by side (comparison page), with a link
 * to the index of all services.
 */
export function AiTrainingBox({
  sides,
  locale,
  dict,
}: {
  sides: { service: string; training: AiTraining }[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="anatomy-block" aria-label={dict.aiTraining.boxTitle}>
      <p className="anatomy-block-title">{dict.aiTraining.boxTitle}</p>
      <div className="training-sides">
        {sides.map(({ service, training }) => (
          <div key={service}>
            {sides.length > 1 && <p className="training-service">{service}</p>}
            <AiTrainingPlans plans={training.plans} dict={dict} />
            <p className="training-note">{training.note}</p>
          </div>
        ))}
      </div>
      <p className="training-more">
        <IntentLink href={`/${locale}/ai-training`}>
          {dict.aiTraining.boxLink}
          <span aria-hidden="true"> →</span>
        </IntentLink>
      </p>
    </section>
  );
}
