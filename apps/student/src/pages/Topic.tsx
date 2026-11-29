import "katex/dist/katex.min.css";
import type { Blocks, Locale, OutlineNode, PublishedItem } from "@elearning/contracts";
import { BlocksView, InlinesView } from "@elearning/renderer";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Eye,
  EyeOff,
  PencilLine,
  Printer,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { ReportButton } from "../components/ReportSheet.js";
import { Breadcrumbs, Button, ErrorState, NotFound, Progress } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { pick } from "../lib/content.js";
import { useNodePage, useOutlineOf } from "../lib/data.js";
import { otherTitleOf, titleOf, translate, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { toggleTopicDone, updatePrefs, usePrefs } from "../lib/prefs.js";
import { useDocumentTitle } from "../lib/title.js";

/** Topic / lesson (screen 5): lessons, worked examples and key points, then the next topic. */
export function Topic() {
  const { id = "" } = useParams();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const page = useNodePage(id);
  // Previous/next and the chapter list come from the topic's own class, so any link works (D-067).
  const outline = useOutlineOf(page.data?.node.curriculumId ?? null);
  const [readIn, setReadIn] = useState<Locale>(locale);
  useDocumentTitle(page.data ? titleOf(page.data.node, locale) : null);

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

  const chapterOutline = chapter && subjectOutline ? findNode(subjectOutline, chapter.id) : undefined;

  return (
    <div className="page page--wide">
      <div className="lesson-layout">
        <article className="topic">
          <ReadingProgress />
          <Breadcrumbs
            items={[
              { label: titleOf(subject, locale), to: `/subjects/${subject.id}` },
              ...(chapter && chapter.id !== subject.id ? [{ label: titleOf(chapter, locale) }] : []),
              { label: titleOf(node, locale) },
            ]}
          />
          <header className="topic__head">
            <h1 className="topic__title">{titleOf(node, locale)}</h1>
            <p className="topic__other" lang={locale === "ne" ? "en" : "ne"}>
              {otherTitleOf(node, locale)}
            </p>
            {hasBoth ? (
              <fieldset className="lang-switch">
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
        {chapterOutline && chapterOutline.children.length > 0 ? (
          <ChapterNav chapter={chapterOutline} currentId={node.id} />
        ) : null}
      </div>
    </div>
  );
}

/** Depth-first search for a node in an outline subtree. */
function findNode(root: OutlineNode, id: string): OutlineNode | undefined {
  if (root.id === id) return root;
  for (const child of root.children) {
    const hit = findNode(child, id);
    if (hit) return hit;
  }
  return undefined;
}

/** Wide screens: the chapter's topics beside the lesson, with progress and practice (D-067). */
function ChapterNav({ chapter, currentId }: { chapter: OutlineNode; currentId: string }) {
  const { t, locale } = useT();
  const prefs = usePrefs();
  const done = new Set(prefs.doneTopics);
  const topics = chapter.children;
  const ready = topics.filter((topic) => hasLearning(topic));
  const finished = ready.filter((topic) => done.has(topic.id)).length;
  const label = t("topicsDone", { done: finished, total: ready.length });
  return (
    <aside className="chapter-nav no-print" aria-labelledby="chapter-nav-title">
      <p className="chapter-nav__eyebrow">{t("inThisChapter")}</p>
      <h2 id="chapter-nav-title" className="chapter-nav__title">
        {titleOf(chapter, locale)}
      </h2>
      {ready.length > 0 ? (
        <div className="chapter-nav__progress">
          <Progress value={finished} max={ready.length} label={label} />
          <span>{label}</span>
        </div>
      ) : null}
      <ol className="chapter-nav__list">
        {topics.map((topic) => {
          const isCurrent = topic.id === currentId;
          const isDone = done.has(topic.id);
          return (
            <li key={topic.id}>
              <Link
                to={`/learn/${topic.id}`}
                className={`chapter-nav__item${isCurrent ? " is-current" : ""}`}
                aria-current={isCurrent ? "page" : undefined}
              >
                {isDone ? (
                  <CheckCircle2 size={18} aria-label={t("done")} className="chapter-nav__done" />
                ) : (
                  <Circle size={18} aria-hidden className="chapter-nav__todo" />
                )}
                <span>{titleOf(topic, locale)}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      {chapter.counts.practice > 0 ? (
        <Link to={`/practice/${chapter.id}`} className="button button--block chapter-nav__practice">
          <PencilLine size={18} aria-hidden /> {t("practiceChapter")}
        </Link>
      ) : null}
    </aside>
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
