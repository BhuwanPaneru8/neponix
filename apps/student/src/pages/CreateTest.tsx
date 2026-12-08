import type { DifficultyBand, OutlineNode, PracticeStatusFilter } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { type FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Breadcrumbs, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { buildItemHistory, usePractice } from "../lib/practice.js";
import { mainClassesFirst, programInfo, shortName } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";

const COUNTS = [10, 20, 30, 50, 100];
const MINUTES = [0, 15, 30, 45, 60, 120];

/**
 * Create your own test (D-133, upgraded D-135): pick a class/track, one or more subjects,
 * specific chapters, difficulty band, practice-status filter, question count (up to 100) and time limit.
 */
export function CreateTest() {
  const { t } = useT();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { entries, isLoading } = useAllOutlines();
  const { sessions } = usePractice();
  usePageMeta({ title: t("testsCreateTitle"), noindex: true });

  const classes = mainClassesFirst(entries.map((e) => e.program))
    .map((program) => ({
      program,
      subjects: (entries.find((e) => e.program.code === program.code)?.outline?.subjects ?? []).filter(
        (s) => s.counts.practice > 0,
      ),
    }))
    .filter((c) => c.subjects.length > 0);

  const [programCode, setProgramCode] = useState("");
  const [subjectIds, setSubjectIds] = useState<Set<string>>(new Set());
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [difficulty, setDifficulty] = useState<DifficultyBand>(() => {
    const d = params.get("difficulty");
    return d === "easy" || d === "medium" || d === "hard" ? d : "all";
  });
  const [status, setStatus] = useState<PracticeStatusFilter>(() => {
    const s = params.get("status");
    return s === "unseen" || s === "practiced" || s === "mistakes" ? s : "all";
  });
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(30);

  const wanted = params.get("subject");
  // biome-ignore lint/correctness/useExhaustiveDependencies: choose once, when the syllabus arrives.
  useEffect(() => {
    if (programCode || classes.length === 0) return;
    const home = wanted ? classes.find((c) => c.subjects.some((s) => s.id === wanted)) : undefined;
    const first = home ?? classes[0];
    if (!first) return;
    setProgramCode(first.program.code);
    const subject = first.subjects.find((s) => s.id === wanted) ?? first.subjects[0];
    if (subject) {
      setSubjectIds(new Set([subject.id]));
      setChosen(new Set(chaptersOf(subject).map((c) => c.id)));
    }
  }, [classes.length]);

  const currentClass = classes.find((c) => c.program.code === programCode) ?? classes[0];
  const selectedSubjects = useMemo(() => {
    if (!currentClass) return [];
    const matched = currentClass.subjects.filter((s) => subjectIds.has(s.id));
    if (matched.length > 0) return matched;
    return currentClass.subjects[0] ? [currentClass.subjects[0]] : [];
  }, [currentClass, subjectIds]);

  const allSubjectChapters = useMemo(
    () => selectedSubjects.flatMap((s) => chaptersOf(s)),
    [selectedSubjects],
  );
  const chosenNodeIds = useMemo(
    () => allSubjectChapters.filter((c) => chosen.has(c.id)).map((c) => c.id),
    [allSubjectChapters, chosen],
  );
  const history = useMemo(() => buildItemHistory(sessions), [sessions]);

  const preview = useQuery({
    queryKey: ["custom-preview", chosenNodeIds.join(","), history.length],
    enabled: chosenNodeIds.length > 0,
    queryFn: ({ signal }) => api.customTestPreview({ nodes: chosenNodeIds, history }, signal),
    staleTime: 60_000,
    retry: false,
  });

  if (isLoading && classes.length === 0)
    return (
      <div className="container page-head">
        <Skeleton lines={8} />
      </div>
    );

  const available = allSubjectChapters
    .filter((c) => chosen.has(c.id))
    .reduce((n, c) => n + c.counts.practice, 0);
  const allChosen = allSubjectChapters.length > 0 && allSubjectChapters.every((c) => chosen.has(c.id));

  const pool = preview.data;
  const matchingCount = (() => {
    if (!pool) return available;
    if (difficulty === "all" && status === "all") return pool.total;
    if (difficulty !== "all" && status === "all") return pool.byDifficulty[difficulty];
    if (difficulty === "all" && status !== "all") return pool.byStatus[status];
    if (difficulty !== "all" && status !== "all") {
      return Math.min(pool.byDifficulty[difficulty], pool.byStatus[status]);
    }
    return pool.total;
  })();

  const selectClass = (c: (typeof classes)[number]) => {
    setProgramCode(c.program.code);
    const first = c.subjects[0];
    if (first) {
      setSubjectIds(new Set([first.id]));
      setChosen(new Set(chaptersOf(first).map((ch) => ch.id)));
    } else {
      setSubjectIds(new Set());
      setChosen(new Set());
    }
  };

  const toggleSubject = (s: OutlineNode) => {
    const chIds = chaptersOf(s).map((c) => c.id);
    if (subjectIds.has(s.id)) {
      if (subjectIds.size <= 1) return;
      const nextSubs = new Set(subjectIds);
      nextSubs.delete(s.id);
      setSubjectIds(nextSubs);
      const nextChosen = new Set(chosen);
      for (const id of chIds) nextChosen.delete(id);
      setChosen(nextChosen);
    } else {
      const nextSubs = new Set(subjectIds);
      nextSubs.add(s.id);
      setSubjectIds(nextSubs);
      const nextChosen = new Set(chosen);
      for (const id of chIds) nextChosen.add(id);
      setChosen(nextChosen);
    }
  };

  const start = (e: FormEvent) => {
    e.preventDefault();
    if (chosenNodeIds.length === 0) return;
    const query = new URLSearchParams({
      nodes: chosenNodeIds.join(","),
      count: String(count),
      minutes: String(minutes),
    });
    if (difficulty !== "all") query.set("difficulty", difficulty);
    if (status !== "all") query.set("status", status);
    navigate(`/practice/custom?${query.toString()}`);
  };

  const difficultyOptions: Array<{ value: DifficultyBand; label: string; count?: number }> = [
    { value: "all", label: t("builderDiffAll"), ...(pool ? { count: pool.total } : {}) },
    { value: "easy", label: t("builderDiffEasy"), ...(pool ? { count: pool.byDifficulty.easy } : {}) },
    { value: "medium", label: t("builderDiffMedium"), ...(pool ? { count: pool.byDifficulty.medium } : {}) },
    { value: "hard", label: t("builderDiffHard"), ...(pool ? { count: pool.byDifficulty.hard } : {}) },
  ];

  const statusOptions: Array<{ value: PracticeStatusFilter; label: string; count?: number }> = [
    { value: "all", label: t("builderStatusAll"), ...(pool ? { count: pool.total } : {}) },
    { value: "unseen", label: t("builderStatusUnseen"), ...(pool ? { count: pool.byStatus.unseen } : {}) },
    {
      value: "practiced",
      label: t("builderStatusPracticed"),
      ...(pool ? { count: pool.byStatus.practiced } : {}),
    },
    {
      value: "mistakes",
      label: t("builderStatusMistakes"),
      ...(pool ? { count: pool.byStatus.mistakes } : {}),
    },
  ];

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs
            items={[
              { label: t("navHome"), to: "/" },
              { label: t("testsTitle"), to: "/tests" },
              { label: t("testsCreateTitle") },
            ]}
          />
          <h1 className="page-head__title">{t("testsCreateTitle")}</h1>
          <p className="page-head__lead">{t("testsCreateLead")}</p>
        </div>
      </div>
      <form className="container page-body builder" onSubmit={start}>
        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderClass")}</legend>
          <div className="pills pills--wrap">
            {classes.map((c) => (
              <button
                key={c.program.id}
                type="button"
                className="pill"
                aria-pressed={c.program.code === currentClass?.program.code}
                onClick={() => selectClass(c)}
              >
                {programInfo(c.program).name}
              </button>
            ))}
          </div>
        </fieldset>

        {currentClass ? (
          <fieldset className="builder__step">
            <legend className="builder__label">{t("builderSubjects")}</legend>
            <p className="builder__hint">{t("builderMultiHint")}</p>
            <div className="pills pills--wrap">
              {currentClass.subjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="pill"
                  aria-pressed={selectedSubjects.some((sel) => sel.id === s.id)}
                  onClick={() => toggleSubject(s)}
                >
                  {shortName(titleOf(s))}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {selectedSubjects.length > 0 ? (
          <fieldset className="builder__step">
            <legend className="builder__label">
              {t("builderChapters")}
              <button
                type="button"
                className="auth__link"
                onClick={() =>
                  setChosen(allChosen ? new Set() : new Set(allSubjectChapters.map((c) => c.id)))
                }
              >
                {allChosen ? t("builderClearAll") : t("builderSelectAll")}
              </button>
            </legend>
            {selectedSubjects.length > 1 ? (
              <div className="stack">
                {selectedSubjects.map((sub) => (
                  <div key={sub.id}>
                    <p className="builder__subhead">{shortName(titleOf(sub))}</p>
                    <ChapterCheckList chapters={chaptersOf(sub)} chosen={chosen} onChange={setChosen} />
                  </div>
                ))}
              </div>
            ) : (
              <ChapterCheckList chapters={allSubjectChapters} chosen={chosen} onChange={setChosen} />
            )}
          </fieldset>
        ) : null}

        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderDifficulty")}</legend>
          <div className="pills pills--wrap">
            {difficultyOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className="pill"
                aria-pressed={difficulty === opt.value}
                onClick={() => setDifficulty(opt.value)}
              >
                {opt.label}
                {opt.count !== undefined ? ` (${opt.count})` : ""}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderStatus")}</legend>
          <div className="pills pills--wrap">
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className="pill"
                aria-pressed={status === opt.value}
                onClick={() => setStatus(opt.value)}
              >
                {opt.label}
                {opt.count !== undefined ? ` (${opt.count})` : ""}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderCount")}</legend>
          <div className="lang-switch">
            {COUNTS.map((n) => (
              <button key={n} type="button" aria-pressed={count === n} onClick={() => setCount(n)}>
                {n}
              </button>
            ))}
          </div>
          {pool && chosenNodeIds.length > 0 ? (
            matchingCount === 0 ? (
              <p className="builder__hint builder__hint--warn">{t("builderNoMatch")}</p>
            ) : (
              <p className="builder__hint">
                {t("builderPoolSummary", {
                  matching: matchingCount,
                  mistakes: pool.byStatus.mistakes,
                  unseen: pool.byStatus.unseen,
                })}
              </p>
            )
          ) : available > 0 && available < count ? (
            <p className="builder__hint">{t("builderOnly", { n: available })}</p>
          ) : null}
        </fieldset>

        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderTime")}</legend>
          <div className="lang-switch">
            {MINUTES.map((m) => (
              <button key={m} type="button" aria-pressed={minutes === m} onClick={() => setMinutes(m)}>
                {m === 0 ? t("builderNoLimit") : t("builderMinutes", { n: m })}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="builder__go">
          <button
            type="submit"
            className="button button--primary button--lg"
            disabled={chosenNodeIds.length === 0 || (pool !== undefined && matchingCount === 0)}
          >
            {t("builderStart", { n: Math.min(count, matchingCount || count) })}
          </button>
          <p className="builder__hint">{t("builderSmartNote")}</p>
        </div>
      </form>
    </>
  );
}

function ChapterCheckList({
  chapters,
  chosen,
  onChange,
}: {
  chapters: OutlineNode[];
  chosen: Set<string>;
  onChange: (next: Set<string>) => void;
}) {
  const { t } = useT();
  return (
    <ul className="list builder__chapters">
      {chapters.map((c, i) => (
        <li key={c.id}>
          <label className="list-row builder__chapter">
            <input
              type="checkbox"
              checked={chosen.has(c.id)}
              onChange={(e) => {
                const next = new Set(chosen);
                if (e.target.checked) next.add(c.id);
                else next.delete(c.id);
                onChange(next);
              }}
            />
            <span className="list-row__num">{i + 1}</span>
            <span className="list-row__body">
              <span className="list-row__title">{titleOf(c)}</span>
            </span>
            <span className="list-row__end">{t("builderQuestions", { n: c.counts.practice })}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** The places questions can come from: a subject's chapters (or its topics when it has no chapters). */
function chaptersOf(subject: OutlineNode): OutlineNode[] {
  return subject.children.filter((c) => c.counts.practice > 0);
}
