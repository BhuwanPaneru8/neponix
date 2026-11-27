import type { ItemBody, ItemMeta, Locale, QuestionAnswer } from "@elearning/contracts";
import { BlocksView, InlinesView } from "@elearning/renderer";
import { KeyRound } from "lucide-react";

const LETTERS = {
  ne: ["क", "ख", "ग", "घ", "ङ", "च", "छ", "ज"],
  en: ["A", "B", "C", "D", "E", "F", "G", "H"],
};

/** Shows the item as a student will see it, followed by the answer key for staff. */
export function Preview({
  body,
  answer,
  meta,
  locale,
}: {
  body: ItemBody;
  answer: QuestionAnswer | null;
  meta: ItemMeta;
  locale: Locale;
}) {
  const blocks = body[locale] ?? [];
  return (
    <div className="preview">
      {blocks.length === 0 ? (
        <p className="muted">No {locale === "ne" ? "Nepali" : "English"} content yet.</p>
      ) : null}
      <BlocksView blocks={blocks} locale={locale} />
      {body.options && body.options.length > 0 ? (
        <ol className="preview__options">
          {body.options.map((o, i) => (
            <li
              key={o.id}
              className={answer?.type === "mcq" && answer.correct === o.id ? "is-correct" : undefined}
            >
              <span className="preview__letter" aria-hidden>
                {LETTERS[locale][i]}
              </span>
              <span lang={locale}>
                <InlinesView inlines={o[locale] ?? []} />
              </span>
            </li>
          ))}
        </ol>
      ) : null}
      {answer ? (
        <div className="preview__answer">
          <div className="preview__label">
            <KeyRound size={12} aria-hidden /> Answer key
            {meta.marks ? ` · ${meta.marks} ${meta.marks === 1 ? "mark" : "marks"}` : ""}
          </div>
          {answer.type === "numeric" ? (
            <p>
              {answer.value}
              {answer.unit ? ` ${answer.unit}` : ""}
              {answer.tolerance ? ` (± ${answer.tolerance})` : ""}
            </p>
          ) : null}
          {answer.type === "short_exact" ? <p>{answer.accepted.join(" · ")}</p> : null}
          {"scheme" in answer ? (
            <>
              <BlocksView blocks={answer.modelAnswer[locale] ?? []} locale={locale} />
              <ol className="preview__scheme">
                {answer.scheme.map((s, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: scheme steps are identified by order.
                  <li key={i} className="preview__step">
                    <span className="preview__marks">
                      {s.marks} {s.marks === 1 ? "mark" : "marks"}
                    </span>
                    <BlocksView blocks={s.step[locale] ?? []} locale={locale} />
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          {answer.explanation?.[locale]?.length ? (
            <>
              <div className="preview__label">Explanation</div>
              <BlocksView blocks={answer.explanation[locale] ?? []} locale={locale} />
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
