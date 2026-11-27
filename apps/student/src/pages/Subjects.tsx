import type { OutlineNode } from "@elearning/contracts";
import { CheckCircle2, ChevronRight, Circle, PencilLine } from "lucide-react";
import { Link, useParams } from "react-router";
import { AppBar } from "../components/Shell.js";
import { ErrorState, NotFound, Progress, Skeleton } from "../components/ui.js";
import { useOutline } from "../lib/data.js";
import { otherTitleOf, titleOf, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { usePrefs } from "../lib/prefs.js";
import { subjectStyle } from "../lib/subjects.js";
import { SubjectCard } from "./Home.js";

/** Subjects (screen 3). */
export function Subjects() {
  const { t } = useT();
  const prefs = usePrefs();
  const { outline, catalog, isLoading, retry } = useOutline();
  const done = new Set(prefs.doneTopics);
  return (
    <div className="page">
      <h1 className="page-title">{t("subjectsTitle")}</h1>
      <p className="muted page-sub">{t("subjectsIntro")}</p>
      {catalog.error || outline.error ? (
        <ErrorState onRetry={() => void retry()} />
      ) : isLoading ? (
        <Skeleton lines={4} />
      ) : (
        <div className="stack">
          {outline.data?.subjects.map((s) => (
            <SubjectCard key={s.id} subject={s} done={done} />
          ))}
        </div>
      )}
    </div>
  );
}

/** One subject's syllabus (screen 4): chapters with their topics and status. */
export function SubjectPage() {
  const { id = "" } = useParams();
  const prefs = usePrefs();
  const { outline, catalog, isLoading, retry } = useOutline();
  if (catalog.error || outline.error) return <ErrorState onRetry={() => void retry()} />;
  if (isLoading)
    return (
      <div className="page">
        <Skeleton lines={6} />
      </div>
    );
  const subject = outline.data?.subjects.find((s) => s.id === id);
  if (!subject) return <NotFound />;
  const done = new Set(prefs.doneTopics);
  const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic));

  return (
    <div className="page">
      <AppBar back="/subjects" />
      <SubjectHeader
        subject={subject}
        done={topics.filter(({ topic }) => done.has(topic.id)).length}
        total={topics.length}
      />
      <ol className="chapters">
        {subject.children.map((chapter, i) => (
          <Chapter key={chapter.id} chapter={chapter} index={i + 1} done={done} />
        ))}
      </ol>
    </div>
  );
}

function Chapter({ chapter, index, done }: { chapter: OutlineNode; index: number; done: Set<string> }) {
  const { t, locale, n } = useT();
  const topics = chapter.children.length > 0 ? topicsInOrder([chapter]).map((x) => x.topic) : [chapter];
  const ready = hasLearning(chapter);
  return (
    <li className={`chapter${ready ? "" : " chapter--soon"}`}>
      <div className="chapter__head">
        <span className="chapter__n">{n(index)}</span>
        <span className="chapter__titles">
          <span className="chapter__title">{titleOf(chapter, locale)}</span>
          <span className="chapter__sub">
            {ready ? t(topics.length === 1 ? "topic1" : "topics", { n: topics.length }) : t("comingSoon")}
            {chapter.counts.practice > 0
              ? ` · ${t(chapter.counts.practice === 1 ? "practiceCount1" : "practiceCount", { n: chapter.counts.practice })}`
              : ""}
          </span>
        </span>
      </div>
      {ready ? (
        <ul className="topics">
          {topics.map((topic) => {
            const isDone = done.has(topic.id);
            const available = hasLearning(topic);
            return (
              <li key={topic.id}>
                {available ? (
                  <Link to={`/learn/${topic.id}`} className="topic-row">
                    {isDone ? (
                      <CheckCircle2 size={20} aria-label={t("done")} className="topic-row__done" />
                    ) : (
                      <Circle size={20} aria-hidden className="topic-row__todo" />
                    )}
                    <span className="topic-row__title">{titleOf(topic, locale)}</span>
                    <ChevronRight size={18} aria-hidden className="topic-row__chevron" />
                  </Link>
                ) : (
                  <span className="topic-row topic-row--soon">
                    <Circle size={20} aria-hidden className="topic-row__todo" />
                    <span className="topic-row__title">{titleOf(topic, locale)}</span>
                    <span className="tag">{t("comingSoon")}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
      {chapter.counts.practice > 0 ? (
        <Link to={`/practice/${chapter.id}`} className="chapter__practice">
          <PencilLine size={18} aria-hidden />
          <span>{t("practiceChapter")}</span>
          <span className="chapter__practice-count">{n(Math.min(chapter.counts.practice, 20))}</span>
        </Link>
      ) : null}
    </li>
  );
}

function SubjectHeader({ subject, done, total }: { subject: OutlineNode; done: number; total: number }) {
  const { t, locale } = useT();
  const { icon: Icon, tone } = subjectStyle(subject.code);
  const label = t("topicsDone", { done, total });
  return (
    <header className={`subject-head tone--${tone}`}>
      <span className="subject-head__icon" aria-hidden>
        <Icon size={30} strokeWidth={1.75} />
      </span>
      <h1 className="subject-head__title">{titleOf(subject, locale)}</h1>
      <p className="subject-head__sub" lang={locale === "ne" ? "en" : "ne"}>
        {otherTitleOf(subject, locale)}
      </p>
      {total > 0 ? (
        <div className="subject-head__progress">
          <Progress value={done} max={total} label={label} />
          <span>{label}</span>
        </div>
      ) : null}
    </header>
  );
}
