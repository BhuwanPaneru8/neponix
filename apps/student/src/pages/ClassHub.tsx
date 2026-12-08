import "../lib/strings/load-pages.js";
import type { OutlineNode, PublishedItem } from "@elearning/contracts";
import { subjectPath } from "@elearning/contracts/paths";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useLocation, useParams } from "react-router";
import { FileThumb } from "../components/FileRow.js";
import { Breadcrumbs, ErrorState, NotFound, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { useCurriculum, useOutlineOf } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { updatePrefs, usePrefs } from "../lib/prefs.js";
import { classPath, mainClassesFirst, programInfo, shortName, syllabusLabel } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";
import { MockCard } from "./Exams.js";
import { SubjectCard } from "./Home.js";

/** "2 papers with solutions": solutions belong to a paper, so they are not counted as papers. */
function paperLine(items: PublishedItem[]): string {
  const papers = items.filter((i) => i.body.document?.type !== "solutions").length;
  const solved = items.length > papers;
  if (papers === 0) return plural(items.length, "solution", "solutions");
  return `${plural(papers, "paper", "papers")}${solved ? " with solutions" : ""}`;
}
/** Enough mock tests to choose from without a long scroll; the rest are on /exams. */
const MOCKS_SHOWN = 6;
/** "1 chapter", "12 chapters"; a missing count (older cached data) reads as 0. */
const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;
const chaptersOf = (s: OutlineNode) => s.children.filter((c) => c.kind === "chapter").length;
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
  const programs = mainClassesFirst(catalog.data?.programs ?? []);
  const program = programs.find((p) => p.code === code);
  const outline = useOutlineOf(program?.curriculumId ?? null);
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    staleTime: 5 * 60_000,
    retry: false,
  });
  // One request for every class's model papers, shared with /model-papers (D-133).
  const paperIndex = useQuery({
    queryKey: ["model-papers"],
    queryFn: ({ signal }) => api.modelPapers(signal),
    staleTime: 10 * 60_000,
    retry: false,
  });
  const info = program ? programInfo(program) : null;
  // On a phone the class row scrolls sideways: bring this class's chip into view.
  const switchRef = useRef<HTMLElement>(null);
  const ready = Boolean(program && outline.data);
  useEffect(() => {
    const row = switchRef.current;
    const chip = row?.querySelector<HTMLElement>(`a[href="${classPath(code)}"]`);
    if (!row || !chip || !ready) return;
    const offset = chip.getBoundingClientRect().left - row.getBoundingClientRect().left;
    row.scrollLeft += offset - (row.clientWidth - chip.offsetWidth) / 2;
  }, [code, ready]);
  // Links such as "Browse notes" (/classes/see-grade-10#notes) land on their section once it exists.
  const { hash } = useLocation();
  useEffect(() => {
    if (!ready || !hash) return;
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash, ready]);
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
  // Model papers by subject: one row each, opening that subject's papers (the full list is at
  // /model-papers). Notes and sheets live on each subject's Notes tab, so they are not repeated here.
  const paperSubjects = (
    paperIndex.data?.programs.find((p) => p.program.code === program.code)?.subjects ?? []
  ).filter((g) => g.items.length > 0);
  const papersTotal = paperSubjects.reduce(
    (n, g) => n + g.items.filter((i) => i.body.document?.type !== "solutions").length,
    0,
  );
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
            {syllabusLabel(program.versionLabel) ? <span>{syllabusLabel(program.versionLabel)}</span> : null}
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
          <nav className="pills class-switch" aria-label={t("navAllClasses")} ref={switchRef}>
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
          {sum(subjects, "resources") > 0 ? (
            <a href="#notes" className="tile tile--outline ways__tile">
              <span className="tile__kicker">{plural(sum(subjects, "resources"), "PDF", "PDFs")}</span>
              <span className="tile__title tile__title--sm">{t("waysNotesTitle")}</span>
              <span className="tile__text">{t("waysNotesText")}</span>
              <span className="tile__link">{t("waysNotesLink")}</span>
            </a>
          ) : practiceGroups.length > 0 ? (
            <a href="#practice" className="tile tile--outline ways__tile">
              <span className="tile__kicker">
                {plural(sum(subjects, "practice"), "question", "questions")}
              </span>
              <span className="tile__title tile__title--sm">{t("practiseByChapter")}</span>
              <span className="tile__text">{t("hubPracticeIntro")}</span>
              <span className="tile__link">{t("homeResPracticeLink")}</span>
            </a>
          ) : null}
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
                    <Link to={`${subjectPath(s)}?view=notes`} className="list-row">
                      <span className="file-row__icon" aria-hidden>
                        PDF
                      </span>
                      <span className="list-row__body">
                        <span className="list-row__title">{shortName(titleOf(s))}</span>
                        <span className="list-row__sub">
                          {[
                            plural(s.counts.resources, "PDF", "PDFs"),
                            ...(chaptersOf(s) > 0 ? [plural(chaptersOf(s), "chapter", "chapters")] : []),
                          ].join(" · ")}
                        </span>
                      </span>
                      <ArrowRight size={18} aria-hidden className="list-row__end" />
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ) : null}

        {paperSubjects.length > 0 ? (
          <section id="model-papers" aria-labelledby="papers-title">
            <h2 id="papers-title" className="h2">
              {t("hubPapersTitle")}
            </h2>
            <p className="h2-lead">{t("hubPapersLead")}</p>
            <ul className="list">
              {paperSubjects.map(({ subject, items }) => (
                <li key={subject.id}>
                  <Link to={`${subjectPath(subject)}?view=papers`} className="list-row">
                    <FileThumb
                      assetId={items[0]?.body.document?.assetId}
                      type={items[0]?.body.document?.type}
                    />
                    <span className="list-row__body">
                      <span className="list-row__title">{shortName(titleOf(subject))}</span>
                      <span className="list-row__sub">{paperLine(items)}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden className="list-row__end" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="section-more">
              <Link to={`/model-papers?class=${encodeURIComponent(program.code)}`} className="text-link">
                {t("hubAllPapers", { n: papersTotal, name: info.name })} →
              </Link>
            </p>
          </section>
        ) : null}

        {practiceGroups.length > 0 ? (
          <section id="practice" aria-labelledby="practice-title">
            <h2 id="practice-title" className="h2">
              {t("practiseByChapter")}
            </h2>
            <p className="h2-lead">{t("hubPracticeIntro")}</p>
            <ul className="list">
              {practiceGroups.map(({ subject, chapters: list }) => (
                <li key={subject.id}>
                  <Link to={`${subjectPath(subject)}?view=practice`} className="list-row">
                    <span className="list-row__body">
                      <span className="list-row__title">{shortName(titleOf(subject))}</span>
                      <span className="list-row__sub">
                        {plural(
                          list.reduce((n, c) => n + c.counts.practice, 0),
                          "question",
                          "questions",
                        )}{" "}
                        · {plural(list.length, "chapter", "chapters")}
                      </span>
                    </span>
                    <ArrowRight size={18} aria-hidden className="list-row__end" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {papers.length > 0 ? (
          <section id="exams" aria-labelledby="exams-title">
            <h2 id="exams-title" className="h2">
              {t("navExams")}
            </h2>
            <p className="h2-lead">{t("hubExamsIntro")}</p>
            <div className="card-grid card-grid--3">
              {papers.slice(0, MOCKS_SHOWN).map((mock) => {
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
            {papers.length > MOCKS_SHOWN ? (
              <p className="section-more">
                <Link to="/exams" className="text-link">
                  {t("hubAllMocks", { n: papers.length })} →
                </Link>
              </p>
            ) : null}
          </section>
        ) : null}
      </div>
    </>
  );
}
