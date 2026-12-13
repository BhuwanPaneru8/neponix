import "../lib/strings/load-pages.js";
import type { DifficultyBand, OutlineNode, PracticeFocus } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { type FormEvent, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ShareButton } from "../components/ShareButton.js";
import { Breadcrumbs, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { buildChallengeUrl } from "../lib/challenge.js";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { historyOf, useLedger } from "../lib/ledger.js";
import { mainClassesFirst, programInfo, shortName } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";

const COUNTS = [10, 20, 30, 50, 100];
const BANDS: readonly DifficultyBand[] = ["easy", "medium", "hard"];
const FOCUSES: readonly PracticeFocus[] = ["smart", "new", "practised", "mistakes", "all"];
const MINUTES = [0, 15, 30, 45, 60];

/**
 * Create your own test (D-133, D-138), `/tests/create`: a class or exam, a subject, any of its
 * chapters, the difficulty, which questions (a smart mix, new, practised before, mistakes), how
 * many and a time limit, with live counts of what matches. `?subject=<id>` opens it ready for that
 * subject and `?focus=mistakes` with that focus.
 */
export function CreateTest() {
  const { t } = useT();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { entries, isLoading } = useAllOutlines();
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
  const [subjectId, setSubjectId] = useState("");
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(30);
  const [levels, setLevels] = useState<Set<DifficultyBand>>(new Set());
  const asked = params.get("focus") as PracticeFocus | null;
  const [focus, setFocus] = useState<PracticeFocus>(asked && FOCUSES.includes(asked) ? asked : "smart");
  const ledger = useLedger();

  // Open ready for a subject when asked (from a subject's Practice tab), else the first class. A
  // chapter's Practice & tests tab also names the chapter, which is then the only one ticked (D-161).
  const wanted = params.get("subject");
  const onlyChapter = params.get("chapter");
  // biome-ignore lint/correctness/useExhaustiveDependencies: choose once, when the syllabus arrives.
  useEffect(() => {
    if (programCode || classes.length === 0) return;
    const home = wanted ? classes.find((c) => c.subjects.some((s) => s.id === wanted)) : undefined;
    const first = home ?? classes[0];
    if (!first) return;
    setProgramCode(first.program.code);
    const subject = first.subjects.find((s) => s.id === wanted) ?? first.subjects[0];
    if (subject) {
      setSubjectId(subject.id);
      const chapters = chaptersOf(subject).map((c) => c.id);
      setChosen(new Set(onlyChapter && chapters.includes(onlyChapter) ? [onlyChapter] : chapters));
    }
  }, [classes.length]);

  const currentNodes = (() => {
    const cls = classes.find((c) => c.program.code === programCode) ?? classes[0];
    const subj = cls?.subjects.find((x) => x.id === subjectId) ?? cls?.subjects[0];
    return subj
      ? chaptersOf(subj)
          .filter((c) => chosen.has(c.id))
          .map((c) => c.id)
      : [];
  })();
  const levelList = BANDS.filter((b) => levels.has(b));
  // Live counts for these choices (D-138): what matches, how much is new, to fix or due.
  const [debounced, setDebounced] = useState("");
  const key = `${currentNodes.join(",")}|${levelList.join(",")}|${focus}`;
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(key), 300);
    return () => clearTimeout(timer);
  }, [key]);
  const pool = useQuery({
    queryKey: ["pool", debounced, Object.keys(ledger.items).length],
    enabled: debounced === key && currentNodes.length > 0,
    queryFn: ({ signal }) =>
      api.buildTest(
        { nodes: currentNodes, count: 0, difficulty: levelList, focus, history: historyOf(ledger) },
        signal,
      ),
    staleTime: 60_000,
    retry: false,
  });

  if (isLoading && classes.length === 0)
    return (
      <div className="container page-head">
        <Skeleton lines={8} />
      </div>
    );

  const currentClass = classes.find((c) => c.program.code === programCode) ?? classes[0];
  const subject = currentClass?.subjects.find((s) => s.id === subjectId) ?? currentClass?.subjects[0];
  const chapters = subject ? chaptersOf(subject) : [];
  const counted = pool.data && debounced === key ? pool.data.pool : null;
  const available = counted
    ? counted.matched
    : chapters.filter((c) => chosen.has(c.id)).reduce((n, c) => n + c.counts.practice, 0);
  const allChosen = chapters.length > 0 && chapters.every((c) => chosen.has(c.id));

  const subjectName = subject ? shortName(titleOf(subject)) : t("testsTitle");
  const challengeUrl = buildChallengeUrl(window.location.origin, {
    nodeId: "custom",
    searchParams: new URLSearchParams({
      nodes: currentNodes.join(","),
      count: String(count),
      minutes: String(minutes),
      ...(levelList.length > 0 ? { difficulty: levelList.join(",") } : {}),
    }),
    title: subjectName,
  });

  const pickSubject = (s: OutlineNode | undefined) => {
    if (!s) return;
    setSubjectId(s.id);
    setChosen(new Set(chaptersOf(s).map((c) => c.id)));
  };
  const start = (e: FormEvent) => {
    e.preventDefault();
    const nodes = chapters.filter((c) => chosen.has(c.id)).map((c) => c.id);
    if (nodes.length === 0) return;
    const query = new URLSearchParams({
      nodes: nodes.join(","),
      count: String(count),
      minutes: String(minutes),
      focus,
      ...(levelList.length > 0 ? { difficulty: levelList.join(",") } : {}),
    });
    navigate(`/practice/custom?${query.toString()}`);
  };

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
                onClick={() => {
                  setProgramCode(c.program.code);
                  pickSubject(c.subjects[0]);
                }}
              >
                {programInfo(c.program).name}
              </button>
            ))}
          </div>
        </fieldset>

        {currentClass ? (
          <fieldset className="builder__step">
            <legend className="builder__label">{t("builderSubject")}</legend>
            <div className="pills pills--wrap">
              {currentClass.subjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="pill"
                  aria-pressed={s.id === subject?.id}
                  onClick={() => pickSubject(s)}
                >
                  {shortName(titleOf(s))}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {subject ? (
          <fieldset className="builder__step">
            <legend className="builder__label">
              {t("builderChapters")}
              <button
                type="button"
                className="auth__link"
                onClick={() => setChosen(allChosen ? new Set() : new Set(chapters.map((c) => c.id)))}
              >
                {allChosen ? t("builderClearAll") : t("builderSelectAll")}
              </button>
            </legend>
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
                        setChosen(next);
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
          </fieldset>
        ) : null}

        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderLevel")}</legend>
          <div className="pills pills--wrap">
            {BANDS.map((band) => (
              <button
                key={band}
                type="button"
                className={`pill pill--level pill--${band}`}
                aria-pressed={levels.has(band)}
                disabled={counted?.[band] === 0 && !levels.has(band)}
                onClick={() => {
                  const next = new Set(levels);
                  if (next.has(band)) next.delete(band);
                  else next.add(band);
                  setLevels(next);
                }}
              >
                {t(`level_${band}`)}
                {counted ? <span className="pill__count">{counted[band]}</span> : null}
              </button>
            ))}
          </div>
          <p className="builder__hint">{t("builderLevelHint")}</p>
        </fieldset>

        <fieldset className="builder__step">
          <legend className="builder__label">{t("builderFocus")}</legend>
          <div className="focus-options">
            {FOCUSES.map((f) => (
              <label key={f} className="focus-option">
                <input
                  type="radio"
                  name="focus"
                  value={f}
                  checked={focus === f}
                  onChange={() => setFocus(f)}
                />
                <span className="focus-option__body">
                  <span className="focus-option__title">{t(`focus_${f}`)}</span>
                  <span className="focus-option__hint">{t(`focus_${f}_hint`)}</span>
                </span>
              </label>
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
          {available > 0 && available < count ? (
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
          <p className="builder__pool" role="status" aria-live="polite">
            {chosen.size === 0 ? null : pool.isError ? (
              t("builderOffline")
            ) : !counted ? (
              t("builderPoolCounting")
            ) : counted.matched === 0 ? (
              t("builderPoolNone")
            ) : (
              <>
                <strong>
                  {counted.matched === 1
                    ? t("builderPoolMatch1")
                    : t("builderPoolMatch", { n: counted.matched })}
                </strong>
                <span>
                  {t("builderPoolDetail", {
                    fresh: counted.fresh,
                    mistakes: counted.mistakes,
                    due: counted.due,
                  })}
                </span>
              </>
            )}
          </p>
          <div className="builder__actions">
            <button
              type="submit"
              className="button button--primary button--lg"
              disabled={chosen.size === 0 || counted?.matched === 0}
            >
              {t("builderStart", { n: Math.min(count, available || count) })}
            </button>
            {challengeUrl && counted?.matched !== 0 ? (
              <ShareButton
                title={subjectName}
                text={t("challengeBuilderShareText", {
                  n: Math.min(count, available || count),
                  subject: subjectName,
                })}
                url={challengeUrl}
                label={t("challengeFriendBtn")}
                variant="button"
              />
            ) : null}
          </div>
          <p className="builder__hint">{t("builderHow")}</p>
        </div>
      </form>
    </>
  );
}

/** The places questions can come from: a subject's chapters (or its topics when it has no chapters). */
function chaptersOf(subject: OutlineNode): OutlineNode[] {
  return subject.children.filter((c) => c.counts.practice > 0);
}
