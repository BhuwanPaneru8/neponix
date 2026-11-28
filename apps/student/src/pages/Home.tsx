import type { OutlineNode } from "@elearning/contracts";
import { computeTopicMastery, dueTopics } from "@elearning/contracts/mastery";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  PlayCircle,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router";
import { Logo } from "../components/Logo.js";
import { EmptyState, ErrorState, Progress } from "../components/ui.js";
import { computeStudyActivity } from "../lib/activity.js";
import { useOutline } from "../lib/data.js";
import { otherTitleOf, titleOf, useT } from "../lib/i18n.js";
import { hasLearning, type TopicRef, topicsInOrder } from "../lib/outline.js";
import { allResponses, mistakesOf, usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { subjectStyle } from "../lib/subjects.js";

function greetingKey() {
  const hour = new Date().getHours();
  return hour < 12 ? "greetingMorning" : hour < 17 ? "greetingDay" : "greetingEvening";
}

/** Home (screen 2): what to do next, the path ahead, then the learner's subjects with progress. */
export function Home() {
  const { t, locale } = useT();
  const prefs = usePrefs();
  const { outline, catalog } = useOutline();
  const { sessions } = usePractice();
  const mistakeCount = mistakesOf(sessions).length;
  const masteries = computeTopicMastery(allResponses(sessions));
  const dueCount = dueTopics(masteries).length;
  const activity = computeStudyActivity(sessions);
  const weekdayLabels = t("weekdaysShort").split(",");

  if (catalog.error || outline.error)
    return (
      <div className="page">
        <ErrorState onRetry={() => void (catalog.error ? catalog.refetch() : outline.refetch())} />
      </div>
    );
  if (catalog.data && catalog.data.programs.length === 0)
    return (
      <div className="page">
        <EmptyState icon={BookOpen} title={t("appName")}>
          {t("nothingYet")}
        </EmptyState>
      </div>
    );

  const all = outline.data?.subjects ?? [];
  const mine = prefs.subjects.length > 0 ? all.filter((s) => prefs.subjects.includes(s.id)) : all;
  const ready = topicsInOrder(mine).filter(({ topic }) => hasLearning(topic));
  const done = new Set(prefs.doneTopics);
  const lastIndex = prefs.lastTopic ? ready.findIndex(({ topic }) => topic.id === prefs.lastTopic?.id) : -1;
  const continuing =
    lastIndex >= 0 && !done.has(ready[lastIndex]?.topic.id ?? "") ? ready[lastIndex] : undefined;
  const firstOpen = ready.find(({ topic }) => !done.has(topic.id));
  const current = continuing ?? firstOpen;
  const currentIndex = current ? ready.indexOf(current) : -1;
  const upNext = ready
    .slice(currentIndex + 1)
    .filter(({ topic }) => !done.has(topic.id))
    .slice(0, 3);
  const allDone = ready.length > 0 && !firstOpen;

  return (
    <div className="page home">
      <header className="home__top">
        <span className="brand-lockup">
          <Logo size={32} />
          <span className="brand-lockup__name">{t("appName")}</span>
        </span>
        {masteries.length > 0 ? (
          <Link to="/progress" className="section__link">
            {t("seeProgress")}
          </Link>
        ) : null}
      </header>
      <div className="home-hero">
        <p className="home-hero__greeting">{t(greetingKey())}</p>
        <h1 className="home-hero__title">{t("homeIntro")}</h1>
      </div>

      {activity.streakDays > 0 || activity.todayQuestions > 0 ? (
        <Link to="/progress" className="activity-strip">
          <div className="activity-strip__meta">
            <span className="activity-strip__streak">
              <Flame size={16} aria-hidden />
              {t(activity.streakDays === 1 ? "streakDay1" : "streakDays", { n: activity.streakDays })}
            </span>
            <span className="activity-strip__today">
              {t(activity.todayQuestions === 1 ? "todayQuestion1" : "todayQuestions", {
                n: activity.todayQuestions,
              })}
            </span>
          </div>
          <div className="activity-strip__days" aria-hidden>
            {activity.weekDays.map((day) => (
              <span
                key={day.dayKey}
                className={`activity-day${day.count > 0 ? " activity-day--done" : ""}${day.isToday ? " activity-day--today" : ""}`}
              >
                <span className="activity-day__dot" />
                <span className="activity-day__label">{weekdayLabels[day.weekday] ?? ""}</span>
              </span>
            ))}
          </div>
        </Link>
      ) : null}

      {outline.isPending || catalog.isPending ? (
        <HomeSkeleton />
      ) : (
        <>
          {current ? (
            <Link to={`/learn/${current.topic.id}`} className="next-card">
              <span className="next-card__eyebrow">
                {continuing ? t("continueLearning") : t("startHere")}
              </span>
              <span className="next-card__title">{titleOf(current.topic, locale)}</span>
              <span className="next-card__meta">
                {titleOf(current.subject, locale)} · {titleOf(current.parent, locale)}
              </span>
              <span className="next-card__cta">
                <PlayCircle size={20} aria-hidden />
                {t("openLesson")}
                <ArrowRight size={18} aria-hidden />
              </span>
            </Link>
          ) : null}
          {allDone ? (
            <div className="notice notice--success">
              <CheckCircle2 size={20} aria-hidden />
              <p>{t("allTopicsDone")}</p>
            </div>
          ) : null}
          {dueCount > 0 ? (
            <Link to="/practice/revision" className="home-mistakes home-revision">
              <span className="home-mistakes__icon" aria-hidden>
                <RefreshCw size={18} />
              </span>
              <span className="home-mistakes__text">
                <strong>{t("revisionTitle")}</strong>
                <span>{t(dueCount === 1 ? "revisionDueCount1" : "revisionDueCount", { n: dueCount })}</span>
              </span>
              <ChevronRight size={18} aria-hidden className="home-mistakes__chevron" />
            </Link>
          ) : null}
          {mistakeCount > 0 ? (
            <Link to="/practice/mistakes" className="home-mistakes">
              <span className="home-mistakes__icon" aria-hidden>
                <RotateCcw size={18} />
              </span>
              <span className="home-mistakes__text">
                <strong>{t("mistakesTitle")}</strong>
                <span>{t(mistakeCount === 1 ? "mistakesCount1" : "mistakesCount", { n: mistakeCount })}</span>
              </span>
              <ChevronRight size={18} aria-hidden className="home-mistakes__chevron" />
            </Link>
          ) : null}

          {upNext.length > 0 ? (
            <section className="section">
              <h2 className="section__title">{t("upNext")}</h2>
              <ol className="path">
                {upNext.map((ref, i) => (
                  <PathStep key={ref.topic.id} refItem={ref} n={i + 1} />
                ))}
              </ol>
            </section>
          ) : null}

          <section className="section">
            <div className="section__head">
              <h2 className="section__title">{t("yourSubjects")}</h2>
              <Link to="/subjects" className="section__link">
                {t("allSubjects")}
              </Link>
            </div>
            <div className="stack">
              {mine.map((s) => (
                <SubjectCard key={s.id} subject={s} done={done} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function PathStep({ refItem, n: step }: { refItem: TopicRef; n: number }) {
  const { locale, n } = useT();
  return (
    <li>
      <Link to={`/learn/${refItem.topic.id}`} className="path__step">
        <span className="path__n">{n(step)}</span>
        <span className="path__text">
          <span className="path__title">{titleOf(refItem.topic, locale)}</span>
          <span className="path__meta">{titleOf(refItem.parent, locale)}</span>
        </span>
        <ChevronRight size={18} aria-hidden className="path__chevron" />
      </Link>
    </li>
  );
}

function HomeSkeleton() {
  return (
    <div aria-busy="true">
      <div className="skeleton skeleton--hero" />
      <div className="skeleton skeleton--line" style={{ width: "40%", marginTop: "var(--space-8)" }} />
      <div className="skeleton skeleton--row" />
      <div className="skeleton skeleton--row" />
    </div>
  );
}

export function SubjectCard({ subject, done }: { subject: OutlineNode; done: Set<string> }) {
  const { t, locale } = useT();
  const { icon: Icon, tone } = subjectStyle(subject.code);
  const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic));
  const finished = topics.filter(({ topic }) => done.has(topic.id)).length;
  const label = t("topicsDone", { done: finished, total: topics.length });
  return (
    <Link to={`/subjects/${subject.id}`} className={`subject-card tone--${tone}`}>
      <span className="subject-card__icon" aria-hidden>
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <span className="subject-card__body">
        <span className="subject-card__title">{titleOf(subject, locale)}</span>
        <span className="subject-card__sub" lang={locale === "ne" ? "en" : "ne"}>
          {otherTitleOf(subject, locale)}
        </span>
        {topics.length > 0 ? (
          <span className="subject-card__progress">
            <Progress value={finished} max={topics.length} label={label} />
            <span className="subject-card__meta">{label}</span>
          </span>
        ) : (
          <span className="subject-card__soon">{t("comingSoon")}</span>
        )}
      </span>
      <ChevronRight size={20} aria-hidden className="subject-card__chevron" />
    </Link>
  );
}
