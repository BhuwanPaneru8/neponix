import "../lib/strings/load-pages.js";
import "katex/dist/katex.min.css";
import type {
  CheckResult,
  DifficultyBand,
  Locale,
  PickReason,
  PracticeFocus,
  PracticeQuestion,
  QuestionAnswer,
  StudentAnswer,
} from "@elearning/contracts";
import { computeTopicMastery, dueTopics } from "@elearning/contracts/mastery";
import { BlocksView, InlinesView } from "@elearning/renderer";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  Minus,
  PencilLine,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { ConfirmSheet } from "../components/ConfirmSheet.js";
import { ReportButton } from "../components/ReportSheet.js";
import { ShareButton } from "../components/ShareButton.js";
import { Button, EmptyState, ErrorState, ScoreRing } from "../components/ui.js";
import { api } from "../lib/api.js";
import {
  buildChallengeUrl,
  evaluateChallenge,
  parseChallenge,
  type QuizChallenge,
} from "../lib/challenge.js";
import { firstParagraph, pick } from "../lib/content.js";
import { fetchPracticeSetWithOfflineFallback, useNodePage } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { currentLedger, historyOf } from "../lib/ledger.js";
import { fairOrder } from "../lib/options.js";
import {
  allResponses,
  finishSession,
  getPracticeSessions,
  mistakesOf,
  type PracticeResponse,
  recordResponse,
  sessionScore,
  startSession,
  usePractice,
} from "../lib/practice.js";
import { usePageMeta } from "../lib/title.js";
import { mergeToday, type TodayPlan, useTodayPlan } from "../lib/today.js";
import { uuidv7 } from "../lib/uuid.js";

/** Smart tests (D-138) also say how hard each question is and why it was chosen. */
type Question = Omit<PracticeQuestion, "nodeId"> & {
  nodeId?: string;
  difficulty?: DifficultyBand;
  reason?: PickReason;
};

const BANDS: readonly DifficultyBand[] = ["easy", "medium", "hard"];
const FOCUSES: readonly PracticeFocus[] = ["smart", "new", "practised", "mistakes", "all"];
const LETTERS: Record<Locale, string[]> = {
  ne: ["क", "ख", "ग", "घ", "ङ", "च", "छ", "ज"],
  en: ["A", "B", "C", "D", "E", "F", "G", "H"],
};

/**
 * A practice session in focus mode (screens 6 and 7): one question at a time, checked on the
 * server, with the explanation straight after; written items are self-marked against the scheme.
 * `/practice/mistakes` retries the learner's current mistakes (P-05).
 */
export function PracticeSession() {
  const { nodeId = "" } = useParams();
  const [round, setRound] = useState(0);
  return <PracticeRun key={`${nodeId}-${round}`} nodeId={nodeId} onAgain={() => setRound((r) => r + 1)} />;
}

function PracticeRun({ nodeId, onAgain }: { nodeId: string; onAgain: () => void }) {
  const retry = nodeId === "mistakes";
  const revision = nodeId === "revision";
  const today = nodeId === "today";
  // "Create your own test" (D-133): chapters, question count and time limit come from the address.
  const custom = nodeId === "custom";
  const [params] = useSearchParams();
  const customNodes = custom ? (params.get("nodes") ?? "").split(",").filter(Boolean) : [];
  const customCount = Math.min(100, Math.max(5, Number(params.get("count")) || 20));
  const customBands = (params.get("difficulty") ?? "")
    .split(",")
    .filter((b): b is DifficultyBand => BANDS.includes(b as DifficultyBand));
  const focusParam = params.get("focus") as PracticeFocus | null;
  const customFocus: PracticeFocus = focusParam && FOCUSES.includes(focusParam) ? focusParam : "smart";
  const minutes = custom ? Math.min(180, Math.max(0, Number(params.get("minutes")) || 0)) : 0;
  const challenge = useMemo(() => parseChallenge(params), [params]);
  const customTitle = params.get("title")?.trim();
  const virtual = retry || revision || today || custom;
  // Today's set is chosen once, when its syllabus is known, and then kept for the whole session.
  const live = useTodayPlan();
  const [todayPlan, setTodayPlan] = useState<TodayPlan | null>(null);
  useEffect(() => {
    if (today && !todayPlan && live.plan) setTodayPlan(live.plan);
  }, [today, todayPlan, live.plan]);
  const { t, locale } = useT();
  const navigate = useNavigate();
  const practice = usePractice();
  // Freeze retry/revision targets when the session starts so solving one doesn't reshuffle the query.
  const [retryIds] = useState(() =>
    retry
      ? mistakesOf(practice.sessions)
          .slice(0, 20)
          .map((r) => r.itemId)
      : [],
  );
  const [revisionNodeIds] = useState(() =>
    revision
      ? dueTopics(computeTopicMastery(allResponses(practice.sessions)))
          .slice(0, 10)
          .map((m) => m.nodeId)
      : [],
  );
  // What this learner has answered, frozen at the start so answering does not reshuffle the test.
  const [history] = useState(() => (custom ? historyOf(currentLedger(getPracticeSessions())) : []));
  const node = useNodePage(virtual ? "" : nodeId);
  const set = useQuery({
    queryKey: [
      "practice",
      nodeId,
      custom
        ? `${customNodes.join(",")}:${customCount}:${customBands.join(",")}:${customFocus}`
        : retry
          ? retryIds.join(",")
          : revision
            ? revisionNodeIds.join(",")
            : today
              ? [...(todayPlan?.mistakeIds ?? []), ...(todayPlan?.nodeIds ?? [])].join(",")
              : "",
    ],
    enabled: !today || todayPlan !== null,
    queryFn: async ({ signal }) => {
      if (today && todayPlan) {
        const [mistakes, topics] = await Promise.all([
          todayPlan.mistakeIds.length
            ? api.practiceItems(todayPlan.mistakeIds, signal)
            : Promise.resolve({ questions: [] }),
          todayPlan.nodeIds.length
            ? api.revisionSet(todayPlan.nodeIds, signal)
            : Promise.resolve({ questions: [] }),
        ]);
        return { questions: mergeToday<Question>(mistakes.questions, topics.questions) };
      }
      if (custom)
        return customNodes.length > 0
          ? api.buildTest(
              {
                nodes: customNodes,
                count: customCount,
                difficulty: customBands,
                focus: customFocus,
                history,
              },
              signal,
            )
          : Promise.resolve({ questions: [] });
      if (retry)
        return retryIds.length ? api.practiceItems(retryIds, signal) : Promise.resolve({ questions: [] });
      if (revision)
        return revisionNodeIds.length
          ? api.revisionSet(revisionNodeIds, signal)
          : Promise.resolve({ questions: [] });
      return fetchPracticeSetWithOfflineFallback(nodeId, signal);
    },
    staleTime: 5 * 60_000,
  });
  const questions: Question[] = set.data?.questions ?? [];
  const [sessionId] = useState(uuidv7);
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<PracticeResponse[]>([]);
  const [finished, setFinished] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(false);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  // The clock starts with the first question on screen and ends the test when it runs out.
  useEffect(() => {
    if (minutes > 0 && endsAt === null && questions.length > 0) setEndsAt(Date.now() + minutes * 60_000);
  }, [minutes, endsAt, questions.length]);
  useEffect(() => {
    if (endsAt === null || finished) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [endsAt, finished]);
  const timeLeft = endsAt === null ? null : Math.max(0, endsAt - now);
  useEffect(() => {
    if (timeLeft === 0 && !finished) {
      if (started.current) finishSession(sessionId);
      setFinished(true);
    }
  }, [timeLeft, finished, sessionId]);

  const title = custom
    ? { ne: customTitle || "तपाईंको परीक्षा", en: customTitle || "Your test" }
    : today
      ? { ne: "आजको अभ्यास", en: "Today's practice" }
      : revision
        ? { ne: "पुनरावृत्ति अभ्यास", en: "Revision session" }
        : retry
          ? { ne: "गल्तीहरूको अभ्यास", en: "Mistakes practice" }
          : { ne: node.data?.node.titleNe ?? "", en: node.data?.node.titleEn ?? "" };

  const shownTitle = locale === "ne" ? title.ne : title.en;
  usePageMeta({
    title: shownTitle ? `${shownTitle} · ${t("practiceTitle")}` : t("practiceTitle"),
    noindex: true,
  });

  // A chapter's practice returns to its chapter page (D-075); a topic's to the topic.
  const kind = node.data?.node.kind;
  const chapterBack = kind === "chapter" || kind === "unit" ? `/chapters/${nodeId}` : null;
  const backTo = today ? "/" : virtual ? "/tests" : (chapterBack ?? `/learn/${nodeId}`);
  const backLabel = today
    ? t("backToHome")
    : virtual
      ? t("backToPractice")
      : chapterBack
        ? t("backToChapter")
        : t("backToTopic");
  const exit = () => (responses.length > 0 && !finished ? setLeaving(true) : navigate(backTo));

  if (set.error)
    return (
      <div className="focus">
        <FocusBar onClose={() => navigate(backTo)} />
        <ErrorState onRetry={() => void set.refetch()} />
      </div>
    );
  if (set.isPending || (!virtual && node.isPending) || (today && !todayPlan))
    return (
      <div className="focus" aria-busy="true">
        <FocusBar onClose={() => navigate(backTo)} />
        <div className="focus__body">
          <div className="skeleton skeleton--line" style={{ width: "35%" }} />
          <div className="skeleton skeleton--card" />
        </div>
      </div>
    );
  if (questions.length === 0)
    return (
      <div className="focus">
        <FocusBar onClose={() => navigate(backTo)} />
        <EmptyState icon={PencilLine} title={t("practiceTitle")}>
          <p>
            {today
              ? t("todayEmpty")
              : revision
                ? t("revisionEmpty")
                : retry
                  ? t("noMistakes")
                  : t("noPracticeYet")}
          </p>
        </EmptyState>
      </div>
    );

  if (finished)
    return (
      <Results
        title={titleOf({ titleNe: title.ne, titleEn: title.en }, locale)}
        questions={questions}
        responses={responses}
        backTo={backTo}
        backLabel={backLabel}
        onAgain={onAgain}
        nodeId={nodeId}
        searchParams={params}
        challenge={challenge}
      />
    );

  const question = questions[index];
  if (!question) return null;
  const last = index === questions.length - 1;

  return (
    <div className="focus">
      <FocusBar
        onClose={exit}
        title={shownTitle}
        progress={{ done: responses.length, total: questions.length }}
        timeLeft={timeLeft}
      />
      <div className="focus__body">
        {challenge ? (
          <div className="challenge-banner" role="status">
            <Trophy size={16} aria-hidden />
            <span>
              {t("challengeBanner", {
                score: challenge.score,
                max: challenge.max,
                pct: Math.round((challenge.score / challenge.max) * 100),
              })}
            </span>
          </div>
        ) : null}
        <p className="focus__count">
          {t("questionOf", { n: index + 1, total: questions.length })}
          {question.meta.marks ? (
            <span className="marks-pill">
              {t(question.meta.marks === 1 ? "mark1" : "marks", { n: question.meta.marks })}
            </span>
          ) : null}
          {question.difficulty ? (
            <span className={`level-pill level-pill--${question.difficulty}`}>
              {t(`level_${question.difficulty}`)}
            </span>
          ) : null}
        </p>
        {question.reason && question.reason !== "practice" ? (
          <p className="pick-reason">{t(`reason_${question.reason}`)}</p>
        ) : null}
        <QuestionCard
          key={question.versionId}
          question={question}
          seed={sessionId}
          onAnswered={(response) => {
            if (!started.current) {
              started.current = true;
              startSession({
                id: sessionId,
                kind: custom ? "custom" : today ? "today" : revision ? "revision" : retry ? "retry" : "topic",
                nodeId: virtual ? null : nodeId,
                title,
                startedAt: new Date().toISOString(),
              });
            }
            const full = {
              ...response,
              nodeId: question.nodeId ?? null,
              ...(question.difficulty ? { difficulty: question.difficulty } : {}),
            };
            recordResponse(sessionId, full);
            setResponses((rs) => [...rs.filter((r) => r.itemId !== full.itemId), full]);
          }}
          onNext={() => {
            window.scrollTo(0, 0);
            if (last) {
              finishSession(sessionId);
              setFinished(true);
            } else {
              setIndex(index + 1);
            }
          }}
          last={last}
        />
      </div>
      {leaving ? (
        <ConfirmSheet
          title={t("leavePractice")}
          text={t("leavePracticeText")}
          confirm={t("leave")}
          cancel={t("stay")}
          onConfirm={() => navigate(backTo)}
          onCancel={() => setLeaving(false)}
        />
      ) : null}
    </div>
  );
}

/** 12:05 from milliseconds. */
const clock = (ms: number) => {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

function FocusBar({
  onClose,
  title,
  progress,
  timeLeft = null,
}: {
  onClose: () => void;
  title?: string;
  progress?: { done: number; total: number };
  /** Milliseconds left in a timed test (D-133), or null when untimed. */
  timeLeft?: number | null;
}) {
  const { t } = useT();
  return (
    <header className="focus__bar">
      <div className="focus__bar-row">
        <button type="button" className="icon-button" onClick={onClose} aria-label={t("close")}>
          <X size={22} aria-hidden />
        </button>
        {title ? <span className="focus__bar-title">{title}</span> : null}
        {timeLeft !== null ? (
          <span
            className={`focus__timer${timeLeft < 60_000 ? " focus__timer--low" : ""}`}
            role="timer"
            aria-label={t("timeLeft", { time: clock(timeLeft) })}
          >
            {clock(timeLeft)}
          </span>
        ) : null}
      </div>
      {progress ? (
        <div
          className="segments"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={progress.total}
          aria-valuenow={progress.done}
          aria-label={t("questionOf", { n: progress.done, total: progress.total })}
        >
          {Array.from({ length: progress.total }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: segments are positions, not items.
            <span key={i} className={i < progress.done ? "is-done" : ""} />
          ))}
        </div>
      ) : null}
    </header>
  );
}

type Phase =
  | { kind: "answering" }
  | { kind: "checking" }
  | { kind: "checked"; result: CheckResult; answer: StudentAnswer }
  | { kind: "failed" };

function QuestionCard({
  question,
  seed,
  onAnswered,
  onNext,
  last,
}: {
  question: Question;
  seed: string;
  onAnswered: (r: Omit<PracticeResponse, "nodeId">) => void;
  onNext: () => void;
  last: boolean;
}) {
  const { t, locale } = useT();
  const written = question.questionType.startsWith("written_");
  const [phase, setPhase] = useState<Phase>({ kind: "answering" });
  const [choice, setChoice] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [ticks, setTicks] = useState<boolean[]>([]);
  const [selfSaved, setSelfSaved] = useState(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  const [readIn, setReadIn] = useState<Locale>(locale);
  useEffect(() => {
    setReadIn(locale);
  }, [locale]);
  const hasBoth = (question.body.ne?.length ?? 0) > 0 && (question.body.en?.length ?? 0) > 0;
  const { content, shown } = pick(question.body, readIn);
  const options = useMemo(
    () => fairOrder(question.body.options, `${seed}:${question.versionId}`),
    [question.body.options, question.versionId, seed],
  );

  const studentAnswer = (): StudentAnswer | null => {
    if (written) return { type: "written", reveal: true };
    if (question.questionType === "mcq") return choice ? { type: "mcq", choice } : null;
    if (!text.trim()) return null;
    return question.questionType === "numeric"
      ? { type: "numeric", value: text }
      : { type: "short_exact", text };
  };
  const answer = studentAnswer();

  const base = {
    id: uuidv7(),
    itemId: question.itemId,
    versionId: question.versionId,
    questionType: question.questionType,
    preview: { ne: firstParagraph(question.body.ne), en: firstParagraph(question.body.en) },
  };

  const submit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!answer || phase.kind === "checking" || phase.kind === "checked") return;
    setPhase({ kind: "checking" });
    try {
      const result = await api.check(question.versionId, answer);
      setPhase({ kind: "checked", result, answer });
      if ("scheme" in result.answer) setTicks(result.answer.scheme.map(() => false));
      if (!written) {
        onAnswered({
          ...base,
          score: result.score,
          maxScore: result.maxScore,
          marking: "auto",
          answeredAt: new Date().toISOString(),
        });
      }
    } catch {
      setPhase({ kind: "failed" });
    }
  };

  useEffect(() => {
    if (phase.kind === "checked" && (!written || selfSaved)) nextButton.current?.focus();
  }, [phase.kind, written, selfSaved]);

  // Keyboard flow for desktop/chromebook learners: 1–8 selects MCQ options, Enter advances after check.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (phase.kind === "answering" && question.questionType === "mcq") {
        const idx = Number.parseInt(e.key, 10) - 1;
        const opt = Number.isInteger(idx) && idx >= 0 ? options[idx] : undefined;
        if (opt) {
          e.preventDefault();
          setChoice(opt.id);
        } else if (e.key === "Enter" && choice) {
          e.preventDefault();
          void submit();
        }
      } else if (
        phase.kind === "checked" &&
        (!written || selfSaved) &&
        e.key === "Enter" &&
        tag !== "BUTTON" &&
        tag !== "A"
      ) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const checked = phase.kind === "checked" ? phase : null;
  const key = checked?.result.answer;
  const scheme = key && "scheme" in key ? key.scheme : null;
  const selfScore = scheme ? scheme.reduce((sum, s, i) => sum + (ticks[i] ? s.marks : 0), 0) : 0;

  return (
    <form className="question" onSubmit={submit}>
      {hasBoth ? (
        <fieldset className="lang-switch question__lang">
          <legend className="visually-hidden">{t("readIn")}</legend>
          {(["ne", "en"] as const).map((l) => (
            <button key={l} type="button" lang={l} aria-pressed={readIn === l} onClick={() => setReadIn(l)}>
              {l === "ne" ? "नेपाली" : "English"}
            </button>
          ))}
        </fieldset>
      ) : null}
      <div className="question__body">
        <BlocksView blocks={content ?? []} locale={shown} />
      </div>

      {question.questionType === "mcq" ? (
        <fieldset className="answers">
          <legend className="visually-hidden">{t("yourAnswer")}</legend>
          {options.map((o, i) => {
            const isChosen = choice === o.id;
            const isCorrect = key?.type === "mcq" && key.correct === o.id;
            const state = !checked
              ? isChosen
                ? "chosen"
                : ""
              : isCorrect
                ? "correct"
                : isChosen
                  ? "wrong"
                  : "dim";
            const why = key?.type === "mcq" && isChosen && !isCorrect ? key.whyWrong?.[o.id] : undefined;
            const option = pick(o, shown);
            return (
              <div key={o.id} className="answer-wrap">
                <label className={`answer ${state ? `answer--${state}` : ""}`}>
                  <input
                    type="radio"
                    className="visually-hidden"
                    name={`q-${question.versionId}`}
                    value={o.id}
                    checked={isChosen}
                    disabled={Boolean(checked) || phase.kind === "checking"}
                    onChange={() => setChoice(o.id)}
                  />
                  <span className="answer__letter" aria-hidden>
                    {state === "correct" ? (
                      <Check size={16} strokeWidth={3} />
                    ) : state === "wrong" ? (
                      <X size={16} strokeWidth={3} />
                    ) : (
                      LETTERS[shown][i]
                    )}
                  </span>
                  <span className="answer__text" lang={option.shown}>
                    <InlinesView inlines={option.content ?? []} />
                  </span>
                </label>
                {why ? (
                  <div className="why">
                    <span className="why__label">{t("whyWrong")}</span>
                    <BlocksView blocks={pick(why, shown).content ?? []} locale={shown} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </fieldset>
      ) : null}

      {question.questionType === "numeric" || question.questionType === "short_exact" ? (
        <label className="field">
          <span className="field__label">{t("yourAnswer")}</span>
          <input
            className={`answer-input${checked ? (checked.result.correct ? " is-correct" : " is-wrong") : ""}`}
            inputMode="text"
            // Typed answers take focus at once, so the keyboard is ready.
            // biome-ignore lint/a11y/noAutofocus: focus mode shows one question; the input is its only control.
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={question.questionType === "numeric" ? t("typeNumber") : t("typeAnswer")}
            value={text}
            readOnly={Boolean(checked)}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
      ) : null}

      {written && !checked ? (
        <div className="paper-note">
          <PencilLine size={22} aria-hidden />
          <p>{t("writeOnPaper")}</p>
        </div>
      ) : null}

      {phase.kind === "failed" ? (
        <p className="error" role="alert">
          {t("checkFailed")}
        </p>
      ) : null}

      {checked && key ? <Feedback result={checked.result} keyAnswer={key} locale={shown} /> : null}

      {scheme && key && "modelAnswer" in key ? (
        <section className="selfmark" aria-labelledby={`scheme-${question.versionId}`}>
          <h3 className="selfmark__title">{t("modelAnswer")}</h3>
          <BlocksView blocks={pick(key.modelAnswer, shown).content ?? []} locale={shown} />
          <h3 className="selfmark__title" id={`scheme-${question.versionId}`}>
            {t("markingScheme")}
          </h3>
          <p className="subtle">{t("tickSteps")}</p>
          <ul className="steps">
            {scheme.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: scheme steps are identified by their order.
              <li key={i}>
                <label className={`step${ticks[i] ? " is-ticked" : ""}`}>
                  <input
                    type="checkbox"
                    checked={ticks[i] ?? false}
                    disabled={selfSaved}
                    onChange={(e) => setTicks(ticks.map((v, j) => (j === i ? e.target.checked : v)))}
                  />
                  <span className="step__text">
                    <BlocksView blocks={pick(s.step, shown).content ?? []} locale={shown} />
                  </span>
                  <span className="marks-pill">{t(s.marks === 1 ? "mark1" : "marks", { n: s.marks })}</span>
                </label>
              </li>
            ))}
          </ul>
          {key.explanation ? (
            <BlocksView blocks={pick(key.explanation, shown).content ?? []} locale={shown} />
          ) : null}
          {selfSaved ? (
            <div className="row" style={{ alignItems: "center", gap: "var(--space-2)", flexWrap: "wrap" }}>
              <p className="self-badge">
                <CheckCircle2 size={16} aria-hidden /> {t("selfMarked")} ·{" "}
                {t("scoreOf", { score: selfScore, max: checked?.result.maxScore ?? 0 })}
              </p>
              <Button variant="ghost" onClick={() => setSelfSaved(false)}>
                {t("editMarks")}
              </Button>
            </div>
          ) : null}
        </section>
      ) : null}

      <div className="question__foot">
        <ReportButton versionId={question.versionId} />
      </div>

      <div className="action-bar">
        {!checked ? (
          <Button
            type="submit"
            variant="primary"
            block
            disabled={!answer || phase.kind === "checking"}
            icon={written ? Eye : undefined}
          >
            {written ? t("showModelAnswer") : t("check")}
          </Button>
        ) : written && !selfSaved ? (
          <Button
            variant="primary"
            block
            onClick={() => {
              setSelfSaved(true);
              onAnswered({
                ...base,
                score: selfScore,
                maxScore: checked.result.maxScore,
                marking: "self",
                answeredAt: new Date().toISOString(),
              });
            }}
          >
            {t("saveMarks", { score: selfScore, max: checked.result.maxScore })}
          </Button>
        ) : (
          <Button ref={nextButton} variant="primary" block onClick={onNext}>
            {last ? t("seeResults") : t("next")}
            <ArrowRight size={18} aria-hidden />
          </Button>
        )}
      </div>
    </form>
  );
}

function Feedback({
  result,
  keyAnswer,
  locale,
}: {
  result: CheckResult;
  keyAnswer: QuestionAnswer;
  locale: Locale;
}) {
  const { t } = useT();
  if (result.correct === null) return null;
  const explanation = keyAnswer.explanation ? pick(keyAnswer.explanation, locale).content : undefined;
  return (
    <section
      className={`feedback feedback--${result.correct ? "correct" : "wrong"}`}
      role="status"
      aria-live="polite"
    >
      <p className="feedback__title">
        {result.correct ? <CheckCircle2 size={22} aria-hidden /> : <XCircle size={22} aria-hidden />}
        {result.correct ? t("correctTitle") : t("incorrectTitle")}
      </p>
      {!result.correct && keyAnswer.type === "numeric" ? (
        <p className="feedback__answer">
          {t("correctAnswerIs", {
            answer: `${keyAnswer.value}${keyAnswer.unit ? ` ${keyAnswer.unit}` : ""}`,
          })}
        </p>
      ) : null}
      {!result.correct && keyAnswer.type === "short_exact" ? (
        <p className="feedback__answer">{t("acceptedAnswers", { answer: keyAnswer.accepted.join(" / ") })}</p>
      ) : null}
      {explanation?.length ? (
        <div className="feedback__explain">
          <span className="feedback__label">{t("explanation")}</span>
          <BlocksView blocks={explanation} locale={locale} />
        </div>
      ) : null}
    </section>
  );
}

/** Smart tests (D-138): how the learner did at each difficulty, and how many mistakes they fixed. */
function LevelBreakdown({ questions, responses }: { questions: Question[]; responses: PracticeResponse[] }) {
  const { t } = useT();
  const byItem = new Map(responses.map((r) => [r.itemId, r]));
  const rows = BANDS.map((band) => {
    const answered = questions.filter((q) => q.difficulty === band && byItem.has(q.itemId));
    const right = answered.filter((q) => {
      const r = byItem.get(q.itemId);
      return r ? r.score >= r.maxScore : false;
    }).length;
    return { band, right, total: answered.length };
  }).filter((r) => r.total > 0);
  const mistakes = questions.filter((q) => q.reason === "mistake" && byItem.has(q.itemId));
  const fixed = mistakes.filter((q) => {
    const r = byItem.get(q.itemId);
    return r ? r.score >= r.maxScore : false;
  }).length;
  if (rows.length === 0) return null;
  return (
    <section className="level-breakdown" aria-labelledby="by-level">
      <h2 id="by-level" className="section__title">
        {t("resultsByLevel")}
      </h2>
      <ul>
        {rows.map((r) => (
          <li key={r.band}>
            <span className={`level-pill level-pill--${r.band}`}>{t(`level_${r.band}`)}</span>
            <span className="level-breakdown__bar" aria-hidden>
              <span style={{ width: `${Math.round((100 * r.right) / r.total)}%` }} />
            </span>
            <span className="level-breakdown__text">
              {t("resultsLevelLine", { right: r.right, total: r.total })}
            </span>
          </li>
        ))}
      </ul>
      {mistakes.length > 0 ? (
        <p className="subtle">{t("resultsFixed", { n: fixed, total: mistakes.length })}</p>
      ) : null}
    </section>
  );
}

function Results({
  title,
  questions,
  responses,
  backTo,
  backLabel,
  onAgain,
  nodeId,
  searchParams,
  challenge,
}: {
  title: string;
  questions: Question[];
  responses: PracticeResponse[];
  backTo: string;
  backLabel: string;
  onAgain: () => void;
  nodeId: string;
  searchParams: URLSearchParams;
  challenge: QuizChallenge | null;
}) {
  const { t, locale } = useT();
  const { auto, self } = sessionScore(responses);
  const correct = responses.filter((r) => r.marking === "auto" && r.score === r.maxScore).length;
  const totalScore = auto.score + self.score;
  const totalMax = auto.max + self.max;
  const pct = totalMax > 0 ? totalScore / totalMax : 0;
  const message = pct >= 0.8 ? t("resultsGreat") : pct >= 0.5 ? t("resultsGood") : t("resultsLow");
  const hasMistakes = responses.some((r) => r.score < r.maxScore);
  const byItem = useMemo(() => new Map(responses.map((r) => [r.itemId, r])), [responses]);
  const outcome = challenge && totalMax > 0 ? evaluateChallenge(challenge, totalScore, totalMax) : null;
  const shareUrl =
    totalMax > 0
      ? buildChallengeUrl(window.location.origin, {
          nodeId,
          searchParams,
          score: totalScore,
          max: totalMax,
          title,
        })
      : null;

  return (
    <div className="focus">
      <div className="focus__body results">
        <p className="results__eyebrow">{title}</p>
        <h1 className="results__title">{t("resultsTitle")}</h1>
        {challenge && outcome ? (
          <div className={`challenge-outcome is-${outcome}`} role="status">
            <Trophy size={18} aria-hidden />
            <span>
              {t(
                outcome === "beat"
                  ? "challengeBeat"
                  : outcome === "tied"
                    ? "challengeTied"
                    : "challengeBehind",
                {
                  score: totalScore,
                  max: totalMax,
                  target: challenge.score,
                  targetMax: challenge.max,
                },
              )}
            </span>
          </div>
        ) : null}
        <div className="results__score">
          <ScoreRing
            value={pct}
            label={totalMax > 0 ? t("scoreOf", { score: totalScore, max: totalMax }) : ""}
          />
          <div className="results__numbers">
            {auto.count > 0 ? (
              <>
                <p className="results__big">{t("correctCount", { n: correct, total: auto.count })}</p>
                <p className="subtle">
                  {t("autoMarked")} · {t("scoreOf", { score: auto.score, max: auto.max })}
                </p>
              </>
            ) : null}
            {self.count > 0 ? (
              <p className="self-badge">
                <PencilLine size={16} aria-hidden /> {t("selfMarked")} ·{" "}
                {t("scoreOf", { score: self.score, max: self.max })}
              </p>
            ) : null}
          </div>
        </div>
        <p className="results__message">{message}</p>
        <LevelBreakdown questions={questions} responses={responses} />

        <h2 className="section__title">{t("reviewAnswers")}</h2>
        <ol className="review-list">
          {questions.map((q, i) => {
            const r = byItem.get(q.itemId);
            const ok = r ? r.score === r.maxScore : false;
            // Partial credit (common in written answers) is shown apart from a complete miss.
            const partial = r ? r.score > 0 && r.score < r.maxScore : false;
            const markClass = !r ? "" : ok ? "is-ok" : partial ? "is-partial" : "is-wrong";
            const preview = pick({ ne: firstParagraph(q.body.ne), en: firstParagraph(q.body.en) }, locale);
            return (
              <li key={q.versionId} className="review-list__item">
                <span className={`review-list__mark ${markClass}`} aria-hidden>
                  {!r ? (
                    i + 1
                  ) : ok ? (
                    <Check size={14} strokeWidth={3} />
                  ) : partial ? (
                    <Minus size={14} strokeWidth={3} />
                  ) : (
                    <X size={14} strokeWidth={3} />
                  )}
                </span>
                <span className="review-list__text" lang={preview.shown}>
                  <InlinesView inlines={preview.content ?? []} />
                </span>
                {r ? (
                  <span className="review-list__score">
                    {t("scoreOf", { score: r.score, max: r.maxScore })}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="results__actions">
          {shareUrl ? (
            <ShareButton
              title={title}
              text={t("challengeShareText", { score: totalScore, max: totalMax, title })}
              url={shareUrl}
              label={t("challengeFriendBtn")}
              variant="button"
            />
          ) : null}
          {hasMistakes ? (
            <Link to="/practice/mistakes" className="button button--primary button--block">
              <RotateCcw size={18} aria-hidden /> {t("practiceMistakes")}
            </Link>
          ) : null}
          <Button block onClick={onAgain}>
            {t("practiceAgain")}
          </Button>
          <Link to={backTo} className="button button--ghost button--block">
            {backLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
