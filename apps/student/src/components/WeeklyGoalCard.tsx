import { Target } from "lucide-react";
import { useId } from "react";
import { Link } from "react-router";
import type { WeeklyGoalSummary } from "../lib/activity.js";
import { useT } from "../lib/i18n.js";
import { Progress } from "./ui.js";

/** Honest Sunday–Saturday learning milestone card (questions answered + topics finished). */
export function WeeklyGoalCard({
  summary,
  editHref = "/me#weekly-goal",
}: {
  summary: WeeklyGoalSummary;
  editHref?: string;
}) {
  const { t } = useT();
  const headingId = useId();
  const progressText = t("weeklyGoalProgress", { done: summary.completed, target: summary.target });

  return (
    <section className="weekly-goal-card" aria-labelledby={headingId}>
      <div className="weekly-goal-card__head">
        <h2 id={headingId} className="weekly-goal-card__title">
          <Target size={16} aria-hidden />
          {t("weeklyGoalTitle")}
        </h2>
        <Link to={editHref} className="section__link">
          {t("weeklyGoalEdit")}
        </Link>
      </div>
      <p className="weekly-goal-card__progress">{progressText}</p>
      <Progress value={summary.completed} max={summary.target} label={progressText} />
      <div className="weekly-goal-card__meta">
        <span>
          {t("weeklyGoalBreakdown", {
            questions: summary.questionsThisWeek,
            topics: summary.topicsThisWeek,
          })}
        </span>
        <span className={summary.reached ? "weekly-goal-card__done" : undefined}>
          {summary.reached ? t("weeklyGoalReached") : t("weeklyGoalRemaining", { n: summary.remaining })}
        </span>
      </div>
    </section>
  );
}
