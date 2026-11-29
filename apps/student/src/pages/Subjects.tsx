import type { OutlineNode } from "@elearning/contracts";
import { computeTopicMastery, type MasteryStatus, type TopicMastery } from "@elearning/contracts/mastery";
import {
  ArrowRight,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Download,
  PencilLine,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { DocumentCard } from "../components/DocumentCard.js";
import { Breadcrumbs, ErrorState, NotFound, Progress, Skeleton } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useCurriculum, useNodePage, useOfflinePacks, useOutlineOf } from "../lib/data.js";
import { otherTitleOf, type StringKey, titleOf, useT } from "../lib/i18n.js";
import type { DownloadedPackMeta } from "../lib/offline-packs.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { allResponses, usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { subjectStyle } from "../lib/subjects.js";
import { useDocumentTitle, usePageMeta } from "../lib/title.js";
import { SubjectCard } from "./Home.js";

const MASTERY_LABEL: Record<MasteryStatus, StringKey> = {
  weak: "masteryWeak",
  building: "masteryBuilding",
  strong: "masteryStrong",
};

/**
 * Subjects (screen 3), by class. `?class=<program code>` picks the class shown, so every class has
 * a shareable address; browsing another class never changes the learner's own choice (D-067).
 */
export function Subjects() {
  const { t, locale } = useT();
  const prefs = usePrefs();
  const [params] = useSearchParams();
  const { catalog, program: own } = useCurriculum();
  const programs = catalog.data?.programs ?? [];
  const program = programs.find((p) => p.code === params.get("class")) ?? own;
  const outline = useOutlineOf(program?.curriculumId ?? null);
  const done = new Set(prefs.doneTopics);
  useDocumentTitle(
    program
      ? `${t("subjectsTitle")} · ${locale === "ne" ? program.nameNe : program.nameEn}`
      : t("subjectsTitle"),
  );
  return (
    <div className="page page--wide">
      <h1 className="page-title">{t("subjectsTitle")}</h1>
      <p className="muted page-sub">{t("subjectsIntro")}</p>
      {programs.length > 1 ? (
        <nav className="class-tabs" aria-label={t("classPicker")}>
          {programs.map((p) => (
            <Link
              key={p.id}
              to={`/subjects?class=${encodeURIComponent(p.code)}`}
              className="class-tabs__tab"
              aria-current={p.id === program?.id ? "page" : undefined}
              replace
            >
              {locale === "ne" ? p.nameNe : p.nameEn}
            </Link>
          ))}
        </nav>
      ) : null}
      {program ? (
        <p className="subjects-hub-link">
          <Link to={`/classes/${encodeURIComponent(program.code)}`} className="link-arrow">
            {t("hubOpenClass", { class: locale === "ne" ? program.nameNe : program.nameEn })}{" "}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </p>
      ) : null}
      {catalog.error || outline.error ? (
        <ErrorState onRetry={() => void (catalog.error ? catalog.refetch() : outline.refetch())} />
      ) : catalog.isPending || outline.isPending ? (
        <Skeleton lines={4} />
      ) : (
        <div className="subject-grid">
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
  const { sessions } = usePractice();
  const { t, locale } = useT();
  // The subject's own class comes from the subject itself, so any link to it works (D-067).
  const nodePage = useNodePage(id);
  const curriculumId = nodePage.data?.node.curriculumId ?? null;
  const outline = useOutlineOf(curriculumId);
  const { catalog } = useCurriculum();
  const program = catalog.data?.programs.find((p) => p.curriculumId === curriculumId);
  const { byChapterId, downloadPack } = useOfflinePacks();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const subject = outline.data?.subjects.find((s) => s.id === id);
  usePageMeta({
    title: subject ? titleOf(subject, locale) : null,
    description:
      subject && program
        ? t("metaSubject", {
            subject: titleOf(subject, locale),
            class: locale === "ne" ? program.nameNe : program.nameEn,
          })
        : null,
  });
  if (nodePage.error instanceof HttpError && nodePage.error.status === 404) return <NotFound />;
  if (nodePage.error || outline.error)
    return (
      <div className="page">
        <ErrorState onRetry={() => void (nodePage.error ? nodePage.refetch() : outline.refetch())} />
      </div>
    );
  if (nodePage.isPending || outline.isPending)
    return (
      <div className="page">
        <Skeleton lines={6} />
      </div>
    );
  if (!subject) return <NotFound />;
  const done = new Set(prefs.doneTopics);
  // Files for the whole subject, such as the syllabus and model papers (D-076).
  const subjectFiles = (nodePage.data?.items ?? []).filter((item) => item.role === "resource");
  const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic));
  const masteryByNode = new Map<string, TopicMastery>(
    computeTopicMastery(allResponses(sessions)).map((m) => [m.nodeId, m]),
  );

  const handleDownload = async (chapterId: string) => {
    setFailedId(null);
    setDownloadingId(chapterId);
    try {
      await downloadPack(chapterId);
    } catch {
      setFailedId(chapterId);
    } finally {
      setDownloadingId((curr) => (curr === chapterId ? null : curr));
    }
  };

  return (
    <div className="page page--wide">
      <Breadcrumbs
        items={[
          { label: t("navSubjects"), to: "/subjects" },
          ...(program
            ? [
                {
                  label: locale === "ne" ? program.nameNe : program.nameEn,
                  to: `/classes/${encodeURIComponent(program.code)}`,
                },
              ]
            : []),
          { label: titleOf(subject, locale) },
        ]}
      />
      <div className="subject-layout">
        <div className="subject-layout__side">
          <SubjectHeader
            subject={subject}
            done={topics.filter(({ topic }) => done.has(topic.id)).length}
            total={topics.length}
          />
          {subjectFiles.length > 0 ? (
            <section className="subject-files" aria-labelledby="subject-files-title">
              <h2 id="subject-files-title" className="subject-files__title">
                {t("subjectFilesTitle")}
              </h2>
              <div className="doc-list doc-list--compact">
                {subjectFiles.map((item) => (
                  <DocumentCard key={item.versionId} item={item} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
        <ol className="chapters">
          {subject.children.map((chapter, i) => (
            <Chapter
              key={chapter.id}
              chapter={chapter}
              index={i + 1}
              done={done}
              masteryByNode={masteryByNode}
              downloaded={byChapterId.get(chapter.id)}
              downloading={downloadingId === chapter.id}
              downloadFailed={failedId === chapter.id}
              onDownload={() => void handleDownload(chapter.id)}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

function Chapter({
  chapter,
  index,
  done,
  masteryByNode,
  downloaded,
  downloading,
  downloadFailed,
  onDownload,
}: {
  chapter: OutlineNode;
  index: number;
  done: Set<string>;
  masteryByNode: Map<string, TopicMastery>;
  downloaded: DownloadedPackMeta | undefined;
  downloading: boolean;
  downloadFailed: boolean;
  onDownload: () => void;
}) {
  const { t, locale, n } = useT();
  const topics = chapter.children.length > 0 ? topicsInOrder([chapter]).map((x) => x.topic) : [chapter];
  const ready = hasLearning(chapter);
  return (
    <li className={`chapter${ready ? "" : " chapter--soon"}`}>
      <div className="chapter__head">
        <span className="chapter__n">{n(index)}</span>
        <span className="chapter__titles">
          {ready ? (
            <Link to={`/chapters/${chapter.id}`} className="chapter__title chapter__title--link">
              {titleOf(chapter, locale)}
            </Link>
          ) : (
            <span className="chapter__title">{titleOf(chapter, locale)}</span>
          )}
          <span className="chapter__sub">
            {ready ? t(topics.length === 1 ? "topic1" : "topics", { n: topics.length }) : t("comingSoon")}
            {chapter.counts.practice > 0
              ? ` · ${t(chapter.counts.practice === 1 ? "practiceCount1" : "practiceCount", { n: chapter.counts.practice })}`
              : ""}
          </span>
        </span>
        {ready ? (
          <div className="chapter__offline">
            {downloaded ? (
              <span className="offline-pill">
                <Check size={14} aria-hidden />
                {t("offlineSavedSize", { kb: downloaded.sizeKb })}
              </span>
            ) : (
              <button type="button" className="offline-btn" disabled={downloading} onClick={onDownload}>
                <Download size={14} aria-hidden />
                {downloading ? t("offlineDownloading") : t("offlineDownload")}
              </button>
            )}
            {downloadFailed ? <span className="offline-err">{t("offlineDownloadFailed")}</span> : null}
          </div>
        ) : null}
      </div>
      {ready ? (
        <ul className="topics">
          {topics.map((topic) => {
            const isDone = done.has(topic.id);
            const available = hasLearning(topic);
            const mastery = masteryByNode.get(topic.id);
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
                    {mastery ? (
                      <span className={`mastery-pill mastery-pill--${mastery.status}`}>
                        {t(MASTERY_LABEL[mastery.status])}
                      </span>
                    ) : null}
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
      {chapter.counts.notes + chapter.counts.examples + chapter.counts.resources > 0 ? (
        <Link to={`/chapters/${chapter.id}`} className="chapter__practice chapter__practice--resources">
          <BookOpenText size={18} aria-hidden />
          <span>{t("chapterOpen")}</span>
          <ChevronRight size={18} aria-hidden className="chapter__practice-go" />
        </Link>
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
