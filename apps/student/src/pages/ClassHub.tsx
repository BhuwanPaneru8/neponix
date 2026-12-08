import type { OutlineNode } from "@elearning/contracts";
import { useQueries, useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { FileList, sortFiles } from "../components/FileRow.js";
import { Breadcrumbs, ErrorState, NotFound, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { fetchNodePageWithOfflineFallback, useCurriculum, useOutlineOf } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { updatePrefs, usePrefs } from "../lib/prefs.js";
import { classPath, programInfo, shortName, sortPrograms } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";
import { MockCard } from "./Exams.js";
import { SubjectCard } from "./Home.js";

/** "1 chapter", "12 chapters"; a missing count (older cached data) reads as 0. */
const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;
const sum = (nodes: OutlineNode[], key: keyof OutlineNode["counts"]) =>
  nodes.reduce((n, s) => n + s.counts[key], 0);

/**
 * A class page (D-072, restyled in D-130): its subjects, model papers, practice by chapter and mock
 * tests, reached from the header and every class link on the site. `/classes/:code`.
 */
export function ClassHub() {
  const { code = "" } = useParams();
  const { t } = useT();
  const prefs = usePrefs();
  const { catalog } = useCurriculum();
  const programs = sortPrograms(catalog.data?.programs ?? []);
  const program = programs.find((p) => p.code === code);
  const outline = useOutlineOf(program?.curriculumId ?? null);
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    staleTime: 5 * 60_000,
    retry: false,
  });
  // Whole-subject files (model papers, key-point sheets) live on each subject's own page (D-076).
  const withFiles = (outline.data?.subjects ?? []).filter((s) => s.counts.resources > 0);
  const subjectPages = useQueries({
    queries: withFiles.map((s) => ({
      queryKey: ["node", s.id],
      queryFn: ({ signal }: { signal: AbortSignal }) => fetchNodePageWithOfflineFallback(s.id, signal),
      staleTime: 5 * 60_000,
    })),
  });
  const info = program ? programInfo(program) : null;
  const name = info ? `${info.name}${info.board && info.main ? ` (${info.board})` : ""}` : null;
  usePageMeta({
    title: name ? `${name} notes, model papers and practice` : null,
    description: name ? t("metaClass", { class: name }) : null,
  });

  if (catalog.error || outline.error)
    return (
      <div className="container">
        <ErrorState onRetry={() => void (catalog.error ? catalog.refetch() : outline.refetch())} />
      </div>
    );
  if (catalog.isPending || (program && outline.isPending))
    return (
      <div className="container page-head">
        <Skeleton lines={8} />
      </div>
    );
  if (!program || !outline.data || !info) return <NotFound />;

  const subjects = outline.data.subjects;
  const subjectIds = new Set(subjects.map((s) => s.id));
  const papers = (mocks.data ?? []).filter((m) => subjectIds.has(m.subjectNodeId));
  const chapters = subjects.reduce((n, s) => n + s.children.filter((c) => c.kind === "chapter").length, 0);
  const done = new Set(prefs.doneTopics);
  const files = sortFiles(
    subjectPages.flatMap((q, i) =>
      (q.data?.items ?? [])
        .filter((item) => item.role === "resource")
        .map((item) => ({ item, context: withFiles[i] ? shortName(titleOf(withFiles[i])) : undefined })),
    ),
  );
  const modelPapers = files.filter((f) => {
    const type = f.item.body.document?.type;
    return (
      type === "model_paper" ||
      type === "past_paper" ||
      (type === "solutions" && /model|paper|प्रश्नपत्र/i.test(f.item.meta.title ?? ""))
    );
  });
  modelPapers.sort((a, b) =>
    (a.item.meta.title ?? "").localeCompare(b.item.meta.title ?? "", "en", { numeric: true }),
  );
  const otherFiles = files.filter((f) => !modelPapers.includes(f));
  const practiceGroups = subjects
    .map((subject) => ({ subject, chapters: subject.children.filter((c) => c.counts.practice > 0) }))
    .filter((g) => g.chapters.length > 0);
  const isMine = prefs.curriculumId === program.curriculumId;
  const topicsTotal = subjects.reduce(
    (n, s) => n + s.children.reduce((m, c) => m + (c.kind === "chapter" ? c.children.length : 1), 0),
    0,
  );

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: info.name }]} />
          {info.board ? <p className="page-head__eyebrow">{info.board}</p> : null}
          <h1 className="page-head__title">{info.name}</h1>
          {info.blurb ? <p className="page-head__lead">{info.blurb}.</p> : null}
          <p className="page-head__meta">
            <span>{plural(subjects.length, "subject", "subjects")}</span>
            <span>{plural(chapters, "chapter", "chapters")}</span>
            {sum(subjects, "resources") > 0 ? (
              <span>{plural(sum(subjects, "resources"), "PDF", "PDFs")}</span>
            ) : null}
            {papers.length > 0 ? <span>{plural(papers.length, "mock test", "mock tests")}</span> : null}
            <span>Syllabus {program.versionLabel}</span>
          </p>
          <div className="page-head__actions">
            {isMine ? (
              <span className="badge badge--done">{t("hubIsMine")}</span>
            ) : (
              <button
                type="button"
                className="button button--secondary button--sm"
                onClick={() =>
                  updatePrefs({ curriculumId: program.curriculumId, subjects: [], lastTopic: null })
                }
              >
                {t("hubSetMine")}
              </button>
            )}
          </div>
          <nav className="pills class-switch" aria-label={t("navAllClasses")}>
            {programs.map((p) => (
              <Link
                key={p.id}
                to={classPath(p.code)}
                className="pill"
                aria-current={p.code === code ? "page" : undefined}
              >
                {programInfo(p).name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="container stack-lg page-body">
        <div className="ways">
          <a href="#learn" className="tile tile--outline ways__tile">
            <span className="tile__kicker">{plural(topicsTotal, "topic", "topics")}</span>
            <span className="tile__title tile__title--sm">{t("waysLearnTitle")}</span>
            <span className="tile__text">{t("waysLearnText")}</span>
            <span className="tile__link">{t("waysLearnLink")}</span>
          </a>
          <a href="#notes" className="tile tile--outline ways__tile">
            <span className="tile__kicker">{plural(sum(subjects, "resources"), "PDF", "PDFs")}</span>
            <span className="tile__title tile__title--sm">{t("waysNotesTitle")}</span>
            <span className="tile__text">{t("waysNotesText")}</span>
            <span className="tile__link">{t("waysNotesLink")}</span>
          </a>
        </div>

        <section id="learn" aria-labelledby="subjects-title">
          <h2 id="subjects-title" className="h2">
            {t("waysLearnTitle")}
          </h2>
          <p className="h2-lead">{t("viewLearnLead")}</p>
          <div className="card-grid card-grid--3">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} done={done} />
            ))}
          </div>
        </section>

        {sum(subjects, "resources") > 0 ? (
          <section id="notes" aria-labelledby="notes-title">
            <h2 id="notes-title" className="h2">
              {t("waysNotesTitle")}
            </h2>
            <p className="h2-lead">{t("waysNotesText")}</p>
            <ul className="list">
              {subjects
                .filter((s) => s.counts.resources > 0)
                .map((s) => (
                  <li key={s.id}>
                    <Link to={`/subjects/${s.id}?view=notes`} className="list-row">
                      <span className="file-row__icon" aria-hidden>
                        PDF
                      </span>
                      <span className="list-row__body">
                        <span className="list-row__title">{shortName(titleOf(s))}</span>
                        <span className="list-row__sub">
                          {plural(s.counts.resources, "PDF", "PDFs")} ·{" "}
                          {plural(
                            s.children.filter((c) => c.kind === "chapter").length,
                            "chapter",
                            "chapters",
                          )}
                        </span>
                      </span>
                      <ArrowRight size={18} aria-hidden className="list-row__end" />
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ) : null}

        {modelPapers.length > 0 ? (
          <section id="model-papers" aria-labelledby="papers-title">
            <h2 id="papers-title" className="h2">
              {t("hubPapersTitle")}
            </h2>
            <p className="h2-lead">{t("hubPapersLead")}</p>
            <FileList files={modelPapers} />
          </section>
        ) : null}

        {otherFiles.length > 0 ? (
          <section aria-labelledby="files-title">
            <h2 id="files-title" className="h2">
              {t("hubKeyFilesTitle")}
            </h2>
            <FileList files={otherFiles} />
          </section>
        ) : null}

        {practiceGroups.length > 0 ? (
          <section id="practice" aria-labelledby="practice-title">
            <h2 id="practice-title" className="h2">
              {t("practiseByChapter")}
            </h2>
            <p className="h2-lead">{t("hubPracticeIntro")}</p>
            <div className="practice-columns">
              {practiceGroups.map(({ subject, chapters: list }) => (
                <div key={subject.id}>
                  <h3 className="practice-columns__subject">
                    <Link to={`/subjects/${subject.id}`}>{shortName(titleOf(subject))}</Link>
                  </h3>
                  <ul className="list">
                    {list.map((chapter) => (
                      <li key={chapter.id}>
                        <Link to={`/practice/${chapter.id}`} className="list-row">
                          <span className="list-row__body">
                            <span className="list-row__title">{titleOf(chapter)}</span>
                          </span>
                          <span className="list-row__end">
                            {plural(chapter.counts.practice, "question", "questions")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {papers.length > 0 ? (
          <section id="exams" aria-labelledby="exams-title">
            <h2 id="exams-title" className="h2">
              {t("navExams")}
            </h2>
            <p className="h2-lead">{t("hubExamsIntro")}</p>
            <div className="card-grid card-grid--3">
              {papers.map((mock) => {
                const subject = subjects.find((s) => s.id === mock.subjectNodeId);
                return (
                  <MockCard
                    key={mock.id}
                    mock={mock}
                    {...(subject ? { eyebrow: shortName(titleOf(subject)) } : {})}
                  />
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
