import { formatBsDate } from "@elearning/contracts/calendar";
import {
  type ConcreteDifficulty,
  computeOverallAnalytics,
  computeStudyRecommendations,
  computeTopicMastery,
  daysUntilReview,
  dueTopics,
  type StudyRecommendation,
  type TopicMastery,
} from "@elearning/contracts/mastery";
import { InlinesView } from "@elearning/renderer";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  RefreshCw,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router";
import { EmptyState, ErrorState, Skeleton } from "../components/ui.js";
import { WeeklyGoalCard } from "../components/WeeklyGoalCard.js";
import { computeWeeklyGoal } from "../lib/activity.js";
import { pick } from "../lib/content.js";
import { useOutline } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { hasLearning, type TopicRef, topicsInOrder } from "../lib/outline.js";
import { allResponses, mistakesOf, sessionScore, usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { useDocumentTitle } from "../lib/title.js";

/**
 * Intelligent progress and performance analytics dashboard (G-02, P-06, D-135):
 * KPI readiness summary, personalized study coach, difficulty mastery, 14-day trend,
 * mistake notebook, topic mastery, and spaced-revision queue.
 */
export function Progress() {
  const { t, locale, n } = useT();
  useDocumentTitle(t("progressTitle"));
  const prefs = usePrefs();
  const { sessions } = usePractice();
  const { outline, catalog, isLoading, retry } = useOutline();

  if (catalog.error || outline.error) {
    return (
      <div className="page">
        <ErrorState onRetry={() => void retry()} />
      </div>
    );
  }
  if (isLoading) {
    return (
      <div className="page">
        <Skeleton lines={6} />
      </div>
    );
  }

  const responses = allResponses(sessions);
  const masteries = computeTopicMastery(responses);
  const analytics = computeOverallAnalytics(responses);
  const recommendations = computeStudyRecommendations(masteries, analytics);
  const due = dueTopics(masteries);
  const weeklyGoal = computeWeeklyGoal(sessions, prefs.doneTopicLog, prefs.weeklyGoal);

  if (analytics.totalAttempts === 0) {
    return (
      <div className="page">
        <h1 className="page-title">{t("progressTitle")}</h1>
        <p className="muted page-sub">{t("progressIntro")}</p>
        <WeeklyGoalCard summary={weeklyGoal} />
        <EmptyState icon={BarChart3} title={t("progressEmptyTitle")}>
          <p>{t("progressEmpty")}</p>
          <Link to="/subjects" className="button button--primary">
            {t("browseTopics")}
          </Link>
        </EmptyState>
      </div>
    );
  }

  const allSubjects = outline.data?.subjects ?? [];
  const mine =
    prefs.subjects.length > 0 ? allSubjects.filter((s) => prefs.subjects.includes(s.id)) : allSubjects;
  const refs = new Map<string, TopicRef>(topicsInOrder(allSubjects).map((ref) => [ref.topic.id, ref]));
  const masteryByNode = new Map<string, TopicMastery>(masteries.map((m) => [m.nodeId, m]));
  const mistakePreviews = new Map(mistakesOf(sessions).map((m) => [m.itemId, m.preview]));

  const focus = masteries.filter((m) => m.status !== "strong");
  const strong = masteries.filter((m) => m.status === "strong");

  const deltaPct = analytics.accuracyDelta !== null ? Math.round(analytics.accuracyDelta * 100) : null;
  const maxDayAttempts = Math.max(1, ...analytics.dailyTrend.map((d) => d.attempts));
  const difficultyBands: Array<{ band: ConcreteDifficulty; label: string }> = [
    { band: "easy", label: t("diffEasy") },
    { band: "medium", label: t("diffMedium") },
    { band: "hard", label: t("diffHard") },
  ];

  const coachCopy = (rec: StudyRecommendation): { title: string; sub: string; to: string; cta: string } => {
    switch (rec.kind) {
      case "mistakes":
        return {
          title: t("progressCoachMistakes", { n: rec.count ?? 0 }),
          sub: t("progressCoachMistakesSub"),
          to: "/practice/mistakes",
          cta: t("progressCoachStart"),
        };
      case "revision":
        return {
          title: t("progressCoachRevision", { n: rec.count ?? 0 }),
          sub: t("progressCoachRevisionSub"),
          to: "/practice/revision",
          cta: t("progressCoachStart"),
        };
      case "weak_topic": {
        const ref = rec.nodeId ? refs.get(rec.nodeId) : undefined;
        const m = rec.nodeId ? masteryByNode.get(rec.nodeId) : undefined;
        return {
          title: t("progressCoachWeakTopic", {
            topic: ref ? titleOf(ref.topic, locale) : t("topic1", { n: 1 }),
          }),
          sub: t("progressCoachWeakTopicSub", { score: Math.round((m?.score ?? 0) * 100) }),
          to: rec.nodeId ? `/practice/${rec.nodeId}` : "/tests/create",
          cta: t("progressCoachStart"),
        };
      }
      case "difficulty_up":
        return {
          title: t("progressCoachDiffUp"),
          sub: t("progressCoachDiffUpSub"),
          to: "/tests/create?difficulty=hard",
          cta: t("progressCoachBuild"),
        };
      case "fundamentals":
        return {
          title: t("progressCoachFundamentals"),
          sub: t("progressCoachFundamentalsSub"),
          to: "/tests/create?difficulty=easy",
          cta: t("progressCoachBuild"),
        };
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">{t("progressTitle")}</h1>
      <p className="muted page-sub">{t("progressIntro")}</p>

      <section className="kpi-grid" aria-label={t("progressTitle")}>
        <div className="kpi-card">
          <span className="kpi-card__label">{t("progressKpiAccuracy")}</span>
          <span className="kpi-card__value">
            {analytics.overallAccuracy !== null ? `${n(Math.round(analytics.overallAccuracy * 100))}%` : "—"}
          </span>
          {deltaPct !== null && deltaPct !== 0 ? (
            <span className={`kpi-card__delta ${deltaPct > 0 ? "is-up" : "is-down"}`}>
              {deltaPct > 0 ? <TrendingUp size={13} aria-hidden /> : <TrendingDown size={13} aria-hidden />}
              {deltaPct > 0
                ? t("progressKpiDeltaUp", { n: deltaPct })
                : t("progressKpiDeltaDown", { n: deltaPct })}
            </span>
          ) : null}
        </div>
        <div className="kpi-card">
          <span className="kpi-card__label">{t("progressKpiQuestions")}</span>
          <span className="kpi-card__value">{n(analytics.totalAttempts)}</span>
          <span className="kpi-card__meta">{t("progressKpiUnique", { n: analytics.uniqueItems })}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__label">{t("progressKpiMastered")}</span>
          <span className="kpi-card__value">{n(strong.length)}</span>
          <span className="kpi-card__meta">{t("progressKpiOfTopics", { total: masteries.length })}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__label">{t("progressKpiGrade")}</span>
          <span className="kpi-card__value">{analytics.estimatedGrade ?? "—"}</span>
          {analytics.estimatedGrade === null ? (
            <span className="kpi-card__meta">
              {t("progressKpiGradeWait", { n: Math.max(1, 10 - analytics.totalAttempts) })}
            </span>
          ) : null}
        </div>
      </section>

      <WeeklyGoalCard summary={weeklyGoal} />

      {recommendations.length > 0 ? (
        <section className="section" aria-labelledby="coach-title">
          <h2 id="coach-title" className="section__title">
            <Compass size={18} aria-hidden style={{ verticalAlign: "-3px", marginRight: "6px" }} />
            {t("progressCoachTitle")}
          </h2>
          <div className="coach-list">
            {recommendations.map((rec, i) => {
              const copy = coachCopy(rec);
              return (
                <div key={`${rec.kind}-${rec.nodeId ?? i}`} className="coach-card">
                  <div className="coach-card__main">
                    <span className="coach-card__title">{copy.title}</span>
                    <span className="coach-card__sub">{copy.sub}</span>
                  </div>
                  <Link to={copy.to} className="button button--primary coach-card__cta">
                    {copy.cta} <ArrowRight size={16} aria-hidden />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <div className="analytics-grid">
        <section className="analytics-card" aria-labelledby="diff-title">
          <div className="analytics-card__head">
            <div>
              <h2 id="diff-title" className="analytics-card__title">
                {t("progressDiffTitle")}
              </h2>
              <p className="analytics-card__sub">{t("progressDiffSub")}</p>
            </div>
          </div>
          <div className="diff-bars">
            {difficultyBands.map(({ band, label }) => {
              const stat = analytics.byDifficulty[band];
              const pct = stat.accuracy !== null ? Math.round(stat.accuracy * 100) : 0;
              return (
                <div key={band} className="diff-bar">
                  <div className="diff-bar__head">
                    <Link to={`/tests/create?difficulty=${band}`} className="diff-bar__name">
                      {label}
                    </Link>
                    <span className="diff-bar__stat">
                      {stat.attempts > 0
                        ? `${n(pct)}% · ${t("progressDiffAttempts", {
                            correct: stat.correct,
                            attempts: stat.attempts,
                          })}`
                        : t("progressDiffEmpty")}
                    </span>
                  </div>
                  <div className="diff-bar__track" aria-hidden>
                    <span
                      className={`diff-bar__fill diff-bar__fill--${band}`}
                      style={{ width: `${stat.attempts > 0 ? pct : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="analytics-card" aria-labelledby="trend-title">
          <div className="analytics-card__head">
            <div>
              <h2 id="trend-title" className="analytics-card__title">
                {t("progressTrendTitle")}
              </h2>
              <p className="analytics-card__sub">{t("progressTrendSub")}</p>
            </div>
          </div>
          <svg
            className="trend-chart"
            viewBox="0 0 280 88"
            role="img"
            aria-label={t("progressTrendAria", { total: analytics.totalAttempts })}
          >
            {analytics.dailyTrend.map((day, idx) => {
              const barW = 14;
              const gap = 6;
              const x = idx * (barW + gap) + 3;
              const maxH = 62;
              const h =
                day.attempts > 0 ? Math.max(6, Math.round((day.attempts / maxDayAttempts) * maxH)) : 4;
              const y = 68 - h;
              const tone =
                day.attempts === 0
                  ? "is-empty"
                  : (day.accuracy ?? 0) >= 0.8
                    ? "is-strong"
                    : (day.accuracy ?? 0) >= 0.6
                      ? "is-building"
                      : "is-weak";
              return (
                <g key={day.date}>
                  <rect x={x} y={y} width={barW} height={h} rx={3} className={`trend-chart__bar ${tone}`}>
                    <title>
                      {day.date}: {day.attempts} questions
                      {day.accuracy !== null ? ` (${Math.round(day.accuracy * 100)}%)` : ""}
                    </title>
                  </rect>
                  {idx === 0 || idx === 6 || idx === 13 ? (
                    <text x={x + barW / 2} y={83} textAnchor="middle" className="trend-chart__label">
                      {day.date.slice(5)}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </section>
      </div>

      {due.length > 0 ? (
        <section className="revision-card">
          <div className="revision-card__head">
            <span className="revision-card__icon" aria-hidden>
              <RefreshCw size={20} />
            </span>
            <div>
              <h2 className="revision-card__title">{t("revisionTitle")}</h2>
              <p className="revision-card__sub">
                {t(due.length === 1 ? "revisionDueCount1" : "revisionDueCount", { n: due.length })}
              </p>
            </div>
          </div>
          <Link to="/practice/revision" className="button button--primary button--block">
            {t("revisionStart")} <ArrowRight size={18} aria-hidden />
          </Link>
        </section>
      ) : null}

      {analytics.unfixedMistakes.length > 0 ? (
        <section className="section" aria-labelledby="mistake-notebook-title">
          <div className="section__head">
            <div>
              <h2 id="mistake-notebook-title" className="section__title">
                {t("progressMistakesTitle")}
              </h2>
              <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
                {t("progressMistakesSub")}
              </p>
            </div>
            <Link to="/practice/mistakes" className="button button--ghost">
              {t("practiceMistakes")} <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="progress-list">
            {analytics.unfixedMistakes.slice(0, 5).map((m) => {
              const ref = m.nodeId ? refs.get(m.nodeId) : undefined;
              const prev = mistakePreviews.get(m.itemId);
              const picked = prev ? pick(prev, locale) : null;
              return (
                <li key={m.itemId} className="progress-row">
                  <div className="progress-row__main">
                    <span className="progress-row__title mistakes__preview" lang={picked?.shown}>
                      {picked?.content ? (
                        <InlinesView inlines={picked.content} />
                      ) : ref ? (
                        titleOf(ref.topic, locale)
                      ) : (
                        t("practiceTitle")
                      )}
                    </span>
                    {ref ? (
                      <span className="progress-row__meta">
                        {titleOf(ref.subject, locale)} · {titleOf(ref.topic, locale)}
                      </span>
                    ) : null}
                  </div>
                  <span className="mastery-pill mastery-pill--weak">
                    {t("progressMistakesMissed", { n: m.wrongCount })}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {focus.length > 0 ? (
        <section className="section">
          <h2 className="section__title">{t("weakTopics")}</h2>
          <ul className="progress-list">
            {focus.map((m) => {
              const ref = refs.get(m.nodeId);
              const pct = Math.round(m.score * 100);
              return (
                <li key={m.nodeId} className="progress-row">
                  <div className="progress-row__main">
                    <span className="progress-row__title">
                      {ref ? titleOf(ref.topic, locale) : t("topic1", { n: 1 })}
                    </span>
                    {ref ? (
                      <span className="progress-row__meta">
                        {titleOf(ref.subject, locale)} · {titleOf(ref.parent, locale)}
                      </span>
                    ) : null}
                  </div>
                  <span className={`mastery-pill mastery-pill--${m.status}`}>{n(pct)}%</span>
                  <Link to={`/practice/${m.nodeId}`} className="button button--ghost progress-row__cta">
                    {t("practiceTopic")}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {mine.some((s) => topicsInOrder([s]).some(({ topic }) => hasLearning(topic))) ? (
        <section className="section">
          <h2 className="section__title">{t("bySubject")}</h2>
          <div className="stack">
            {mine.map((subject) => {
              const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic));
              if (topics.length === 0) return null;
              let strongCount = 0;
              let buildingCount = 0;
              let weakCount = 0;
              for (const { topic } of topics) {
                const status = masteryByNode.get(topic.id)?.status;
                if (status === "strong") strongCount++;
                else if (status === "building") buildingCount++;
                else if (status === "weak") weakCount++;
              }
              const total = topics.length;
              return (
                <div key={subject.id} className="progress-card">
                  <div className="progress-card__head">
                    <Link to={`/subjects/${subject.id}`} className="progress-card__title">
                      {titleOf(subject, locale)}
                    </Link>
                    <span className="progress-card__count">
                      {t("topicsDone", { done: strongCount, total })}
                    </span>
                  </div>
                  <div
                    className="mastery-bar"
                    role="img"
                    aria-label={t("topicMasterySummary", {
                      strong: strongCount,
                      building: buildingCount,
                      weak: weakCount,
                    })}
                  >
                    {strongCount > 0 ? (
                      <span
                        className="mastery-bar__seg is-strong"
                        style={{ width: `${(strongCount / total) * 100}%` }}
                      />
                    ) : null}
                    {buildingCount > 0 ? (
                      <span
                        className="mastery-bar__seg is-building"
                        style={{ width: `${(buildingCount / total) * 100}%` }}
                      />
                    ) : null}
                    {weakCount > 0 ? (
                      <span
                        className="mastery-bar__seg is-weak"
                        style={{ width: `${(weakCount / total) * 100}%` }}
                      />
                    ) : null}
                  </div>
                  <div className="progress-card__foot">
                    <p className="progress-card__meta">
                      {t("topicMasterySummary", {
                        strong: strongCount,
                        building: buildingCount,
                        weak: weakCount,
                      })}
                    </p>
                    <Link to={`/tests/create?subject=${subject.id}`} className="auth__link">
                      {t("progressSubjectTest")}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {strong.length > 0 ? (
        <section className="section">
          <h2 className="section__title">{t("strongTopics")}</h2>
          <ul className="progress-list">
            {strong.map((m) => {
              const ref = refs.get(m.nodeId);
              const pct = Math.round(m.score * 100);
              const days = daysUntilReview(m.nextReviewAt);
              return (
                <li key={m.nodeId} className="progress-row">
                  <div className="progress-row__main">
                    <span className="progress-row__title">
                      {ref ? titleOf(ref.topic, locale) : t("topic1", { n: 1 })}
                    </span>
                    <span className="progress-row__meta">
                      {days === 0
                        ? t("dueNow")
                        : t(days === 1 ? "reviewInDay1" : "reviewInDays", { n: days })}
                    </span>
                  </div>
                  <span className="mastery-pill mastery-pill--strong">
                    <CheckCircle2 size={14} aria-hidden /> {n(pct)}%
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {sessions.some((s) => s.responses.length > 0) ? (
        <section className="section">
          <h2 className="section__title">{t("recentSessions")}</h2>
          <ul className="progress-list">
            {sessions
              .filter((s) => s.responses.length > 0)
              .slice(0, 8)
              .map((s) => {
                const { auto, self } = sessionScore(s.responses);
                const score = auto.score + self.score;
                const max = auto.max + self.max;
                return (
                  <li key={s.id} className="progress-row">
                    <div className="progress-row__main">
                      <span className="progress-row__title">
                        {titleOf({ titleNe: s.title.ne, titleEn: s.title.en }, locale) || t("practiceTitle")}
                      </span>
                      <span className="progress-row__meta">
                        {formatBsDate(new Date(s.startedAt), locale)}
                      </span>
                    </div>
                    <span className="marks-pill">
                      {n(score)}/{n(max)}
                    </span>
                  </li>
                );
              })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
