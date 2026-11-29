import { ArrowRight, Target } from "lucide-react";
import { Link } from "react-router";
import { useT } from "../lib/i18n.js";
import type { TodayPlan } from "../lib/today.js";

/** The day's short practice set (D-078): what is in it, and one button to start. */
export function TodayCard({ plan }: { plan: TodayPlan }) {
  const { t } = useT();
  const { mistakes, due, current } = plan.counts;
  const parts = [
    ...(mistakes > 0 ? [t(mistakes === 1 ? "todayMistakes1" : "todayMistakes", { n: mistakes })] : []),
    ...(due > 0 ? [t(due === 1 ? "todayDue1" : "todayDue", { n: due })] : []),
    ...(current > 0 ? [t("todayCurrent")] : []),
  ];
  return (
    <Link to="/practice/today" className="today-card">
      <span className="today-card__icon" aria-hidden>
        <Target size={22} />
      </span>
      <span className="today-card__text">
        <span className="today-card__eyebrow">{t("todayTitle")}</span>
        <span className="today-card__title">{t("todayLength")}</span>
        {parts.length > 0 ? <span className="today-card__parts">{parts.join(" · ")}</span> : null}
      </span>
      <span className="today-card__cta">
        {t("todayStart")} <ArrowRight size={18} aria-hidden />
      </span>
    </Link>
  );
}
