import type { OutlineNode, PublishedItem } from "@elearning/contracts";
import { computeTopicMastery, type MasteryStatus, type TopicMastery } from "@elearning/contracts/mastery";
import { chapterPath, subjectPath, topicPath } from "@elearning/contracts/paths";
import { useQuery } from "@tanstack/react-query";
import { Check, CheckCircle2, Circle, Download } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router";
import { FileList, isPaper, sortFiles } from "../components/FileRow.js";
import { Breadcrumbs, ErrorState, NotFound, Progress, Skeleton } from "../components/ui.js";
import { firstWithContent, ViewTabs } from "../components/ViewTabs.js";
import { useCanonicalAddress, usePageId } from "../lib/address.js";
import { api, HttpError } from "../lib/api.js";
import { useCurriculum, useNodeFiles, useNodePage, useOfflinePacks, useOutlineOf } from "../lib/data.js";
import { type StringKey, titleOf, useT } from "../lib/i18n.js";
import type { DownloadedPackMeta } from "../lib/offline-packs.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { allResponses, usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { classPath, programInfo, shortName, sortPrograms } from "../lib/programs.js";
import { useDocumentTitle, usePageMeta } from "../lib/title.js";
import { MockCard } from "./Exams.js";

type SubjectView = "notes" | "digital" | "papers" | "practice";

const MASTERY_LABEL: Record<MasteryStatus, StringKey> = {
  weak: "masteryWeak",
  building: "masteryBuilding",
  strong: "masteryStrong",
};
/** "1 chapter", "12 chapters"; a missing count (older cached data) reads as 0. */
const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;

/**
 * All classes (D-130). `/subjects?class=<code>` is an older address for a class page, so it
 * forwards there; plain `/subjects` lists every class.
 */
export function Subjects() {
  const { t } = useT();
  const [params] = useSearchParams();
  const { catalog } = useCurriculum();
  useDocumentTitle(t("navAllClasses"));
  const wanted = params.get("class");
  if (wanted) return <Navigate to={classPath(wanted)} replace />;
  const programs = sortPrograms(catalog.data?.programs ?? []);
  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("navAllClasses") }]} />
          <h1 className="page-head__title">{t("navAllClasses")}</h1>
          <p className="page-head__lead">{t("subjectsIntro")}</p>
        </div>
      </div>
      <div className="container page-body">
        {catalog.error ? (
          <ErrorState onRetry={() => void catalog.refetch()} />
        ) : catalog.isPending ? (
          <Skeleton lines={4} />
        ) : (
          <div className="card-grid card-grid--3">
            {programs.map((p) => {
              const info = programInfo(p);
              return (
                <Link
                  key={p.id}
                  to={classPath(p.code)}
                  className={`tile${info.main ? "" : " tile--outline"}`}
                >
                  {info.board ? <span className="tile__kicker">{info.board}</span> : null}
                  <span className="tile__title">{info.name}</span>
                  {info.blurb ? <span className="tile__text">{info.blurb}</span> : null}
                  <span className="tile__link">{t("homeOpenClass", { name: info.name })}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

/** One subject (D-130): its chapters, each with topics, notes and practice, then whole-subject files. */
export function SubjectPage() {
  const id = usePageId();
  const [params] = useSearchParams();
  const prefs = usePrefs();
  const { sessions } = usePractice();
  const { t } = useT();
  // The subject's own class comes from the subject itself, so any link to it works (D-067).
  const nodePage = useNodePage(id);
  const curriculumId = nodePage.data?.node.curriculumId ?? null;
  const outline = useOutlineOf(curriculumId);
  const { catalog } = useCurriculum();
  const program = catalog.data?.programs.find((p) => p.curriculumId === curriculumId);
  const info = program ? programInfo(program) : null;
  const { byChapterId, downloadPack } = useOfflinePacks();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const subject = outline.data?.subjects.find((s) => s.id === id);
  const name = subject ? shortName(titleOf(subject)) : null;
  useCanonicalAddress(nodePage.data ? subjectPath(nodePage.data.node) : null);
  usePageMeta({
    title: subject && info ? `${info.name} ${name} notes` : name,
    description: subject && info ? t("metaSubject", { subject: name ?? "", class: info.name }) : null,
  });
  if (nodePage.error instanceof HttpError && nodePage.error.status === 404) return <NotFound />;
  if (nodePage.error || outline.error)
    return (
      <div className="container">
        <ErrorState onRetry={() => void (nodePage.error ? nodePage.refetch() : outline.refetch())} />
      </div>
    );
  if (nodePage.isPending || outline.isPending)
    return (
      <div className="container page-head route-fallback">
        <Skeleton lines={6} />
      </div>
    );
  if (!subject || !name) return <NotFound />;
  const done = new Set(prefs.doneTopics);
  // Files for the whole subject, such as key points and model papers (D-076).
  const subjectFiles = sortFiles(
    (nodePage.data?.items ?? []).filter((item) => item.role === "resource").map((item) => ({ item })),
  );
  const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic));
  const finished = topics.filter(({ topic }) => done.has(topic.id)).length;
  const masteryByNode = new Map<string, TopicMastery>(
    computeTopicMastery(allResponses(sessions)).map((m) => [m.nodeId, m]),
  );
  const chapters = subject.children.filter((c) => c.kind === "chapter");
  // Four tabs in the order the founder set (D-161); each has its own address. An address without a
  // tab opens the first one with something in it. "?view=learn" is the old name of Digital notes.
  const wanted = params.get("view");
  const view: SubjectView =
    wanted === "notes" || wanted === "digital" || wanted === "papers" || wanted === "practice"
      ? wanted
      : wanted === "learn"
        ? "digital"
        : firstWithContent<SubjectView>(
            [
              ["notes", subject.counts.resources > 0],
              ["digital", topics.length > 0],
            ],
            "digital",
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
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs
            items={[
              { label: t("navHome"), to: "/" },
              ...(program && info ? [{ label: info.name, to: classPath(program.code) }] : []),
              { label: name },
            ]}
          />
          {info ? (
            <p className="page-head__eyebrow">{`${info.name}${info.board ? ` · ${info.board}` : ""}`}</p>
          ) : null}
          <h1 className="page-head__title">{name}</h1>
          {subject.titleNe && shortName(subject.titleNe) !== name ? (
            <p className="page-head__other" lang="ne">
              {shortName(subject.titleNe)}
            </p>
          ) : null}
          <p className="page-head__meta">
            <span>{plural(chapters.length, "chapter", "chapters")}</span>
            {topics.length > 0 ? <span>{plural(topics.length, "topic", "topics")}</span> : null}
            {subject.counts.resources > 0 ? (
              <span>{plural(subject.counts.resources, "PDF", "PDFs")}</span>
            ) : null}
            {subject.counts.practice > 0 ? (
              <span>{plural(subject.counts.practice, "practice question", "practice questions")}</span>
            ) : null}
          </p>
          {finished > 0 ? (
            <div className="page-head__progress">
              <Progress
                value={finished}
                max={topics.length}
                label={t("topicsDone", { done: finished, total: topics.length })}
              />
              <span>{t("topicsDone", { done: finished, total: topics.length })}</span>
            </div>
          ) : null}
        </div>
      </div>

      <div className="container page-body stack-lg">
        <ViewTabs
          label={t("subjectViews")}
          current={view}
          tabs={[
            {
              key: "notes",
              to: `${subjectPath(subject)}?view=notes`,
              name: t("viewPdf"),
              count: plural(subject.counts.resources, "PDF", "PDFs"),
            },
            {
              key: "digital",
              to: `${subjectPath(subject)}?view=digital`,
              name: t("viewDigital"),
              count: plural(topics.length, "topic", "topics"),
            },
            {
              key: "papers",
              to: `${subjectPath(subject)}?view=papers`,
              name: t("viewPapers"),
              count: t("viewPapersCount"),
            },
            {
              key: "practice",
              to: `${subjectPath(subject)}?view=practice`,
              name: t("viewTests"),
              count: plural(subject.counts.practice, "question", "questions"),
            },
          ]}
        />

        {view === "digital" ? (
          <section aria-labelledby="chapters-title">
            <h2 id="chapters-title" className="h2">
              {t("viewLearnTitle")}
            </h2>
            <p className="h2-lead">{t("viewLearnLead")}</p>
            <ol className="chapter-cards">
              {subject.children.map((chapter, i) => (
                <ChapterCard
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
          </section>
        ) : view === "notes" ? (
          <SubjectNotes subjectId={subject.id} chapters={subject.children} fallback={subjectFiles} />
        ) : view === "practice" ? (
          <SubjectPractice subject={subject} />
        ) : (
          <SubjectPapers subjectId={subject.id} />
        )}
      </div>
    </>
  );
}

/**
 * The subject's PDF notes and papers (D-130): every file, grouped by chapter in syllabus order,
 * with model papers and key-point sheets for the whole subject at the end.
 */
function SubjectNotes({
  subjectId,
  chapters,
  fallback,
}: {
  subjectId: string;
  chapters: OutlineNode[];
  fallback: { item: PublishedItem }[];
}) {
  const { t } = useT();
  const files = useNodeFiles(subjectId);
  if (files.error) return <ErrorState onRetry={() => void files.refetch()} />;
  if (!files.data) return <Skeleton lines={6} />;
  // Model papers have their own tab (D-133).
  const groups = files.data.groups
    .map((g) => ({ ...g, items: g.items.filter((item) => !isPaper(item)) }))
    .filter((g) => g.items.length > 0);
  if (groups.length === 0 && fallback.length === 0) return <p className="muted">{t("viewNotesEmpty")}</p>;
  const numberOf = (id: string) => chapters.findIndex((c) => c.id === id);
  return (
    <div className="stack-lg">
      {groups.map(({ node, items }) => {
        const n = numberOf(node.id);
        return (
          <section key={node.id} aria-labelledby={`notes-${node.id}`}>
            <h2 id={`notes-${node.id}`} className="h3 notes-group__title">
              {n >= 0 ? (
                <>
                  <span className="notes-group__num">{t("chapterN", { n: n + 1 })}</span>
                  <Link to={chapterPath(node)}>{titleOf(node)}</Link>
                </>
              ) : (
                t("subjectFilesTitle")
              )}
            </h2>
            <FileList files={sortFiles(items.map((item) => ({ item })))} />
          </section>
        );
      })}
    </div>
  );
}

/**
 * Practice for the whole subject, chapter by chapter, a test built from it (D-133), and the
 * subject's timed mock tests (D-161).
 */
function SubjectPractice({ subject }: { subject: OutlineNode }) {
  const { t } = useT();
  const chapters = subject.children.filter((c) => c.counts.practice > 0);
  const mocks = useQuery({
    queryKey: ["mocks", subject.id],
    queryFn: ({ signal }) => api.mocks(subject.id, signal),
    staleTime: 5 * 60_000,
    retry: false,
  });
  const tests = mocks.data ?? [];
  if (subject.counts.practice === 0 && tests.length === 0) {
    return mocks.isPending ? <Skeleton lines={4} /> : <p className="muted">{t("viewPracticeEmpty")}</p>;
  }
  return (
    <div className="stack-lg">
      {subject.counts.practice > 0 ? (
        <>
          <div className="ways">
            <Link to={`/practice/${subject.id}`} className="tile tile--outline ways__tile">
              <span className="tile__kicker">
                {plural(Math.min(subject.counts.practice, 20), "question", "questions")}
              </span>
              <span className="tile__title tile__title--sm">{t("practiceWholeSubject")}</span>
              <span className="tile__text">{t("practiceWholeSubjectText")}</span>
              <span className="tile__link">{t("practiceStart")}</span>
            </Link>
            <Link to={`/tests/create?subject=${subject.id}`} className="tile tile--outline ways__tile">
              <span className="tile__kicker">{t("testsCreateKicker")}</span>
              <span className="tile__title tile__title--sm">{t("testsCreateTitle")}</span>
              <span className="tile__text">{t("testsCreateFromSubject")}</span>
              <span className="tile__link">{t("testsCreateLink")}</span>
            </Link>
          </div>
          <section aria-labelledby="practice-chapters-title">
            <h2 id="practice-chapters-title" className="h3">
              {t("practiseByChapter")}
            </h2>
            <ol className="list">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <Link to={`/practice/${chapter.id}`} className="list-row">
                    <span className="list-row__num">{subject.children.indexOf(chapter) + 1}</span>
                    <span className="list-row__body">
                      <span className="list-row__title">{titleOf(chapter)}</span>
                    </span>
                    <span className="list-row__end">
                      {plural(chapter.counts.practice, "question", "questions")}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </>
      ) : null}
      {tests.length > 0 ? (
        <section aria-labelledby="practice-mocks-title">
          <h2 id="practice-mocks-title" className="h3">
            {t("navExams")}
          </h2>
          <div className="card-grid card-grid--3">
            {tests.map((mock) => (
              <MockCard key={mock.id} mock={mock} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

/** Model papers with their solutions for one subject (D-133); mock tests are under Practice & tests (D-161). */
function SubjectPapers({ subjectId }: { subjectId: string }) {
  const { t } = useT();
  const files = useNodeFiles(subjectId);
  if (files.error) return <ErrorState onRetry={() => void files.refetch()} />;
  if (!files.data) return <Skeleton lines={6} />;
  const papers = files.data.groups
    .flatMap((g) => g.items)
    .filter(isPaper)
    .sort((a, b) => (a.meta.title ?? "").localeCompare(b.meta.title ?? "", "en", { numeric: true }));
  if (papers.length === 0) return <p className="muted">{t("viewPapersEmpty")}</p>;
  return (
    <section aria-labelledby="papers-list-title">
      <h2 id="papers-list-title" className="h3">
        {t("hubPapersTitle")}
      </h2>
      <FileList files={papers.map((item) => ({ item }))} shortTitles />
    </section>
  );
}

function ChapterCard({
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
  const { t } = useT();
  const topics = chapter.children.length > 0 ? topicsInOrder([chapter]).map((x) => x.topic) : [chapter];
  const ready = hasLearning(chapter) || chapter.counts.resources > 0;
  const hasResources = chapter.counts.notes + chapter.counts.examples + chapter.counts.resources > 0;
  return (
    <li className="chapter-card">
      <div className="chapter-card__head">
        <span className="chapter-card__num">{t("chapterN", { n: index })}</span>
        {ready ? (
          <Link to={chapterPath(chapter)} className="chapter-card__title">
            {titleOf(chapter)}
          </Link>
        ) : (
          <span className="chapter-card__title">{titleOf(chapter)}</span>
        )}
        <span className="chapter-card__meta">
          {ready ? plural(topics.length, "topic", "topics") : t("comingSoon")}
          {chapter.counts.resources > 0 ? ` · ${plural(chapter.counts.resources, "PDF", "PDFs")}` : ""}
          {chapter.counts.practice > 0
            ? ` · ${plural(chapter.counts.practice, "question", "questions")}`
            : ""}
        </span>
      </div>
      {ready && topics.some((topic) => hasLearning(topic)) ? (
        <ul className="chapter-card__topics">
          {topics.map((topic) => {
            const isDone = done.has(topic.id);
            const available = hasLearning(topic);
            const mastery = masteryByNode.get(topic.id);
            return (
              <li key={topic.id}>
                {available ? (
                  <Link to={topicPath(topic)} className="topic-link">
                    {isDone ? (
                      <CheckCircle2 size={18} aria-label={t("done")} className="topic-link__done" />
                    ) : (
                      <Circle size={18} aria-hidden className="topic-link__todo" />
                    )}
                    <span>{titleOf(topic)}</span>
                    {mastery ? (
                      <span className={`mastery-pill mastery-pill--${mastery.status}`}>
                        {t(MASTERY_LABEL[mastery.status])}
                      </span>
                    ) : null}
                  </Link>
                ) : (
                  <span className="topic-link topic-link--soon">
                    <Circle size={18} aria-hidden className="topic-link__todo" />
                    <span>{titleOf(topic)}</span>
                    <span className="tag">{t("comingSoon")}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
      {ready ? (
        <div className="chapter-card__actions">
          {hasResources ? (
            <Link to={chapterPath(chapter)} className="button button--secondary button--sm">
              {t("chapterOpen")}
            </Link>
          ) : null}
          {chapter.counts.practice > 0 ? (
            <Link to={`/practice/${chapter.id}`} className="button button--secondary button--sm">
              {t("practiceChapter")}
            </Link>
          ) : null}
          {hasLearning(chapter) ? (
            downloaded ? (
              <span className="chapter-card__offline">
                <Check size={14} aria-hidden /> {t("offlineSavedSize", { kb: downloaded.sizeKb })}
              </span>
            ) : (
              <button
                type="button"
                className="button button--ghost button--sm"
                disabled={downloading}
                onClick={onDownload}
              >
                <Download size={15} aria-hidden />
                {downloading ? t("offlineDownloading") : t("offlineDownload")}
              </button>
            )
          ) : null}
          {downloadFailed ? <span className="error">{t("offlineDownloadFailed")}</span> : null}
        </div>
      ) : null}
    </li>
  );
}
