import type { ItemBody, LocalizedBlocks, QuestionAnswer, QuestionType } from "@elearning/contracts";
import {
  blocksToParagraphs,
  paragraphsToBlocks,
  parseInlineText,
  serializeInlines,
} from "@elearning/contracts";
import { useRef, useState } from "react";
import { Field } from "../components/ui.js";

type Lang = "ne" | "en";

/** Paragraph text area for one language of a LocalizedBlocks value. */
function LocalizedText({
  label,
  value,
  lang,
  onChange,
  rows = 3,
}: {
  label: string;
  value: LocalizedBlocks | undefined;
  lang: Lang;
  onChange: (v: LocalizedBlocks) => void;
  rows?: number;
}) {
  const [text, setText] = useState(() => blocksToParagraphs(value?.[lang]));
  return (
    <Field label={label} hint="Maths between dollar signs. Separate paragraphs with a blank line.">
      <textarea
        lang={lang}
        rows={rows}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange({ ...value, [lang]: paragraphsToBlocks(e.target.value) });
        }}
      />
    </Field>
  );
}

export function emptyAnswer(type: QuestionType): QuestionAnswer {
  switch (type) {
    case "mcq":
      return { type, correct: "a" };
    case "numeric":
      return { type, value: 0, tolerance: 0 };
    case "short_exact":
      return { type, accepted: [], caseSensitive: false };
    default:
      return { type, modelAnswer: {}, scheme: [{ step: {}, marks: 1 }] };
  }
}

const OPTION_IDS = ["a", "b", "c", "d", "e", "f"];

/**
 * Edits the hidden answer key for each question type, plus MCQ options (which live in the body).
 * Editing is per language; switching language remounts the fields (keyed by `lang`).
 */
export function AnswerEditor({
  questionType,
  answer,
  body,
  lang,
  onAnswer,
  onBody,
}: {
  questionType: QuestionType;
  answer: QuestionAnswer | null;
  body: ItemBody;
  lang: Lang;
  onAnswer: (a: QuestionAnswer) => void;
  onBody: (b: ItemBody) => void;
}) {
  const a = answer ?? emptyAnswer(questionType);
  const nextStepId = useRef(1);
  const stepIdsRef = useRef<number[]>([]);
  if ("scheme" in a) {
    while (stepIdsRef.current.length < a.scheme.length) {
      stepIdsRef.current.push(nextStepId.current++);
    }
    if (stepIdsRef.current.length > a.scheme.length) {
      stepIdsRef.current.length = a.scheme.length;
    }
  }

  return (
    <div className="stack">
      {a.type === "mcq" ? (
        <>
          <fieldset className="stack">
            <legend>Options (select the correct one)</legend>
            {(body.options ?? []).map((opt, i) => (
              <div className="row" key={opt.id}>
                <input
                  type="radio"
                  name="correct"
                  aria-label={`Option ${opt.id} is correct`}
                  checked={answer?.type === "mcq" && answer.correct === opt.id}
                  onChange={() => onAnswer({ ...a, correct: opt.id })}
                />
                <strong>{opt.id}.</strong>
                <OptionText
                  key={`${opt.id}-${lang}`}
                  lang={lang}
                  initial={serializeInlines(opt[lang] ?? [])}
                  onText={(t) => {
                    const options = [...(body.options ?? [])];
                    options[i] = { ...opt, [lang]: parseInlineText(t) };
                    onBody({ ...body, options });
                  }}
                />
                <button
                  className="btn btn--sm btn--danger-ghost"
                  type="button"
                  aria-label={`Remove option ${opt.id}`}
                  onClick={() =>
                    onBody({ ...body, options: (body.options ?? []).filter((o) => o.id !== opt.id) })
                  }
                >
                  ✕
                </button>
              </div>
            ))}
            {(body.options?.length ?? 0) < OPTION_IDS.length ? (
              <button
                className="btn btn--sm"
                type="button"
                onClick={() => {
                  const used = new Set((body.options ?? []).map((o) => o.id));
                  const id = OPTION_IDS.find((x) => !used.has(x)) ?? "z";
                  onBody({ ...body, options: [...(body.options ?? []), { id }] });
                }}
              >
                Add option
              </button>
            ) : null}
          </fieldset>
          {(body.options ?? [])
            .filter((o) => o.id !== a.correct)
            .map((o) => (
              <LocalizedText
                key={`why-${o.id}-${lang}`}
                label={`Why option ${o.id} is wrong`}
                lang={lang}
                rows={2}
                value={a.whyWrong?.[o.id]}
                onChange={(v) => onAnswer({ ...a, whyWrong: { ...a.whyWrong, [o.id]: v } })}
              />
            ))}
        </>
      ) : null}

      {a.type === "numeric" ? (
        <div className="row">
          <Field label="Correct value">
            <input
              type="number"
              step="any"
              value={answer?.type === "numeric" ? a.value : ""}
              onChange={(e) => {
                if (e.target.value !== "" && Number.isFinite(Number(e.target.value))) {
                  onAnswer({ ...a, value: Number(e.target.value) });
                }
              }}
            />
          </Field>
          <Field label="Allowed difference" hint="0 for exact">
            <input
              type="number"
              step="any"
              min={0}
              value={a.tolerance}
              onChange={(e) => onAnswer({ ...a, tolerance: Math.max(0, Number(e.target.value)) })}
            />
          </Field>
          <Field label="Unit">
            <input
              value={a.unit ?? ""}
              onChange={(e) => {
                const { unit: _unit, ...rest } = a;
                onAnswer(e.target.value ? { ...rest, unit: e.target.value } : rest);
              }}
            />
          </Field>
        </div>
      ) : null}

      {a.type === "short_exact" ? (
        <>
          <Field label="Accepted answers" hint="One per line">
            <AcceptedInput
              initial={a.accepted.join("\n")}
              onLines={(lines) => onAnswer({ ...a, accepted: lines })}
            />
          </Field>
          <label className="check">
            <input
              type="checkbox"
              checked={a.caseSensitive}
              onChange={(e) => onAnswer({ ...a, caseSensitive: e.target.checked })}
            />
            Case-sensitive
          </label>
        </>
      ) : null}

      {"scheme" in a ? (
        <>
          <LocalizedText
            key={`model-${lang}`}
            label="Model answer"
            lang={lang}
            rows={5}
            value={a.modelAnswer}
            onChange={(v) => onAnswer({ ...a, modelAnswer: v })}
          />
          <fieldset className="stack">
            <legend>Marking scheme (students tick each step they got)</legend>
            {a.scheme.map((step, i) => (
              <div className="row" key={`${stepIdsRef.current[i] ?? i}-${lang}`}>
                <SchemeStepText
                  lang={lang}
                  initial={blocksToParagraphs(step.step[lang])}
                  onText={(t) => {
                    const scheme = [...a.scheme];
                    scheme[i] = { ...step, step: { ...step.step, [lang]: paragraphsToBlocks(t) } };
                    onAnswer({ ...a, scheme });
                  }}
                />
                <input
                  type="number"
                  min={0.5}
                  max={20}
                  step={0.5}
                  aria-label={`Marks for step ${i + 1}`}
                  className="input--narrow"
                  value={step.marks}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    if (!Number.isFinite(n)) return;
                    const marks = Math.max(0.5, Math.min(20, Math.round(n * 2) / 2));
                    const scheme = [...a.scheme];
                    scheme[i] = { ...step, marks };
                    onAnswer({ ...a, scheme });
                  }}
                />
                <button
                  className="btn btn--sm btn--danger-ghost"
                  type="button"
                  disabled={a.scheme.length === 1}
                  aria-label={`Remove step ${i + 1}`}
                  onClick={() => {
                    stepIdsRef.current.splice(i, 1);
                    onAnswer({ ...a, scheme: a.scheme.filter((_, j) => j !== i) });
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              className="btn btn--sm"
              type="button"
              onClick={() => {
                stepIdsRef.current.push(nextStepId.current++);
                onAnswer({ ...a, scheme: [...a.scheme, { step: {}, marks: 1 }] });
              }}
            >
              Add step
            </button>
            <p className="muted">Total: {a.scheme.reduce((s, x) => s + x.marks, 0)} marks</p>
          </fieldset>
        </>
      ) : null}

      <LocalizedText
        key={`explanation-${lang}`}
        label="Explanation (shown after answering)"
        lang={lang}
        rows={4}
        value={a.explanation}
        onChange={(v) => onAnswer({ ...a, explanation: v })}
      />
    </div>
  );
}

/** Keeps raw lines locally; sends only non-empty answers. */
function AcceptedInput({ initial, onLines }: { initial: string; onLines: (lines: string[]) => void }) {
  const [text, setText] = useState(initial);
  return (
    <textarea
      rows={3}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onLines(
          e.target.value
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean),
        );
      }}
    />
  );
}

function OptionText({ initial, onText, lang }: { initial: string; onText: (t: string) => void; lang: Lang }) {
  const [text, setText] = useState(initial);
  return (
    <input
      lang={lang}
      aria-label="Option text"
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onText(e.target.value);
      }}
    />
  );
}

function SchemeStepText({
  initial,
  onText,
  lang,
}: {
  initial: string;
  onText: (t: string) => void;
  lang: Lang;
}) {
  const [text, setText] = useState(initial);
  return (
    <input
      lang={lang}
      aria-label="Scheme step"
      placeholder="What earns this mark"
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onText(e.target.value);
      }}
    />
  );
}
