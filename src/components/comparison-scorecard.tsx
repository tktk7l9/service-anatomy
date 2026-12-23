import { SCORE_AXES, type Scores } from "@/engine/articles/schema";
import type { Dictionary } from "@/i18n/dictionaries";

// Core of comparisons: the scores of two articles side by side, one row per axis. A real table, so a
// screen reader says which service and axis a number belongs to. The bars reuse the article
// scorecard's score-track / score-fill.

function overall(scores: Scores): number {
  return SCORE_AXES.reduce((sum, axis) => sum + scores[axis], 0) / SCORE_AXES.length;
}

export function ComparisonScorecard({
  serviceA,
  serviceB,
  scoresA,
  scoresB,
  dict,
}: {
  serviceA: string;
  serviceB: string;
  scoresA: Scores;
  scoresB: Scores;
  dict: Dictionary;
}) {
  return (
    <section className="anatomy-block" aria-label={dict.article.scoresTitle}>
      <p className="anatomy-block-title">{dict.article.scoresTitle}</p>
      <p className="anatomy-block-note">{dict.article.scoresNote}</p>
      <table className="compare-scores">
        <thead>
          <tr>
            <td />
            <th scope="col">{serviceA}</th>
            <th scope="col">{serviceB}</th>
          </tr>
        </thead>
        <tbody>
          {SCORE_AXES.map((axis) => (
            <tr key={axis}>
              <th scope="row">{dict.article.scoreAxes[axis]}</th>
              {[scoresA, scoresB].map((scores, i) => (
                <td key={i}>
                  <span className="score-value">{scores[axis].toFixed(1)}</span>
                  <span className="score-track">
                    <span className="score-fill" data-score={String(scores[axis])} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">{dict.article.scoreOverall}</th>
            {[scoresA, scoresB].map((scores, i) => (
              <td key={i}>
                <span className="score-overall-value">{overall(scores).toFixed(1)}</span>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </section>
  );
}
