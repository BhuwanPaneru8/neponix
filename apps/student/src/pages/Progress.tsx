import "../lib/strings/load-pages.js";
import { formatBsDate } from "@elearning/contracts/calendar";
import {
  computeTopicMastery,
  daysUntilReview,
  dueTopics,
  type TopicMastery,
} from "@elearning/contracts/mastery";
import { subjectPath } from "@elearning/contracts/paths";
import { ArrowRight, BarChart3, CheckCircle2, RefreshCw } from "lucide-react";
import { Link } from "react-router";
import { PerformancePanel } from "../components/PerformancePanel.js";
import { EmptyState, ErrorState, Skeleton } from "../components/ui.js";
import { WeeklyGoalCard } from "../components/WeeklyGoalCard.js";
import { computeStudyActivity, computeWeeklyGoal } from "../lib/activity.js";
import { useOutline } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { currentLedger } from "../lib/ledger.js";
import { hasLearning, type TopicRef, topicsInOrder } from "../lib/outline.js";
import { computePerformance } from "../lib/performance.js";
import { allResponses, sessionScore, usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { useDocumentTitle } from "../lib/title.js";

/** Honest mastery and spaced-revision breakdown across practiced topics and subjects (G-02, P-06). */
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

  const masteries = computeTopicMastery(allResponses(sessions));
  const perf = computePerformance(currentLedger(sessions).items, sessions, outline.data?.subjects ?? []);
  const due = dueTopics(masteries);
  const weeklyGoal = computeWeeklyGoal(sessions, prefs.doneTopicLog, prefs.weeklyGoal);
  const studyActivity = computeStudyActivity(sessions);

  if (masteries.length === 0 && perf.answered === 0) {
    return (
      <div className="page">
        <h1 className="page-title">{t("progressTitle")}</h1>
        <p className="muted page-sub">{t("progressIntro")}</p>
        <WeeklyGoalCard summary={weeklyGoal} activity={studyActivity} />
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

  const focus = masteries.filter((m) => m.status !== "strong");
  const strong = masteries.filter((m) => m.status === "strong");

  return (
    <div className="page page--wide">
      <h1 className="page-title">{t("progressTitle")}</h1>
      <p className="muted page-sub">{t("perfLead")}</p>

      <PerformancePanel perf={perf} sessions={sessions} />

      <WeeklyGoalCard summary={weeklyGoal} activity={studyActivity} />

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
                <Link key={subject.id} to={subjectPath(subject)} className="progress-card">
                  <div className="progress-card__head">
                    <span className="progress-card__title">{titleOf(subject, locale)}</span>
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
                  <p className="progress-card__meta">
                    {t("topicMasterySummary", {
                      strong: strongCount,
                      building: buildingCount,
                      weak: weakCount,
                    })}
                  </p>
                </Link>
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
