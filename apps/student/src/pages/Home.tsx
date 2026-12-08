import type { CatalogProgram, OutlineNode } from "@elearning/contracts";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { lazy, Suspense } from "react";
import { Link } from "react-router";
import { SearchBox } from "../components/Shell.js";
import { TodayCard } from "../components/TodayCard.js";
import { ErrorState } from "../components/ui.js";
import { WeeklyGoalCard } from "../components/WeeklyGoalCard.js";
import { computeWeeklyGoal } from "../lib/activity.js";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { usePractice } from "../lib/practice.js";
import { usePrefs } from "../lib/prefs.js";
import { classPath, programInfo, shortName, sortPrograms } from "../lib/programs.js";
import { useDocumentTitle } from "../lib/title.js";
import { useTodayPlan } from "../lib/today.js";

// Only signed-in learners in a class see this, so it loads after the page (budget D-047).
const TeacherWork = lazy(async () => ({ default: (await import("../components/MyClasses.js")).TeacherWork }));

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
const sum = (nodes: OutlineNode[], key: keyof OutlineNode["counts"]) =>
  nodes.reduce((n, s) => n + s.counts[key], 0);
const plural = (n: number, one: string, many: string) => `${n.toLocaleString("en")} ${n === 1 ? one : many}`;

/** The home page for everyone (D-130): pick a class, open a popular subject, or search. */
export function Home() {
  const { t } = useT();
  useDocumentTitle(null);
  const { catalog, entries } = useAllOutlines();
  const prefs = usePrefs();
  const { lastTopic } = prefs;
  const { sessions } = usePractice();
  const today = useTodayPlan();
  // Learners who have started see their own next steps (D-078, D-081, D-113); visitors see the site.
  const started = prefs.onboarded || sessions.length > 0 || Boolean(lastTopic);

  if (catalog.error) {
    return (
      <div className="container">
        <ErrorState onRetry={() => void catalog.refetch()} />
      </div>
    );
  }

  const programs = sortPrograms(catalog.data?.programs ?? []);
  const main = programs.filter((p) => programInfo(p).main);
  const more = programs.filter((p) => !programInfo(p).main);
  const outlineOf = (code: string) => entries.find((e) => e.program.code === code)?.outline;

  const popular = POPULAR.flatMap((p) => {
    const subject = outlineOf(p.program)?.subjects.find((s) => s.code === p.subject);
    return subject ? [{ ...p, subject }] : [];
  });

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero__eyebrow">{t("homeEyebrow")}</p>
          <h1 className="hero__title">{t("homeTitle")}</h1>
          <p className="hero__lead">{t("homeLead")}</p>
          <SearchBox className="hero__search" large />
          {main.length > 0 ? (
            <div className="hero__classes">
              <span className="hero__classes-label">{t("homeChooseClass")}</span>
              <div className="hero__class-buttons">
                {[...main]
                  .sort((a, b) =>
                    programInfo(a).name.localeCompare(programInfo(b).name, "en", { numeric: true }),
                  )
                  .map((p) => (
                    <Link key={p.id} to={classPath(p.code)} className="button button--secondary hero__class">
                      {programInfo(p).name}
                      <span className="hero__class-board">{programInfo(p).board}</span>
                    </Link>
                  ))}
              </div>
            </div>
          ) : null}
          {lastTopic ? (
            <Link to={`/learn/${lastTopic.id}`} className="hero__continue">
              <span className="hero__continue-label">{t("homeContinue")}</span>
              <span className="hero__continue-title">{titleOf(lastTopic)}</span>
              <ArrowRight size={18} aria-hidden />
            </Link>
          ) : null}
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
              <WeeklyGoalCard summary={computeWeeklyGoal(sessions, prefs.doneTopicLog, prefs.weeklyGoal)} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="block" aria-labelledby="classes-title">
        <div className="container">
          <header className="block__head block__head--center">
            <h2 id="classes-title" className="block__title">
              {t("homeClassesTitle")}
            </h2>
          </header>
          <div className="card-grid card-grid--3">
            {main.map((p) => (
              <ClassTile key={p.id} program={p} subjects={outlineOf(p.code)?.subjects} />
            ))}
          </div>
        </div>
      </section>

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
                <Link key={subject.id} to={`/subjects/${subject.id}`} className="tile tile--outline">
                  <span className="tile__title tile__title--sm">{label}</span>
                  <span className="tile__text">
                    {plural(chaptersOf(subject), "chapter", "chapters")}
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
              title={t("homeResNotes")}
              text={t("homeResNotesText")}
              to={main[0] ? classPath(main[0].code) : "/subjects"}
              link={t("homeResNotesLink")}
            />
            <ResourceTile
              title={t("homeResPapers")}
              text={t("homeResPapersText")}
              to={main[0] ? `${classPath(main[0].code)}#model-papers` : "/subjects"}
              link={t("homeResPapersLink")}
            />
            <ResourceTile
              title={t("homeResPractice")}
              text={t("homeResPracticeText")}
              to="/practice"
              link={t("homeResPracticeLink")}
            />
            <ResourceTile
              title={t("homeResMocks")}
              text={t("homeResMocksText")}
              to="/exams"
              link={t("homeResMocksLink")}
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

function ClassTile({ program, subjects }: { program: CatalogProgram; subjects: OutlineNode[] | undefined }) {
  const { t } = useT();
  const info = programInfo(program);
  return (
    <Link to={classPath(program.code)} className="tile">
      <span className="tile__kicker">{info.board}</span>
      <span className="tile__title">{info.name}</span>
      <span className="tile__text">{info.blurb}</span>
      {subjects ? (
        <span className="tile__meta">
          <span>{plural(subjects.length, "subject", "subjects")}</span>
          {sum(subjects, "resources") > 0 ? (
            <span>{plural(sum(subjects, "resources"), "PDF", "PDFs")}</span>
          ) : null}
          {sum(subjects, "practice") > 0 ? (
            <span>{plural(sum(subjects, "practice"), "question", "questions")}</span>
          ) : null}
        </span>
      ) : null}
      <span className="tile__link">{t("homeOpenClass", { name: info.name })}</span>
    </Link>
  );
}

function ResourceTile({ title, text, to, link }: { title: string; text: string; to: string; link: string }) {
  return (
    <Link to={to} className="tile">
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
    <Link to={`/subjects/${subject.id}`} className="tile tile--outline subject-tile">
      <span className="tile__title tile__title--sm">{shortName(titleOf(subject))}</span>
      {subject.titleNe && subject.titleNe !== titleOf(subject) ? (
        <span className="subject-tile__ne" lang="ne">
          {shortName(subject.titleNe)}
        </span>
      ) : null}
      <span className="tile__meta">
        <span>{plural(chaptersOf(subject), "chapter", "chapters")}</span>
        {subject.counts.resources > 0 ? <span>{plural(subject.counts.resources, "PDF", "PDFs")}</span> : null}
        {finished > 0 ? (
          <span className="badge badge--done">{`${finished}/${topics.length} done`}</span>
        ) : null}
      </span>
    </Link>
  );
}
