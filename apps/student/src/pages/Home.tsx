import type { CatalogProgram, OutlineNode, SubjectSummary } from "@elearning/contracts";
import { subjectPath, topicPath } from "@elearning/contracts/paths";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { type KeyboardEvent, lazy, type ReactNode, Suspense, useRef, useState } from "react";
import { Link } from "react-router";
import {
  CalendarGraphic,
  CustomTestGraphic,
  GpaGraphic,
  MocksGraphic,
  NotesGraphic,
  PapersGraphic,
  PracticeGraphic,
} from "../components/Graphics.js";
import { SearchBox } from "../components/Shell.js";
import { TodayCard } from "../components/TodayCard.js";
import { ErrorState } from "../components/ui.js";
import { WeeklyGoalCard } from "../components/WeeklyGoalCard.js";
import { computeStudyActivity, computeWeeklyGoal } from "../lib/activity.js";
import { useCatalog, useCatalogSubjects } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { classPath, mainClassesFirst, programInfo, shortName } from "../lib/programs.js";
import { useDocumentTitle } from "../lib/title.js";
import { useTodayPlan } from "../lib/today.js";

// Only signed-in learners in a class see this, so it loads after the page (budget D-047).
const TeacherWork = lazy(async () => ({ default: (await import("../components/MyClasses.js")).TeacherWork }));

/** Class 10, 11 and 12: shown in the hero while the catalog loads (codes are fixed, D-130). */
const MAIN_CLASSES = [
  { code: "see-grade-10", name: "Class 10", board: "SEE" },
  { code: "neb-grade-11", name: "Class 11", board: "NEB" },
  { code: "neb-grade-12", name: "Class 12", board: "NEB" },
];

/** Subjects students open most, shown under "Popular right now" when they exist (D-130). */
const POPULAR: { program: string; subject: string; label: string }[] = [
  { program: "neb-grade-12", subject: "c12-physics", label: "Class 12 Physics" },
  { program: "see-grade-10", subject: "compulsory-mathematics", label: "Class 10 Maths" },
  { program: "neb-grade-12", subject: "c12-account", label: "Class 12 Accountancy" },
  { program: "see-grade-10", subject: "science-technology", label: "Class 10 Science" },
  { program: "neb-grade-11", subject: "c11-chemistry", label: "Class 11 Chemistry" },
  { program: "neb-grade-12", subject: "c12-business", label: "Class 12 Business Studies" },
];

const chaptersOf = (s: OutlineNode) => s.children.filter((c) => c.kind === "chapter").length;
/** "1 chapter", "12 chapters"; a missing count (older cached data) reads as 0. */
const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;

/** The home page for everyone (D-130): pick a class, open a popular subject, or search. */
export function Home() {
  const { t } = useT();
  useDocumentTitle(null);
  const catalog = useCatalog();
  // Subjects with counts, not every class's full chapter tree: a first visit on a phone downloads
  // a few KB here instead of over a hundred (D-154).
  const summaries = useCatalogSubjects();
  const prefs = usePrefs();
  const { lastTopic } = prefs;
  const { sessions } = usePractice();
  // Learners who have started see their own next steps (D-078, D-081, D-113); visitors see the site.
  const started = prefs.onboarded || sessions.length > 0 || Boolean(lastTopic);
  const today = useTodayPlan(started);

  if (catalog.error) {
    return (
      <div className="container">
        <ErrorState onRetry={() => void catalog.refetch()} />
      </div>
    );
  }

  const programs = mainClassesFirst(catalog.data?.programs ?? []);
  // Class 10, 11, 12: the order students count in.
  const main = programs.filter((p) => programInfo(p).main);
  const more = programs.filter((p) => !programInfo(p).main);
  // The three main classes show at once, before the catalog arrives, so the hero never grows and
  // pushes the page down (layout shift). Their addresses never change; the catalog then confirms them.
  const heroClasses =
    main.length > 0
      ? main.map((p) => ({ code: p.code, name: programInfo(p).name, board: programInfo(p).board }))
      : catalog.isPending
        ? MAIN_CLASSES
        : [];
  // "Browse notes" opens the learner's own class, else Class 10 (the launch class, D-001).
  const notesClass = main.find((p) => p.curriculumId === prefs.curriculumId) ?? main[0];
  const subjectsOf = (code: string) =>
    summaries.data?.programs.find((e) => e.program.code === code)?.subjects;

  const popular = POPULAR.flatMap((p) => {
    const subject = subjectsOf(p.program)?.find((s) => s.code === p.subject);
    return subject ? [{ ...p, subject }] : [];
  });

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__text">
            <p className="hero__eyebrow">{t("homeEyebrow")}</p>
            <h1 className="hero__title">{t("homeTitle")}</h1>
            <p className="hero__lead">{t("homeLead")}</p>
            <SearchBox className="hero__search" large />
            {heroClasses.length > 0 ? (
              <div className="hero__classes">
                <span className="hero__classes-label">{t("homeChooseClass")}</span>
                <div className="hero__class-buttons">
                  {heroClasses.map((c) => (
                    <Link
                      key={c.code}
                      to={classPath(c.code)}
                      className="button button--secondary hero__class"
                    >
                      {c.name}
                      <span className="hero__class-board">{c.board}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
            {lastTopic ? (
              <Link to={topicPath(lastTopic)} className="hero__continue">
                <span className="hero__continue-label">{t("homeContinue")}</span>
                <span className="hero__continue-title">{titleOf(lastTopic)}</span>
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : null}
          </div>
          <HeroShots />
        </div>
      </section>

      {started ? (
        <section className="block block--tight" aria-labelledby="mine-title">
          <div className="container">
            <h2 id="mine-title" className="h2">
              {t("homeMineTitle")}
            </h2>
            <div className="mine-grid">
              <Suspense fallback={null}>
                <TeacherWork />
              </Suspense>
              {today.plan &&
              !today.done &&
              (today.plan.nodeIds.length > 0 || today.plan.mistakeIds.length > 0) ? (
                <TodayCard plan={today.plan} />
              ) : null}
              {today.done ? (
                <div className="notice today-done">
                  <CheckCircle2 size={20} aria-hidden />
                  <p>
                    <strong>{t("todayDoneTitle")}</strong> {t("todayDoneText")}
                  </p>
                </div>
              ) : null}
              <WeeklyGoalCard
                summary={computeWeeklyGoal(sessions, prefs.doneTopicLog, prefs.weeklyGoal)}
                activity={computeStudyActivity(sessions)}
              />
            </div>
          </div>
        </section>
      ) : null}

      <ClassDirectory programs={programs} subjectsOf={subjectsOf} preferred={prefs.curriculumId} />

      {popular.length > 0 ? (
        <section className="block block--soft" aria-labelledby="popular-title">
          <div className="container">
            <header className="block__head block__head--center">
              <h2 id="popular-title" className="block__title">
                {t("homePopularTitle")}
              </h2>
            </header>
            <div className="card-grid card-grid--3">
              {popular.map(({ label, subject }) => (
                <Link key={subject.id} to={subjectPath(subject)} className="tile tile--outline">
                  <span className="tile__title tile__title--sm">{label}</span>
                  <span className="tile__text">
                    {plural(subject.chapters, "chapter", "chapters")}
                    {subject.counts.resources > 0
                      ? ` · ${plural(subject.counts.resources, "note and paper", "notes and papers")}`
                      : ""}
                  </span>
                  <span className="tile__link">{t("homeAllChapters")}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="block" aria-labelledby="resources-title">
        <div className="container">
          <header className="block__head block__head--center">
            <h2 id="resources-title" className="block__title">
              {t("homeResourcesTitle")}
            </h2>
            <p className="block__lead">{t("homeResourcesLead")}</p>
          </header>
          <div className="card-grid card-grid--4">
            <ResourceTile
              graphic={<NotesGraphic />}
              title={t("homeResNotes")}
              text={t("homeResNotesText")}
              to={notesClass ? classPath(notesClass.code) : "/subjects"}
              link={t("homeResNotesLink")}
            />
            <ResourceTile
              graphic={<PapersGraphic />}
              title={t("homeResPapers")}
              text={t("homeResPapersText")}
              to="/model-papers"
              link={t("homeResPapersLink")}
            />
            <ResourceTile
              graphic={<PracticeGraphic />}
              title={t("homeResPractice")}
              text={t("homeResPracticeText")}
              to="/tests"
              link={t("homeResPracticeLink")}
            />
            <ResourceTile
              graphic={<MocksGraphic />}
              title={t("homeResMocks")}
              text={t("homeResMocksText")}
              to="/exams"
              link={t("homeResMocksLink")}
            />
          </div>
        </div>
      </section>

      <section className="block block--tight" aria-labelledby="tools-title">
        <div className="container">
          <header className="block__head block__head--center">
            <h2 id="tools-title" className="block__title">
              {t("homeToolsTitle")}
            </h2>
            <p className="block__lead">{t("homeToolsLead")}</p>
          </header>
          <div className="card-grid card-grid--3">
            <ResourceTile
              graphic={<GpaGraphic />}
              title={t("navGpa")}
              text={t("homeToolGpaText")}
              to="/gpa-calculator"
              link={t("homeToolGpaLink")}
            />
            <ResourceTile
              graphic={<CalendarGraphic />}
              title={t("navExamCalendar")}
              text={t("homeToolCalText")}
              to="/exam-calendar"
              link={t("homeToolCalLink")}
            />
            <ResourceTile
              graphic={<CustomTestGraphic />}
              title={t("testsCreateTitle")}
              text={t("testsCreateFromSubject")}
              to="/tests/create"
              link={t("homeToolCustomLink")}
            />
          </div>
        </div>
      </section>

      {more.length > 0 ? (
        <section className="block block--soft" aria-labelledby="more-title">
          <div className="container">
            <header className="block__head block__head--center">
              <h2 id="more-title" className="block__title">
                {t("homeMoreTitle")}
              </h2>
            </header>
            <div className="card-grid card-grid--3">
              {more.map((p) => (
                <Link key={p.id} to={classPath(p.code)} className="tile tile--outline">
                  <span className="tile__kicker">{programInfo(p).board}</span>
                  <span className="tile__title tile__title--sm">{programInfo(p).name}</span>
                  <span className="tile__text">{programInfo(p).blurb}</span>
                  <span className="tile__link">{t("homeOpen")}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="block" aria-labelledby="why-title">
        <div className="container">
          <header className="block__head block__head--center">
            <h2 id="why-title" className="block__title">
              {t("homeWhyTitle")}
            </h2>
          </header>
          <div className="why-grid">
            <div>
              <h3>{t("homeWhy1Title")}</h3>
              <p>{t("homeWhy1Text")}</p>
            </div>
            <div>
              <h3>{t("homeWhy2Title")}</h3>
              <p>{t("homeWhy2Text")}</p>
            </div>
            <div>
              <h3>{t("homeWhy3Title")}</h3>
              <p>{t("homeWhy3Text")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** A 1×1 clear GIF: phones keep this instead of downloading the screenshots. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * Real screens of Neponix beside the hero on wide screens only (D-130): a chapter page in a plain
 * browser frame, with a page of the notes over its corner. Phones never download them.
 */
function HeroShots() {
  return (
    <div className="hero__shots" aria-hidden>
      <figure className="shot shot--main">
        <span className="shot__bar">
          <span />
          <span />
          <span />
        </span>
        <picture>
          <source media="(min-width: 1100px)" srcSet="/showcase/hero-chapter.webp" />
          <img src={BLANK} alt="" width={1200} height={750} decoding="async" />
        </picture>
      </figure>
      <figure className="shot shot--note">
        <picture>
          <source media="(min-width: 1100px)" srcSet="/showcase/hero-note.webp" />
          <img src={BLANK} alt="" width={720} height={372} decoding="async" />
        </picture>
      </figure>
    </div>
  );
}

/**
 * "Choose your class" (kept from the first home page, D-130): one tab per class, and every subject of
 * the chosen class with its chapters and topics, each a step away from its own page.
 */
function ClassDirectory({
  programs,
  subjectsOf,
  preferred,
}: {
  programs: CatalogProgram[];
  subjectsOf: (code: string) => SubjectSummary[] | undefined;
  preferred: string | null;
}) {
  const { t } = useT();
  const initial = programs.find((p) => p.curriculumId === preferred) ?? programs[0];
  const [code, setCode] = useState<string | undefined>(initial?.code);
  const tabs = useRef<HTMLDivElement>(null);
  const current = programs.find((p) => p.code === code) ?? programs[0];
  // Until the classes and their subjects arrive, the section keeps a screen's height, so the
  // sections below never appear and then jump away (layout shift).
  if (!current)
    return (
      <section className="block route-fallback" aria-busy="true">
        <div className="container">
          <div className="skeleton-group">
            <div className="skeleton" />
            <div className="skeleton" />
          </div>
        </div>
      </section>
    );
  const info = programInfo(current);
  const subjects = subjectsOf(current.code);

  // Arrow keys move between tabs, as screen-reader users expect of a tab list.
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = programs.findIndex((p) => p.code === current.code);
    const next = programs[(i + (e.key === "ArrowRight" ? 1 : -1) + programs.length) % programs.length];
    if (!next) return;
    setCode(next.code);
    tabs.current?.querySelector<HTMLButtonElement>(`[data-code="${next.code}"]`)?.focus();
  };

  return (
    <section className={`block${subjects ? "" : " route-fallback"}`} aria-labelledby="directory-title">
      <div className="container">
        <header className="block__head">
          <h2 id="directory-title" className="block__title">
            {t("homeClassesTitle")}
          </h2>
          <p className="block__lead">{t("homeDirectoryLead")}</p>
        </header>
        <div
          className="directory-tabs"
          role="tablist"
          aria-label={t("homeClassesTitle")}
          ref={tabs}
          onKeyDown={onKey}
        >
          {programs.map((p) => {
            const selected = p.code === current.code;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.code}`}
                data-code={p.code}
                aria-selected={selected}
                aria-controls="directory-panel"
                tabIndex={selected ? 0 : -1}
                className="directory-tabs__tab"
                onClick={() => setCode(p.code)}
              >
                {programInfo(p).name}
              </button>
            );
          })}
        </div>
        <div
          id="directory-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.code}`}
          className="directory"
        >
          {subjects ? (
            <ul className="directory__grid">
              {subjects.map((s) => (
                <li key={s.id}>
                  <Link to={subjectPath(s)} className="directory__row">
                    <span className="directory__name">{shortName(titleOf(s))}</span>
                    {s.titleNe ? (
                      <span className="directory__ne" lang="ne">
                        {shortName(s.titleNe)}
                      </span>
                    ) : null}
                    <span className="directory__meta">
                      {s.chapters + s.counts.resources > 0
                        ? [
                            ...(s.chapters > 0
                              ? [
                                  plural(s.chapters, "chapter", "chapters"),
                                  plural(s.topics, "topic", "topics"),
                                ]
                              : []),
                            ...(s.counts.resources > 0 ? [plural(s.counts.resources, "PDF", "PDFs")] : []),
                          ].join(" · ")
                        : t("comingSoon")}
                    </span>
                    <ArrowRight size={18} aria-hidden className="directory__go" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="skeleton-group">
              <div className="skeleton" />
              <div className="skeleton" />
            </div>
          )}
          <p className="directory__all directory__links">
            <Link to={classPath(current.code)} className="text-link">
              {t("homeOpenClass", { name: info.name })} →
            </Link>
            <Link to={`/model-papers?class=${encodeURIComponent(current.code)}`} className="text-link">
              {t("homeClassPapers", { name: info.name })} →
            </Link>
            <Link to={`/tests?class=${encodeURIComponent(current.code)}`} className="text-link">
              {t("homeClassTests", { name: info.name })} →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function ResourceTile({
  graphic,
  title,
  text,
  to,
  link,
}: {
  graphic?: ReactNode;
  title: string;
  text: string;
  to: string;
  link: string;
}) {
  return (
    <Link to={to} className="tile">
      {graphic ? (
        <span className="tile__graphic" aria-hidden="true">
          {graphic}
        </span>
      ) : null}
      <span className="tile__title tile__title--sm">{title}</span>
      <span className="tile__text">{text}</span>
      <span className="tile__link">{link}</span>
    </Link>
  );
}

/** A subject card for class and subject lists: name, chapter count and the learner's progress. */
export function SubjectCard({ subject, done }: { subject: OutlineNode; done: Set<string> }) {
  const topics = subject.children.flatMap((c) => (c.kind === "chapter" ? c.children : [c]));
  const finished = topics.filter((x) => done.has(x.id)).length;
  return (
    <Link to={subjectPath(subject)} className="tile tile--outline subject-tile">
      <span className="tile__title tile__title--sm">{shortName(titleOf(subject))}</span>
      {subject.titleNe && subject.titleNe !== titleOf(subject) ? (
        <span className="subject-tile__ne" lang="ne">
          {shortName(subject.titleNe)}
        </span>
      ) : null}
      <span className="tile__meta">
        {chaptersOf(subject) > 0 ? <span>{plural(chaptersOf(subject), "chapter", "chapters")}</span> : null}
        {subject.counts.resources > 0 ? <span>{plural(subject.counts.resources, "PDF", "PDFs")}</span> : null}
        {finished > 0 ? (
          <span className="badge badge--done">{`${finished}/${topics.length} done`}</span>
        ) : null}
      </span>
    </Link>
  );
}
