import type { OutlineNode } from "@elearning/contracts";
import { useQueries, useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { Link, useParams } from "react-router";
import { DocumentCard } from "../components/DocumentCard.js";
import {
  Breadcrumbs,
  Button,
  EmptyState,
  ErrorState,
  NotFound,
  Progress,
  Skeleton,
} from "../components/ui.js";
import { api } from "../lib/api.js";
import { fetchNodePageWithOfflineFallback, useCurriculum, useOutlineOf } from "../lib/data.js";
import { otherTitleOf, titleOf, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { updatePrefs, usePrefs } from "../lib/prefs.js";
import { useScrollSpy } from "../lib/scroll-spy.js";
import { usePageMeta } from "../lib/title.js";
import { MockCard } from "./Exams.js";

type Section = "subjects" | "practice" | "files" | "exams";

const readyTopics = (subject: OutlineNode) =>
  topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic));

/**
 * Class hub (D-072): everything for one grade in one place — its subjects, practice by chapter
 * and mock exams — reached from every class link on the site. `/classes/:code`.
 */
export function ClassHub() {
  const { code = "" } = useParams();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const { catalog } = useCurriculum();
  const program = catalog.data?.programs.find((p) => p.code === code);
  const outline = useOutlineOf(program?.curriculumId ?? null);
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    staleTime: 5 * 60_000,
    retry: false,
  });
  const name = program ? (locale === "ne" ? program.nameNe : program.nameEn) : null;
  // Files for whole subjects (syllabus, model papers) live on each subject's own page (D-076);
  // only subjects that have any files are asked for.
  const withFiles = (outline.data?.subjects ?? []).filter((s) => s.counts.resources > 0);
  const subjectPages = useQueries({
    queries: withFiles.map((s) => ({
      queryKey: ["node", s.id],
      queryFn: ({ signal }: { signal: AbortSignal }) => fetchNodePageWithOfflineFallback(s.id, signal),
      staleTime: 5 * 60_000,
    })),
  });
  const files = subjectPages.flatMap((q, i) =>
    (q.data?.items ?? [])
      .filter((item) => item.role === "resource")
      .map((item) => ({ item, subject: withFiles[i] })),
  );
  const sections: Section[] = [
    "subjects",
    "practice",
    ...(files.length > 0 ? (["files"] as const) : []),
    "exams",
  ];
  // Highlight the section being read in the pinned section menu.
  const ready = Boolean(outline.data);
  const current = useScrollSpy(sections, ready);
  const sectionLabel: Record<Section, string> = {
    subjects: t("navSubjects"),
    practice: t("navPractice"),
    files: t("filesTitle"),
    exams: t("navExams"),
  };
  usePageMeta({ title: name, description: name ? t("metaClass", { class: name }) : null });

  if (catalog.error || outline.error)
    return (
      <div className="page">
        <ErrorState onRetry={() => void (catalog.error ? catalog.refetch() : outline.refetch())} />
      </div>
    );
  if (catalog.isPending || (program && outline.isPending))
    return (
      <div className="page page--wide">
        <Skeleton lines={8} />
      </div>
    );
  if (!program || !outline.data || !name) return <NotFound />;

  const subjects = outline.data.subjects;
  const subjectIds = new Set(subjects.map((s) => s.id));
  const papers = (mocks.data ?? []).filter((m) => subjectIds.has(m.subjectNodeId));
  const chapters = subjects.reduce((n, s) => n + s.children.length, 0);
  const topics = subjects.reduce((n, s) => n + readyTopics(s).length, 0);
  const isMine =
    prefs.curriculumId === program.curriculumId ||
    (!prefs.curriculumId && catalog.data?.programs[0]?.id === program.id);
  const done = new Set(prefs.doneTopics);
  const practiceGroups = subjects
    .map((subject) => ({ subject, chapters: subject.children.filter((c) => c.counts.practice > 0) }))
    .filter((g) => g.chapters.length > 0);

  return (
    <div className="class-hub">
      <header className="hub-head">
        <div className="hub-head__inner">
          <Breadcrumbs items={[{ label: t("navSubjects"), to: "/subjects" }, { label: name }]} />
          <div className="hub-head__row">
            <div>
              <h1 className="hero__title hub-head__title">{name}</h1>
              <p className="hub-head__other" lang={locale === "ne" ? "en" : "ne"}>
                {locale === "ne" ? program.nameEn : program.nameNe}
              </p>
            </div>
            {isMine ? (
              <span className="hub-head__mine">
                <CheckCircle2 size={18} aria-hidden /> {t("hubIsMine")}
              </span>
            ) : (
              <Button
                variant="primary"
                onClick={() =>
                  updatePrefs({ curriculumId: program.curriculumId, subjects: [], lastTopic: null })
                }
              >
                {t("hubSetMine")}
              </Button>
            )}
          </div>
          <p className="hub-head__meta">
            <span>{t("hubSyllabus", { label: program.versionLabel })}</span>
            <span>{t("hubStats", { subjects: subjects.length, chapters, topics })}</span>
            {papers.length > 0 ? <span>{t("hubExamsStat", { n: papers.length })}</span> : null}
          </p>
        </div>
      </header>
      {/* Outside the header so it stays pinned while the sections scroll. */}
      <nav className="hub-nav" aria-label={t("hubSections")}>
        <div className="hub-nav__inner">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>
              {sectionLabel[id]}
            </a>
          ))}
        </div>
      </nav>

      <section id="subjects" className="hub-section" aria-labelledby="subjects-title">
        <div className="band__inner">
          <h2 id="subjects-title" className="display-2">
            {t("navSubjects")}
          </h2>
          <p className="band__lede">{t("hubSubjectsIntro")}</p>
          <ul className="directory__list hub-subjects">
            {subjects.map((subject) => {
              const ready = readyTopics(subject);
              const finished = ready.filter(({ topic }) => done.has(topic.id)).length;
              const label = t("topicsDone", { done: finished, total: ready.length });
              return (
                <li key={subject.id}>
                  <Link to={`/subjects/${subject.id}`} className="directory__row">
                    <span className="directory__text">
                      <span className="directory__name">{titleOf(subject, locale)}</span>
                      <span className="directory__other" lang={locale === "ne" ? "en" : "ne"}>
                        {otherTitleOf(subject, locale)}
                      </span>
                    </span>
                    <span className="directory__meta">
                      {ready.length > 0
                        ? t("homeSubjectMeta", { chapters: subject.children.length, topics: ready.length })
                        : t("comingSoon")}
                    </span>
                    {ready.length > 0 && finished > 0 ? (
                      <span className="hub-subjects__progress">
                        <Progress value={finished} max={ready.length} label={label} />
                      </span>
                    ) : null}
                    <ArrowRight size={18} aria-hidden className="directory__go" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="practice" className="hub-section" aria-labelledby="practice-title">
        <div className="band__inner">
          <h2 id="practice-title" className="display-2">
            {t("practiseByChapter")}
          </h2>
          <p className="band__lede">{t("hubPracticeIntro")}</p>
          {practiceGroups.length === 0 ? (
            <p className="muted hub-empty">{t("hubNoPractice")}</p>
          ) : (
            <div className="hub-practice">
              {practiceGroups.map(({ subject, chapters: list }) => (
                <div key={subject.id} className="chapter-practice">
                  <div className="chapter-practice__head">
                    <h3 className="chapter-practice__subject">{titleOf(subject, locale)}</h3>
                    {list.length > 4 ? (
                      <Link to={`/subjects/${subject.id}`} className="section__link">
                        {t("seeAll")}
                      </Link>
                    ) : null}
                  </div>
                  <ul className="chapter-practice__list">
                    {list.slice(0, 4).map((chapter) => (
                      <li key={chapter.id}>
                        <Link to={`/practice/${chapter.id}`} className="chapter-practice__row">
                          <span className="chapter-practice__title">{titleOf(chapter, locale)}</span>
                          <span className="chapter-practice__count">
                            {t(chapter.counts.practice === 1 ? "practiceCount1" : "practiceCount", {
                              n: chapter.counts.practice,
                            })}
                          </span>
                          <ArrowRight size={16} aria-hidden className="chapter-practice__go" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {files.length > 0 ? (
        <section id="files" className="hub-section" aria-labelledby="files-title">
          <div className="band__inner">
            <h2 id="files-title" className="display-2">
              {sectionLabel.files}
            </h2>
            <p className="band__lede">{t("hubFilesIntro")}</p>
            <div className="doc-list hub-files">
              {files.map(({ item, subject }) => (
                <DocumentCard
                  key={item.versionId}
                  item={item}
                  {...(subject ? { context: titleOf(subject, locale) } : {})}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="exams" className="hub-section" aria-labelledby="exams-title">
        <div className="band__inner">
          <h2 id="exams-title" className="display-2">
            {t("navExams")}
          </h2>
          <p className="band__lede">{t("hubExamsIntro")}</p>
          {papers.length === 0 ? (
            <EmptyState icon={FileCheck2} title={t("examsEmpty")} />
          ) : (
            <div className="card-grid hub-exams">
              {papers.map((mock) => {
                const subject = subjects.find((s) => s.id === mock.subjectNodeId);
                return (
                  <MockCard
                    key={mock.id}
                    mock={mock}
                    {...(subject ? { eyebrow: titleOf(subject, locale) } : {})}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
