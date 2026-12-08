import {
  type Block,
  documentSrc,
  type ItemBody,
  type ItemMeta,
  type Locale,
  type QuestionAnswer,
} from "@elearning/contracts";
import { BlocksView, InlinesView } from "@elearning/renderer";
import { KeyRound } from "lucide-react";
import { DOCUMENT_TYPE_LABELS, DocumentThumb, formatBytes } from "./DocumentEditor.js";

const LETTERS = {
  ne: ["क", "ख", "ग", "घ", "ङ", "च", "छ", "ज"],
  en: ["A", "B", "C", "D", "E", "F", "G", "H"],
};

function imageAlts(blocks: readonly Block[]): string[] {
  const alts: string[] = [];
  for (const b of blocks) {
    if (b.type === "image") alts.push(b.alt);
    if (b.type === "callout" || b.type === "workedStep") alts.push(...imageAlts(b.blocks));
  }
  return alts;
}

/** Shows the item as a student will see it, followed by the answer key and metadata for staff. */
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
  const alts = imageAlts(blocks);
  return (
    <div className="preview">
      {body.document ? (
        <a
          className="document-editor__file"
          href={documentSrc(body.document.assetId)}
          target="_blank"
          rel="noreferrer"
        >
          <DocumentThumb assetId={body.document.assetId} />
          <span className="grow">
            <strong>{meta.title || "Untitled document"}</strong>
            <span className="muted">
              {" "}
              · {DOCUMENT_TYPE_LABELS[body.document.type]} · PDF · {body.document.pages}{" "}
              {body.document.pages === 1 ? "page" : "pages"} · {formatBytes(body.document.bytes)}
            </span>
          </span>
        </a>
      ) : null}
      {blocks.length === 0 && !body.document ? (
        <p className="muted">No {locale === "ne" ? "Nepali" : "English"} content yet.</p>
      ) : null}
      <BlocksView blocks={blocks} locale={locale} />
      {body.options && body.options.length > 0 ? (
        <ol className="preview__options">
          {body.options.map((o, i) => {
            const isCorrect = answer?.type === "mcq" && answer.correct === o.id;
            const whyWrong =
              answer?.type === "mcq" && !isCorrect ? answer.whyWrong?.[o.id]?.[locale] : undefined;
            return (
              <li key={o.id} className={isCorrect ? "is-correct" : undefined}>
                <span className="preview__letter" aria-hidden>
                  {LETTERS[locale][i]}
                </span>
                <div className="grow">
                  <span lang={locale}>
                    <InlinesView inlines={o[locale] ?? []} />
                  </span>
                  {whyWrong?.length ? (
                    <div
                      className="muted"
                      style={{ marginTop: "var(--space-1)", fontSize: "var(--text-sm)" }}
                    >
                      Why wrong: <BlocksView blocks={whyWrong} locale={locale} />
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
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
          {answer.type === "short_exact" ? (
            <p>
              {answer.accepted.join(" · ")}
              {answer.caseSensitive ? <span className="muted"> (case-sensitive)</span> : null}
            </p>
          ) : null}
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
      {meta.difficulty || meta.pastPaperRef || meta.tags?.length || alts.length ? (
        <div className="muted" style={{ marginTop: "var(--space-3)", fontSize: "var(--text-xs)" }}>
          {meta.difficulty ? <span>Difficulty {meta.difficulty}/5 · </span> : null}
          {meta.pastPaperRef ? <span>Source: {meta.pastPaperRef} · </span> : null}
          {meta.tags?.length ? <span>Tags: {meta.tags.join(", ")}</span> : null}
          {alts.length ? <div>Image alt text: {alts.join(" | ")}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
