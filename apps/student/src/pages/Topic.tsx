import "katex/dist/katex.min.css";
import type { Blocks, Locale, PublishedItem } from "@elearning/contracts";
import { BlocksView, InlinesView } from "@elearning/renderer";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  PencilLine,
  Printer,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { ReportButton } from "../components/ReportSheet.js";
import { AppBar } from "../components/Shell.js";
import { Button, ErrorState, NotFound } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { pick } from "../lib/content.js";
import { useNodePage, useOutline } from "../lib/data.js";
import { otherTitleOf, titleOf, translate, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { toggleTopicDone, updatePrefs, usePrefs } from "../lib/prefs.js";

/** Topic / lesson (screen 5): lessons, worked examples and key points, then the next topic. */
export function Topic() {
  const { id = "" } = useParams();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const page = useNodePage(id);
  const { outline } = useOutline();
  const [readIn, setReadIn] = useState<Locale>(locale);

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset language choice when navigating to another topic.
  useEffect(() => {
    setReadIn(locale);
  }, [locale, id]);
  useEffect(() => {
    const data = page.data;
    if (data && data.children.length === 0 && data.items.length > 0) {
      updatePrefs({
        lastTopic: { id: data.node.id, titleNe: data.node.titleNe, titleEn: data.node.titleEn },
      });
    }
  }, [page.data]);

  if (page.error)
    return page.error instanceof HttpError && page.error.status === 404 ? (
      <NotFound />
    ) : (
      <div className="page">
        <ErrorState onRetry={() => void page.refetch()} />
      </div>
    );
  if (page.isPending)
    return (
      <div className="page" aria-busy="true">
        <AppBar back="/subjects" />
        <div className="skeleton skeleton--line" style={{ width: "30%" }} />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" style={{ width: "45%", marginBottom: "var(--space-6)" }} />
        <div className="skeleton skeleton--card" />
      </div>
    );

  const { node, path, children, items } = page.data;
  const subject = path[0] ?? node;
  const chapter = path.at(-1);
  const isDone = prefs.doneTopics.includes(node.id);

  // Previous and next topics with something to read, across chapters, within the subject.
  const subjectOutline = outline.data?.subjects.find((s) => s.id === subject.id);
  const sequence = subjectOutline
    ? topicsInOrder([subjectOutline]).filter(({ topic }) => hasLearning(topic))
    : [];
  const at = sequence.findIndex(({ topic }) => topic.id === node.id);
  const prev = at > 0 ? sequence[at - 1]?.topic : undefined;
  const next = at >= 0 ? sequence[at + 1]?.topic : undefined;
  const hasBoth =
    items.some((i) => (i.body.ne?.length ?? 0) > 0) && items.some((i) => (i.body.en?.length ?? 0) > 0);

  return (
    <article className="page topic">
      <ReadingProgress />
      <AppBar back={`/subjects/${subject.id}`} title={titleOf(subject, locale)} />
      <header className="topic__head">
        {chapter ? (
          <p className="topic__crumb">
            {titleOf(chapter, locale)} <ChevronRight size={14} aria-hidden />
          </p>
        ) : null}
        <h1 className="topic__title">{titleOf(node, locale)}</h1>
        <p className="topic__other" lang={locale === "ne" ? "en" : "ne"}>
          {otherTitleOf(node, locale)}
        </p>
        {hasBoth ? (
          <fieldset className="lang-switch">
            <legend className="visually-hidden">{t("readIn")}</legend>
            {(["ne", "en"] as const).map((l) => (
              <button key={l} type="button" lang={l} aria-pressed={readIn === l} onClick={() => setReadIn(l)}>
                {l === "ne" ? "नेपाली" : "English"}
              </button>
            ))}
          </fieldset>
        ) : null}
      </header>

      {children.length > 0 ? (
        <ul className="topics topics--card">
          {children.map((c) => (
            <li key={c.id}>
              <Link to={`/learn/${c.id}`} className="topic-row">
                <span className="topic-row__title">{titleOf(c, locale)}</span>
                <ChevronRight size={18} aria-hidden className="topic-row__chevron" />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {items.length === 0 && children.length === 0 ? (
        <div className="notice">
          <Clock size={20} aria-hidden />
          <p>{t("noLessonYet")}</p>
        </div>
      ) : null}

      {items.map((item) =>
        item.role === "example" ? (
          <WorkedExample key={item.versionId} item={item} readIn={readIn} />
        ) : (
          <ContentSection key={item.versionId} item={item} readIn={readIn} />
        ),
      )}

      {node.counts.practice > 0 ? (
        <Link to={`/practice/${node.id}`} className="practice-cta no-print">
          <span className="practice-cta__icon" aria-hidden>
            <PencilLine size={22} />
          </span>
          <span className="practice-cta__text">
            <span className="practice-cta__title">{t("practiceTopic")}</span>
            <span className="practice-cta__sub">
              {(() => {
                const count = Math.min(node.counts.practice, 20);
                return t(count === 1 ? "practiceTopicSub1" : "practiceTopicSub", {
                  n: count,
                  m: Math.max(2, Math.ceil(count * 1.5)),
                });
              })()}
            </span>
          </span>
          <ArrowRight size={20} aria-hidden />
        </Link>
      ) : null}

      {items.length > 0 ? (
        <div className="topic__finish no-print">
          <Button
            variant={isDone ? "secondary" : "primary"}
            block
            icon={CheckCircle2}
            aria-pressed={isDone}
            onClick={() => toggleTopicDone(node.id, !isDone)}
          >
            {isDone ? t("markedDone") : t("markDone")}
          </Button>
        </div>
      ) : null}

      <nav className="pager no-print" aria-label={t("nextTopic")}>
        {prev ? (
          <Link to={`/learn/${prev.id}`} className="pager__link">
            <ArrowLeft size={18} aria-hidden />
            <span>
              <small>{t("previousTopic")}</small>
              {titleOf(prev, locale)}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/learn/${next.id}`} className="pager__link pager__link--next">
            <span>
              <small>{t("nextTopic")}</small>
              {titleOf(next, locale)}
            </span>
            <ArrowRight size={18} aria-hidden />
          </Link>
        ) : null}
      </nav>
    </article>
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

function ContentSection({ item, readIn }: { item: PublishedItem; readIn: Locale }) {
  const { t } = useT();
  const { content, shown } = pick<Blocks>(item.body, readIn);
  const isNote = item.role === "note";
  return (
    <section className={`learn-card${isNote ? " learn-card--note" : ""}`}>
      <div className="learn-card__label">
        {isNote ? t("notesLabel") : t("lessonLabel")}
        {isNote ? (
          <button type="button" className="learn-card__action no-print" onClick={() => window.print()}>
            <Printer size={14} aria-hidden /> {t("printNotes")}
          </button>
        ) : null}
      </div>
      <FallbackNote shown={shown} wanted={readIn} />
      <BlocksView blocks={content ?? []} locale={shown} />
      <div className="learn-card__foot no-print">
        <ReportButton versionId={item.versionId} />
      </div>
    </section>
  );
}

function WorkedExample({ item, readIn }: { item: PublishedItem; readIn: Locale }) {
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

/** A thin bar at the top that fills as the learner reads down the page. */
function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="reading-progress" aria-hidden>
      <div ref={bar} className="reading-progress__bar" />
    </div>
  );
}
