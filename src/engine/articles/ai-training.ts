import {
  asRecord,
  fail,
  requireArray,
  requireString,
  type SourceRef,
} from "@/engine/content/validators";
import type { Article } from "./load";

// Whether what a user puts into a service is used to train AI, per plan. Articles that answer this
// in the body also state it in the frontmatter (`aiTraining`), and /[locale]/ai-training, the
// article pages, the comparison pages and /api/anatomy.json are all built from that one place.

/**
 * - on: included from the start, and the user or an admin can turn it off
 * - always: included, and the pages we checked describe no way to turn it off
 * - unstated: the pages we checked do not say
 * - off: not included from the start, but it can be allowed
 * - none: the service says it does not train on it
 *
 * The order is the order of the groups on /[locale]/ai-training.
 */
export const AI_TRAINING_USES = ["on", "always", "unstated", "off", "none"] as const;
export type AiTrainingUse = (typeof AI_TRAINING_USES)[number];

export interface AiTrainingPlan {
  /** Plans or kinds of data the answer covers, e.g. "Free, Plus, Pro". */
  name: string;
  use: AiTrainingUse;
}

export interface AiTraining {
  /** From the plan an individual starts on to company plans. The first entry decides the group. */
  plans: AiTrainingPlan[];
  /** Where the setting is, and what it does not cover. */
  note: string;
  /** Each must also be listed in the article's sources, which hold the label and the date checked. */
  sourceUrls: string[];
}

export function parseAiTraining(
  obj: Record<string, unknown>,
  sources: readonly SourceRef[],
  context: string,
): AiTraining | undefined {
  if (obj.aiTraining === undefined) {
    return undefined;
  }
  const entryContext = `${context}: aiTraining`;
  const record = asRecord(obj.aiTraining, context, "aiTraining");
  return {
    plans: requireArray(record, "plans", entryContext).map((raw, i) => {
      const planContext = `${entryContext}.plans[${i}]`;
      const plan = asRecord(raw, planContext, "element");
      const use = requireString(plan, "use", planContext);
      if (!(AI_TRAINING_USES as readonly string[]).includes(use)) {
        fail(planContext, `use must be one of ${AI_TRAINING_USES.join(" | ")}`);
      }
      return { name: requireString(plan, "name", planContext), use: use as AiTrainingUse };
    }),
    note: requireString(record, "note", entryContext),
    sourceUrls: requireArray(record, "sourceUrls", entryContext).map((url) => {
      const source = sources.find((candidate) => candidate.url === url);
      return source?.url ?? fail(entryContext, `sourceUrls must be listed in sources (${String(url)})`);
    }),
  };
}

/** The answers and their sources must be the same in both languages; names and notes are translated. */
export function aiTrainingParityIssues(ja: AiTraining | undefined, en: AiTraining | undefined): string[] {
  const issues: string[] = [];
  const uses = (value: AiTraining | undefined) => value?.plans.map((plan) => plan.use).join(",") ?? "none set";
  const urls = (value: AiTraining | undefined) => value?.sourceUrls.join(",") ?? "none set";
  if (uses(ja) !== uses(en)) {
    issues.push(`aiTraining.plans differs between ja/en (ja=${uses(ja)} / en=${uses(en)})`);
  }
  if (urls(ja) !== urls(en)) {
    issues.push(`aiTraining.sourceUrls differs between ja/en (ja=${urls(ja)} / en=${urls(en)})`);
  }
  return issues;
}

export interface AiTrainingGroup {
  use: AiTrainingUse;
  /** Sorted by slug. */
  articles: Article[];
}

/** Articles that state `aiTraining`, grouped by the answer for their first plan. Empty groups are dropped. */
export function groupByAiTraining(articles: readonly Article[]): AiTrainingGroup[] {
  return AI_TRAINING_USES.map((use) => ({
    use,
    articles: articles
      .filter((article) => article.ja.frontmatter.aiTraining?.plans[0].use === use)
      .sort((a, b) => a.slug.localeCompare(b.slug)),
  })).filter((group) => group.articles.length > 0);
}
