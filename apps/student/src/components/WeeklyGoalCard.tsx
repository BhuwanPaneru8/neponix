import { Flame, Target } from "lucide-react";
import { useId } from "react";
import { Link } from "react-router";
import type { StudyActivity, WeeklyGoalSummary } from "../lib/activity.js";
import { useT } from "../lib/i18n.js";
import { Progress } from "./ui.js";

/** Honest Sunday–Saturday learning milestone card with optional Nepal study streak & today's count. */
export function WeeklyGoalCard({
  summary,
  activity,
  editHref = "/me#weekly-goal",
}: {
  summary: WeeklyGoalSummary;
  activity?: StudyActivity;
  editHref?: string;
}) {
  const { t } = useT();
  const headingId = useId();
  const progressText = t("weeklyGoalProgress", { done: summary.completed, target: summary.target });
  const showMomentum = Boolean(activity && (activity.streakDays > 0 || activity.todayQuestions > 0));

  return (
    <section className="weekly-goal-card" aria-labelledby={headingId}>
      <div className="weekly-goal-card__head">
        <h2 id={headingId} className="weekly-goal-card__title">
          <Target size={16} aria-hidden />
          {t("weeklyGoalTitle")}
        </h2>
        <div className="weekly-goal-card__right">
          {showMomentum && activity ? (
            <span className="weekly-goal-card__streak">
              <Flame size={13} aria-hidden />
              {activity.streakDays > 0
                ? t(activity.streakDays === 1 ? "streakDays1" : "streakDays", { n: activity.streakDays })
                : t("streakToday", { n: activity.todayQuestions })}
            </span>
          ) : null}
          <Link to={editHref} className="section__link">
            {t("weeklyGoalEdit")}
          </Link>
        </div>
      </div>
      <p className="weekly-goal-card__progress">{progressText}</p>
      <Progress value={summary.completed} max={summary.target} label={progressText} />
      <div className="weekly-goal-card__meta">
        <span>
          {t("weeklyGoalBreakdown", {
            questions:
              summary.questionsThisWeek === 1
                ? t("weeklyGoalQuestion")
                : t("weeklyGoalQuestions", { n: summary.questionsThisWeek }),
            topics:
              summary.topicsThisWeek === 1
                ? t("weeklyGoalTopic")
                : t("weeklyGoalTopics", { n: summary.topicsThisWeek }),
          })}
        </span>
        <span className={summary.reached ? "weekly-goal-card__done" : undefined}>
          {summary.reached ? t("weeklyGoalReached") : t("weeklyGoalRemaining", { n: summary.remaining })}
        </span>
      </div>
    </section>
  );
}
