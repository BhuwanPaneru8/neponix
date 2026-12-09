import "../lib/strings/load-pages.js";
import "katex/dist/katex.min.css";
import type {
  Locale,
  MockGradedItem,
  MockQuestion,
  PublicMockDetail,
  StudentAnswer,
  SubmitMockAnswer,
  SubmitMockResult,
} from "@elearning/contracts";
import { seeGradeEstimate } from "@elearning/contracts/mastery";
import { BlocksView, InlinesView } from "@elearning/renderer";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  EyeOff,
  FileCheck2,
  ListOrdered,
  Minus,
  PencilLine,
  RotateCcw,
  Save,
  Send,
  X,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ConfirmSheet } from "../components/ConfirmSheet.js";
import { ShareButton } from "../components/ShareButton.js";
import { Button, EmptyState, ErrorState, ScoreRing } from "../components/ui.js";
import { api } from "../lib/api.js";
import { firstParagraph, pick } from "../lib/content.js";
import { useOutline } from "../lib/data.js";
import { formatNumber, titleOf, useT } from "../lib/i18n.js";
import {
  clearMockAttempt,
  loadMockAttempt,
  type MockAttempt,
  saveMockAttempt,
  secondsLeft,
} from "../lib/mock-attempt.js";
import { fairOrder } from "../lib/options.js";
import { topicsInOrder } from "../lib/outline.js";
import { finishSession, recordResponse, startSession } from "../lib/practice.js";
import { usePageMeta } from "../lib/title.js";
import { uuidv7 } from "../lib/uuid.js";

const LETTERS: Record<Locale, string[]> = {
  ne: ["क", "ख", "ग", "घ", "ङ", "च", "छ", "ज"],
  en: ["A", "B", "C", "D", "E", "F", "G", "H"],
};

function formatClock(totalSeconds: number, locale: Locale): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  const pad = (v: number) => formatNumber(v, locale).padStart(2, locale === "ne" ? "०" : "0");
  return h > 0 ? `${formatNumber(h, locale)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/**
 * Timed SEE Mock Exam Runner (P-08, SR-5):
 * 1. Intro brief -> 2. Timed exam with zero answer keys -> 3. Atomic full-paper submission ->
 * 4. SEE grade estimate, topic breakdown, and post-submit written marking scheme self-grading.
 */
export function MockRunner() {
  const { id = "" } = useParams();
  const { t, locale, n } = useT();
  const navigate = useNavigate();
  usePageMeta({ title: t("examsTitle"), noindex: true });

  const paper = useQuery({
    queryKey: ["mock-paper", id],
    queryFn: ({ signal }) => api.mock(id, signal),
    staleTime: 5 * 60_000,
  });

  if (paper.error) {
    return (
      <div className="focus">
        <header className="focus__bar">
          <button
            type="button"
            className="icon-button"
            onClick={() => navigate("/tests")}
            aria-label={t("close")}
          >
            <X size={22} aria-hidden />
          </button>
        </header>
        <ErrorState onRetry={() => void paper.refetch()} />
      </div>
    );
  }
  if (paper.isPending) {
    return (
      <div className="focus" aria-busy="true">
        <header className="focus__bar">
          <button
            type="button"
            className="icon-button"
            onClick={() => navigate("/tests")}
            aria-label={t("close")}
          >
            <X size={22} aria-hidden />
          </button>
        </header>
        <div className="focus__body">
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--card" />
        </div>
      </div>
    );
  }
  const detail = paper.data;
  if (!detail || detail.questions.length === 0) {
    return (
      <div className="focus">
        <header className="focus__bar">
          <button
            type="button"
            className="icon-button"
            onClick={() => navigate("/tests")}
            aria-label={t("close")}
          >
            <X size={22} aria-hidden />
          </button>
        </header>
        <EmptyState icon={FileCheck2} title={t("mockExamsTitle")}>
          <p>{t("noPracticeYet")}</p>
        </EmptyState>
      </div>
    );
  }

  return <MockExamSession key={detail.id} mock={detail} locale={locale} n={n} />;
}

function MockExamSession({
  mock,
  locale,
  n,
}: {
  mock: PublicMockDetail;
  locale: Locale;
  n: (value: number) => string;
}) {
  const { t } = useT();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<"intro" | "running" | "submitting" | "results">("intro");
  const [index, setIndex] = useState(0);
  const [readIn, setReadIn] = useState<Locale>(locale);
  const [mcqChoices, setMcqChoices] = useState<Record<string, string>>({});
  const [textInputs, setTextInputs] = useState<Record<string, string>>({});
  const [writtenDone, setWrittenDone] = useState<Record<string, boolean>>({});
  // An attempt left unfinished on this phone (closed app, reload, lost connection) can be resumed.
  const [saved, setSaved] = useState(() => loadMockAttempt(mock.id));
  const [startedAtIso, setStartedAtIso] = useState<string | null>(null);
  const [endsAt, setEndsAt] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [leaving, setLeaving] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [result, setResult] = useState<SubmitMockResult | null>(null);
  const [sessionId, setSessionId] = useState(uuidv7);

  useEffect(() => {
    setReadIn(locale);
  }, [locale]);

  // Wall-clock timer (D-069): phones slow background timers down, so time is read from the
  // clock, never counted in ticks; coming back to the app shows the true time left.
  useEffect(() => {
    if (phase !== "running") return;
    const tick = () => setNow(Date.now());
    const id = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [phase]);

  // Save the attempt as the learner goes.
  useEffect(() => {
    if (phase !== "running" || !startedAtIso || !endsAt) return;
    saveMockAttempt({
      mockId: mock.id,
      sessionId,
      startedAt: startedAtIso,
      endsAt,
      index,
      mcqChoices,
      textInputs,
      writtenDone,
    });
  }, [phase, mock.id, sessionId, startedAtIso, endsAt, index, mcqChoices, textInputs, writtenDone]);

  const begin = () => {
    const start = Date.now();
    setStartedAtIso(new Date(start).toISOString());
    setEndsAt(new Date(start + mock.durationMin * 60_000).toISOString());
    setNow(start);
    setPhase("running");
  };
  const resume = (attempt: MockAttempt) => {
    setSessionId(attempt.sessionId);
    setStartedAtIso(attempt.startedAt);
    setEndsAt(attempt.endsAt);
    setIndex(Math.min(attempt.index, mock.questions.length - 1));
    setMcqChoices(attempt.mcqChoices);
    setTextInputs(attempt.textInputs);
    setWrittenDone(attempt.writtenDone);
    setNow(Date.now());
    setPhase("running");
  };
  const startAgain = () => {
    clearMockAttempt(mock.id);
    setSaved(null);
  };

  const questions = mock.questions;
  const question = questions[index];
  const isAnswered = (q: MockQuestion) => {
    if (q.questionType === "mcq") return Boolean(mcqChoices[q.versionId]);
    if (q.questionType === "numeric" || q.questionType === "short_exact") {
      return Boolean(textInputs[q.versionId]?.trim());
    }
    return Boolean(writtenDone[q.versionId]);
  };
  const answeredCount = questions.filter(isAnswered).length;
  const remainingSec = endsAt ? secondsLeft(endsAt, now) : mock.durationMin * 60;
  const timeUp = remainingSec === 0;

  const submitPaper = async () => {
    setConfirmSubmit(false);
    setSubmitError(false);
    setPhase("submitting");
    const answers: SubmitMockAnswer[] = [];
    for (const q of questions) {
      let answer: StudentAnswer | null = null;
      if (q.questionType === "mcq" && mcqChoices[q.versionId]) {
        answer = { type: "mcq", choice: mcqChoices[q.versionId] as string };
      } else if (q.questionType === "numeric" && textInputs[q.versionId]?.trim()) {
        answer = { type: "numeric", value: textInputs[q.versionId] as string };
      } else if (q.questionType === "short_exact" && textInputs[q.versionId]?.trim()) {
        answer = { type: "short_exact", text: textInputs[q.versionId] as string };
      }
      if (answer) answers.push({ versionId: q.versionId, answer });
    }
    try {
      const graded = await api.submitMock(mock.id, answers);
      const started = startedAtIso ?? new Date().toISOString();
      const answeredAt = new Date().toISOString();
      startSession({
        id: sessionId,
        kind: "mock",
        nodeId: null,
        mockPaperId: mock.id,
        durationSec: Math.min(mock.durationMin * 60, Math.round((Date.now() - Date.parse(started)) / 1000)),
        title: { ne: mock.titleNe, en: mock.titleEn },
        startedAt: started,
      });
      const qByItem = new Map(questions.map((q) => [q.itemId, q]));
      for (const item of graded.items) {
        const q = qByItem.get(item.itemId);
        recordResponse(sessionId, {
          id: uuidv7(),
          itemId: item.itemId,
          versionId: item.versionId,
          questionType: item.questionType,
          score: item.score,
          maxScore: item.maxScore,
          marking: item.questionType.startsWith("written_") ? "self" : "auto",
          answeredAt,
          preview: { ne: firstParagraph(q?.body.ne), en: firstParagraph(q?.body.en) },
          nodeId: item.nodeId,
        });
      }
      finishSession(sessionId);
      clearMockAttempt(mock.id);
      setResult(graded);
      setPhase("results");
      window.scrollTo(0, 0);
    } catch {
      setSubmitError(true);
      setPhase("running");
    }
  };

  if (phase === "intro") {
    return (
      <div className="focus">
        <header className="focus__bar">
          <button
            type="button"
            className="icon-button"
            onClick={() => navigate("/tests")}
            aria-label={t("close")}
          >
            <X size={22} aria-hidden />
          </button>
        </header>
        <div className="focus__body">
          <section className="mock-brief">
            <span className="mock-card__eyebrow">{mock.examName}</span>
            <h1 className="page-title">{titleOf(mock, locale)}</h1>
            <p className="mock-brief__stats">
              <span>
                <Clock size={16} aria-hidden /> {t("mockDurationMin", { n: mock.durationMin })}
              </span>
              <span>{t("marks", { n: mock.totalMarks })}</span>
              <span>{t("mockQuestionsCount", { n: mock.questionCount })}</span>
            </p>
            {saved ? (
              <div className="mock-resume" role="status">
                <p className="mock-resume__title">{t("mockResumeTitle")}</p>
                <p className="mock-resume__text">
                  {secondsLeft(saved.endsAt) > 0
                    ? t("mockResumeTime", { time: formatClock(secondsLeft(saved.endsAt), locale) })
                    : t("mockResumeTimeUp")}
                </p>
                <div className="mock-resume__actions">
                  <Button variant="primary" onClick={() => resume(saved)}>
                    {t("mockResume")} <ArrowRight size={18} aria-hidden />
                  </Button>
                  <Button onClick={startAgain}>{t("mockStartAgain")}</Button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="mock-brief__rules-title">{t("mockRulesTitle")}</h2>
                <ul className="mock-rules">
                  {(
                    [
                      [Clock, "mockRuleTimer"],
                      [ListOrdered, "mockRuleMove"],
                      [Save, "mockRuleSaved"],
                      [EyeOff, "mockIntroNote"],
                    ] as const
                  ).map(([Icon, key]) => (
                    <li key={key}>
                      <Icon size={18} aria-hidden />
                      <span>{t(key)}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="primary" block onClick={begin}>
                  {t("mockBegin")} <ArrowRight size={18} aria-hidden />
                </Button>
              </>
            )}
          </section>
        </div>
      </div>
    );
  }

  if (phase === "results" && result) {
    return <MockResults mock={mock} questions={questions} result={result} sessionId={sessionId} />;
  }

  if (!question) return null;
  const hasBoth = (question.body.ne?.length ?? 0) > 0 && (question.body.en?.length ?? 0) > 0;
  const { content, shown } = pick(question.body, readIn);
  const written = question.questionType.startsWith("written_");
  const last = index === questions.length - 1;

  return (
    <div className="focus">
      <header className="focus__bar">
        <div className="focus__bar-row">
          <button
            type="button"
            className="icon-button"
            onClick={() => setLeaving(true)}
            aria-label={t("close")}
          >
            <X size={22} aria-hidden />
          </button>
          <span className="focus__bar-title">{titleOf(mock, locale)}</span>
          <span
            className={`mock-timer${remainingSec <= 600 ? " is-low" : ""}`}
            role="timer"
            aria-label={t("mockTimeLeft")}
          >
            <Clock size={15} aria-hidden /> {formatClock(remainingSec, locale)}
          </span>
        </div>
      </header>

      <div className="focus__body">
        <nav className="mock-nav" aria-label={t("reviewAnswers")}>
          {questions.map((q, i) => (
            <button
              key={q.versionId}
              type="button"
              className={`mock-nav__btn${i === index ? " is-current" : ""}${isAnswered(q) ? " is-answered" : ""}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => setIndex(i)}
            >
              {n(i + 1)}
            </button>
          ))}
        </nav>

        {timeUp ? (
          <p className="error" role="alert" style={{ marginBottom: "var(--space-4)" }}>
            {t("mockTimeUp")}
          </p>
        ) : null}
        {submitError ? (
          <p className="error" role="alert" style={{ marginBottom: "var(--space-4)" }}>
            {t("mockSubmitFailed")}
          </p>
        ) : null}

        <p className="focus__count">
          <span>
            {question.section} · {t("questionOf", { n: index + 1, total: questions.length })}
          </span>
          {question.meta.marks ? (
            <span className="marks-pill">
              {t(question.meta.marks === 1 ? "mark1" : "marks", { n: question.meta.marks })}
            </span>
          ) : null}
        </p>

        <div className="question">
          {hasBoth ? (
            <fieldset className="lang-switch question__lang">
              <legend className="visually-hidden">{t("readIn")}</legend>
              {(["ne", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={readIn === l}
                  onClick={() => setReadIn(l)}
                >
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
              {fairOrder(question.body.options, `${sessionId}:${question.versionId}`).map((o, i) => {
                const isChosen = mcqChoices[question.versionId] === o.id;
                const option = pick(o, shown);
                return (
                  <label key={o.id} className={`answer${isChosen ? " answer--chosen" : ""}`}>
                    <input
                      type="radio"
                      className="visually-hidden"
                      name={`mock-q-${question.versionId}`}
                      value={o.id}
                      checked={isChosen}
                      disabled={timeUp || phase === "submitting"}
                      onChange={() => setMcqChoices((prev) => ({ ...prev, [question.versionId]: o.id }))}
                    />
                    <span className="answer__letter" aria-hidden>
                      {LETTERS[shown][i]}
                    </span>
                    <span className="answer__text" lang={option.shown}>
                      <InlinesView inlines={option.content ?? []} />
                    </span>
                  </label>
                );
              })}
            </fieldset>
          ) : null}

          {question.questionType === "numeric" || question.questionType === "short_exact" ? (
            <label className="field">
              <span className="field__label">{t("yourAnswer")}</span>
              <input
                className="answer-input"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={question.questionType === "numeric" ? t("typeNumber") : t("typeAnswer")}
                value={textInputs[question.versionId] ?? ""}
                readOnly={timeUp || phase === "submitting"}
                onChange={(e) => setTextInputs((prev) => ({ ...prev, [question.versionId]: e.target.value }))}
              />
            </label>
          ) : null}

          {written ? (
            <div className="stack">
              <div className="paper-note">
                <PencilLine size={22} aria-hidden />
                <p>{t("writeOnPaper")}</p>
              </div>
              <label className={`step${writtenDone[question.versionId] ? " is-ticked" : ""}`}>
                <input
                  type="checkbox"
                  checked={writtenDone[question.versionId] ?? false}
                  disabled={timeUp || phase === "submitting"}
                  onChange={(e) =>
                    setWrittenDone((prev) => ({ ...prev, [question.versionId]: e.target.checked }))
                  }
                />
                <span className="step__text">{t("mockWrittenDone")}</span>
              </label>
            </div>
          ) : null}
        </div>
      </div>

      <div className="action-bar">
        <div className="mock-actions">
          <Button
            variant="ghost"
            disabled={index === 0 || phase === "submitting"}
            icon={ArrowLeft}
            onClick={() => {
              window.scrollTo(0, 0);
              setIndex(index - 1);
            }}
          >
            {t("mockPrevious")}
          </Button>
          {!last ? (
            <Button
              variant="secondary"
              disabled={phase === "submitting"}
              onClick={() => {
                window.scrollTo(0, 0);
                setIndex(index + 1);
              }}
            >
              {t("next")} <ArrowRight size={18} aria-hidden />
            </Button>
          ) : null}
          <Button
            variant="primary"
            icon={Send}
            disabled={phase === "submitting"}
            onClick={() => setConfirmSubmit(true)}
          >
            {t("mockSubmit")}
          </Button>
        </div>
      </div>

      {leaving ? (
        <ConfirmSheet
          title={t("leavePractice")}
          text={`${t("mockAnsweredOf", { n: answeredCount, total: questions.length })} ${t("mockLeaveSaved")}`}
          confirm={t("leave")}
          cancel={t("stay")}
          onConfirm={() => navigate("/tests")}
          onCancel={() => setLeaving(false)}
        />
      ) : null}

      {confirmSubmit ? (
        <ConfirmSheet
          title={t("mockSubmitTitle")}
          text={t("mockAnsweredOf", { n: answeredCount, total: questions.length })}
          confirm={t("mockSubmit")}
          cancel={t("stay")}
          onConfirm={() => void submitPaper()}
          onCancel={() => setConfirmSubmit(false)}
        />
      ) : null}
    </div>
  );
}

function MockResults({
  mock,
  questions,
  result,
  sessionId,
}: {
  mock: PublicMockDetail;
  questions: MockQuestion[];
  result: SubmitMockResult;
  sessionId: string;
}) {
  const { t, locale, n } = useT();
  const { outline } = useOutline();
  const [ticksByVersion, setTicksByVersion] = useState<Record<string, boolean[]>>(() => {
    const init: Record<string, boolean[]> = {};
    for (const item of result.items) {
      if ("scheme" in item.answer) init[item.versionId] = item.answer.scheme.map(() => false);
    }
    return init;
  });

  const itemByVersion = useMemo(
    () => new Map<string, MockGradedItem>(result.items.map((it) => [it.versionId, it])),
    [result.items],
  );
  const questionByVersion = useMemo(() => new Map(questions.map((q) => [q.versionId, q])), [questions]);
  const topicRefs = useMemo(
    () => new Map(topicsInOrder(outline.data?.subjects ?? []).map((ref) => [ref.topic.id, ref])),
    [outline.data],
  );

  const selfScore = result.items.reduce((sum, item) => {
    if (!("scheme" in item.answer)) return sum;
    const ticks = ticksByVersion[item.versionId] ?? [];
    return sum + item.answer.scheme.reduce((s, step, i) => s + (ticks[i] ? step.marks : 0), 0);
  }, 0);

  const combinedScore = result.autoScore + selfScore;
  const pct = result.totalMarks > 0 ? combinedScore / result.totalMarks : 0;
  const grade = seeGradeEstimate(pct);

  const toggleSchemeStep = (item: MockGradedItem, stepIndex: number, checked: boolean) => {
    if (!("scheme" in item.answer)) return;
    const prev = ticksByVersion[item.versionId] ?? item.answer.scheme.map(() => false);
    const next = prev.map((v, i) => (i === stepIndex ? checked : v));
    setTicksByVersion((all) => ({ ...all, [item.versionId]: next }));
    const updatedScore = item.answer.scheme.reduce((s, st, i) => s + (next[i] ? st.marks : 0), 0);
    const q = questionByVersion.get(item.versionId);
    recordResponse(sessionId, {
      id: uuidv7(),
      itemId: item.itemId,
      versionId: item.versionId,
      questionType: item.questionType,
      score: updatedScore,
      maxScore: item.maxScore,
      marking: "self",
      answeredAt: new Date().toISOString(),
      preview: { ne: firstParagraph(q?.body.ne), en: firstParagraph(q?.body.en) },
      nodeId: item.nodeId,
    });
  };

  // Topic breakdown computed live so ticking written schemes updates topic percentages too.
  const topicBreakdown = useMemo(() => {
    const map = new Map<string, { score: number; max: number }>();
    for (const item of result.items) {
      if (!item.nodeId) continue;
      const ticks = ticksByVersion[item.versionId] ?? [];
      const itemScore =
        "scheme" in item.answer
          ? item.answer.scheme.reduce((s, st, i) => s + (ticks[i] ? st.marks : 0), 0)
          : item.score;
      const cur = map.get(item.nodeId) ?? { score: 0, max: 0 };
      map.set(item.nodeId, { score: cur.score + itemScore, max: cur.max + item.maxScore });
    }
    return [...map.entries()];
  }, [result.items, ticksByVersion]);

  const hasMistakes = result.items.some((item) => {
    if ("scheme" in item.answer) {
      const ticks = ticksByVersion[item.versionId] ?? [];
      const s = item.answer.scheme.reduce((acc, st, i) => acc + (ticks[i] ? st.marks : 0), 0);
      return s < item.maxScore;
    }
    return item.score < item.maxScore;
  });

  return (
    <div className="focus">
      <div className="focus__body results">
        <p className="results__eyebrow">{titleOf(mock, locale)}</p>
        <h1 className="results__title">{t("mockResultsTitle")}</h1>
        <div className="results__score">
          <ScoreRing
            value={pct}
            label={
              result.totalMarks > 0 ? t("scoreOf", { score: combinedScore, max: result.totalMarks }) : ""
            }
          />
          <div className="results__numbers">
            <div className="mock-grade">
              <strong>{t("mockGradeEstimate", { grade })}</strong>
              {result.selfMax > 0 ? <span className="subtle">{t("mockGradeCaveat")}</span> : null}
            </div>
            {result.autoMax > 0 ? (
              <p className="subtle">
                {t("autoMarked")} · {t("scoreOf", { score: result.autoScore, max: result.autoMax })}
              </p>
            ) : null}
            {result.selfMax > 0 ? (
              <p className="self-badge">
                <PencilLine size={16} aria-hidden /> {t("selfMarked")} ·{" "}
                {t("scoreOf", { score: selfScore, max: result.selfMax })}
              </p>
            ) : null}
          </div>
        </div>

        {result.selfMax > 0 ? <p className="results__message">{t("mockSelfMarkPrompt")}</p> : null}

        {topicBreakdown.length > 0 ? (
          <section className="section">
            <h2 className="section__title">{t("mockTopicBreakdown")}</h2>
            <ul className="progress-list">
              {topicBreakdown.map(([nodeId, tot]) => {
                const ref = topicRefs.get(nodeId);
                const status =
                  tot.max > 0 && tot.score / tot.max >= 0.8
                    ? "strong"
                    : tot.max > 0 && tot.score / tot.max >= 0.6
                      ? "building"
                      : "weak";
                return (
                  <li key={nodeId} className="progress-row">
                    <div className="progress-row__main">
                      <span className="progress-row__title">
                        {ref ? titleOf(ref.topic, locale) : t("topic1", { n: 1 })}
                      </span>
                      <span className="progress-row__meta">
                        {t("scoreOf", { score: tot.score, max: tot.max })}
                      </span>
                    </div>
                    <span className={`mastery-pill mastery-pill--${status}`}>
                      {n(tot.max > 0 ? Math.round((tot.score / tot.max) * 100) : 0)}%
                    </span>
                    <Link to={`/practice/${nodeId}`} className="button button--ghost progress-row__cta">
                      {t("practiceTopic")}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <section className="section">
          <h2 className="section__title">{t("mockReviewPaper")}</h2>
          <div className="stack">
            {questions.map((q, i) => {
              const graded = itemByVersion.get(q.versionId);
              if (!graded) return null;
              const writtenAnswer = "scheme" in graded.answer ? graded.answer : null;
              const ticks = ticksByVersion[q.versionId] ?? [];
              const qScore = writtenAnswer
                ? writtenAnswer.scheme.reduce((s, st, j) => s + (ticks[j] ? st.marks : 0), 0)
                : graded.score;
              const ok = qScore === graded.maxScore;
              const partial = qScore > 0 && qScore < graded.maxScore;
              const markClass = ok ? "is-ok" : partial ? "is-partial" : "is-wrong";
              const body = pick(q.body, locale);

              return (
                <article key={q.versionId} className="mock-review-card">
                  <header className="mock-review-card__head">
                    <span className={`review-list__mark ${markClass}`} aria-hidden>
                      {ok ? (
                        <Check size={14} strokeWidth={3} />
                      ) : partial ? (
                        <Minus size={14} strokeWidth={3} />
                      ) : (
                        <X size={14} strokeWidth={3} />
                      )}
                    </span>
                    <span className="grow">
                      <strong>
                        {q.section} · {t("questionOf", { n: i + 1, total: questions.length })}
                      </strong>
                    </span>
                    <span className="review-list__score">
                      {t("scoreOf", { score: qScore, max: graded.maxScore })}
                    </span>
                  </header>

                  <div lang={body.shown}>
                    <BlocksView blocks={body.content ?? []} locale={body.shown} />
                  </div>

                  {!writtenAnswer ? (
                    <div className={`feedback feedback--${graded.correct ? "correct" : "wrong"}`}>
                      <p className="feedback__title">
                        {graded.correct ? (
                          <CheckCircle2 size={18} aria-hidden />
                        ) : (
                          <XCircle size={18} aria-hidden />
                        )}
                        {graded.correct ? t("correctTitle") : t("incorrectTitle")}
                      </p>
                      {!graded.correct && graded.answer.type === "numeric" ? (
                        <p className="feedback__answer">
                          {t("correctAnswerIs", {
                            answer: `${graded.answer.value}${graded.answer.unit ? ` ${graded.answer.unit}` : ""}`,
                          })}
                        </p>
                      ) : null}
                      {!graded.correct && graded.answer.type === "short_exact" ? (
                        <p className="feedback__answer">
                          {t("acceptedAnswers", { answer: graded.answer.accepted.join(" / ") })}
                        </p>
                      ) : null}
                      {graded.answer.explanation ? (
                        <div className="feedback__explain">
                          <BlocksView
                            blocks={pick(graded.answer.explanation, body.shown).content ?? []}
                            locale={body.shown}
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <div className="selfmark">
                      <h3 className="selfmark__title">{t("modelAnswer")}</h3>
                      <BlocksView
                        blocks={pick(writtenAnswer.modelAnswer, body.shown).content ?? []}
                        locale={body.shown}
                      />
                      <h3 className="selfmark__title">{t("markingScheme")}</h3>
                      <ul className="steps">
                        {writtenAnswer.scheme.map((step, stepIndex) => (
                          // biome-ignore lint/suspicious/noArrayIndexKey: scheme steps are positional.
                          <li key={stepIndex}>
                            <label className={`step${ticks[stepIndex] ? " is-ticked" : ""}`}>
                              <input
                                type="checkbox"
                                checked={ticks[stepIndex] ?? false}
                                onChange={(e) => toggleSchemeStep(graded, stepIndex, e.target.checked)}
                              />
                              <span className="step__text">
                                <BlocksView
                                  blocks={pick(step.step, body.shown).content ?? []}
                                  locale={body.shown}
                                />
                              </span>
                              <span className="marks-pill">
                                {t(step.marks === 1 ? "mark1" : "marks", { n: step.marks })}
                              </span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <div className="results__actions">
          <ShareButton
            title={titleOf(mock, locale)}
            text={`I scored ${combinedScore}/${result.totalMarks} (${pct}%, Grade ${grade}) on "${titleOf(mock, locale)}" on Neponix!`}
            url={`${window.location.origin}/exams`}
            variant="button"
          />
          {hasMistakes ? (
            <Link to="/practice/mistakes" className="button button--primary button--block">
              <RotateCcw size={18} aria-hidden /> {t("practiceMistakes")}
            </Link>
          ) : null}
          <Link to="/tests" className="button button--ghost button--block">
            {t("backToPractice")}
          </Link>
        </div>
      </div>
    </div>
  );
}
