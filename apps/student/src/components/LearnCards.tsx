import "../lib/strings/load-pages.js";
import type { Blocks, Locale, PublishedItem } from "@elearning/contracts";
import { BlocksView, InlinesView } from "@elearning/renderer";
import { Eye, EyeOff, Printer } from "lucide-react";
import { useState } from "react";
import { pick } from "../lib/content.js";
import { translate, useT } from "../lib/i18n.js";
import { ReportButton } from "./ReportSheet.js";
import { Button } from "./ui.js";

/**
 * Reading cards shared by the topic page and the chapter page (D-075), so a note or worked
 * example looks and behaves the same wherever it appears.
 */

/** Choose the reading language when the content exists in both. */
export function LangSwitch({ value, onChange }: { value: Locale; onChange: (l: Locale) => void }) {
  const { t } = useT();
  return (
    <fieldset className="lang-switch">
      <legend className="visually-hidden">{t("readIn")}</legend>
      {(["ne", "en"] as const).map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={value === l} onClick={() => onChange(l)}>
          {l === "ne" ? "नेपाली" : "English"}
        </button>
      ))}
    </fieldset>
  );
}

function FallbackNote({ shown, wanted }: { shown: Locale; wanted: Locale }) {
  const { t, locale } = useT();
  if (shown === wanted) return null;
  return (
    <p className="fallback">
      {t("onlyIn", { lang: translate(locale, shown === "ne" ? "nepali" : "english") })}
    </p>
  );
}

/**
 * A lesson or key-points card. `printable` adds the print button (off when a whole sheet prints);
 * `bare` drops the label where a heading already names the card.
 */
export function ContentSection({
  item,
  readIn,
  printable = true,
  bare = false,
}: {
  item: PublishedItem;
  readIn: Locale;
  printable?: boolean;
  bare?: boolean;
}) {
  const { t } = useT();
  const { content, shown } = pick<Blocks>(item.body, readIn);
  const isNote = item.role === "note";
  return (
    <section className={`learn-card${isNote ? " learn-card--note" : ""}`}>
      {bare ? null : (
        <div className="learn-card__label">
          {isNote ? t("notesLabel") : t("lessonLabel")}
          {isNote && printable ? (
            <button type="button" className="learn-card__action no-print" onClick={() => window.print()}>
              <Printer size={14} aria-hidden /> {t("printNotes")}
            </button>
          ) : null}
        </div>
      )}
      <FallbackNote shown={shown} wanted={readIn} />
      <BlocksView blocks={content ?? []} locale={shown} />
      <div className="learn-card__foot no-print">
        <ReportButton versionId={item.versionId} />
      </div>
    </section>
  );
}

/** A worked example: try first, then reveal the solution and marking scheme. */
export function WorkedExample({ item, readIn }: { item: PublishedItem; readIn: Locale }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const { content, shown } = pick<Blocks>(item.body, readIn);
  const answer = item.answer;
  const marks = item.meta.marks;
  return (
    <section className="learn-card learn-card--example">
      <div className="learn-card__label">
        {t("workedExample")}
        {marks ? (
          <span className="marks-pill">{t(marks === 1 ? "mark1" : "marks", { n: marks })}</span>
        ) : null}
      </div>
      <FallbackNote shown={shown} wanted={readIn} />
      <BlocksView blocks={content ?? []} locale={shown} />
      {item.body.options?.length ? (
        <ol className="options">
          {item.body.options.map((o) => (
            <li
              key={o.id}
              className={open && answer?.type === "mcq" && answer.correct === o.id ? "is-correct" : ""}
            >
              <InlinesView inlines={pick(o, shown).content ?? []} />
            </li>
          ))}
        </ol>
      ) : null}
      {answer && !open ? <p className="try-first">{t("tryFirst")}</p> : null}
      {answer ? (
        <Button
          variant={open ? "ghost" : "secondary"}
          icon={open ? EyeOff : Eye}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? t("hideSolution") : t("showSolution")}
        </Button>
      ) : null}
      {open && answer ? (
        <div className="solution">
          {answer.type === "numeric" ? (
            <p className="solution__answer">
              {answer.value}
              {answer.unit ? ` ${answer.unit}` : ""}
            </p>
          ) : null}
          {answer.type === "short_exact" ? (
            <p className="solution__answer">{answer.accepted.join(" / ")}</p>
          ) : null}
          {"modelAnswer" in answer ? (
            <BlocksView blocks={pick(answer.modelAnswer, shown).content ?? []} locale={shown} />
          ) : null}
          {"scheme" in answer ? (
            <div className="scheme">
              <p className="scheme__title">{t("markingScheme")}</p>
              <ol>
                {answer.scheme.map((s, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: scheme steps are identified by their order.
                  <li key={i}>
                    <span className="marks-pill">{t(s.marks === 1 ? "mark1" : "marks", { n: s.marks })}</span>
                    <BlocksView blocks={pick(s.step, shown).content ?? []} locale={shown} />
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {answer.explanation ? (
            <BlocksView blocks={pick(answer.explanation, shown).content ?? []} locale={shown} />
          ) : null}
        </div>
      ) : null}
      <div className="learn-card__foot no-print">
        <ReportButton versionId={item.versionId} />
      </div>
    </section>
  );
}

/** A document's short description, rendered with maths (lesson pages only load the renderer). */
export function DocumentDescription({ item, readIn }: { item: PublishedItem; readIn: Locale }) {
  const { content, shown } = pick<Blocks>(item.body, readIn);
  return content && content.length > 0 ? <BlocksView blocks={content} locale={shown} /> : null;
}
