import "katex/dist/katex.min.css";
import type { Locale, OutlineNode } from "@elearning/contracts";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Circle, Clock, PencilLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { DocumentCard } from "../components/DocumentCard.js";
import { ContentSection, DocumentDescription, LangSwitch, WorkedExample } from "../components/LearnCards.js";
import { SaveButton } from "../components/SaveButton.js";
import { Breadcrumbs, Button, ErrorState, NotFound, Progress } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useNodePage, useOutlineOf } from "../lib/data.js";
import { otherTitleOf, titleOf, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { toggleTopicDone, updatePrefs, usePrefs } from "../lib/prefs.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

/** Topic / lesson (screen 5): lessons, worked examples and key points, then the next topic. */
export function Topic() {
  const { id = "" } = useParams();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const page = useNodePage(id);
  // Previous/next and the chapter list come from the topic's own class, so any link works (D-067).
  const outline = useOutlineOf(page.data?.node.curriculumId ?? null);
  const [readIn, setReadIn] = useState<Locale>(locale);
  const meta = page.data;
  const metaSubject = meta?.path[0];
  usePageMeta({
    title: meta ? titleOf(meta.node, locale) : null,
    description:
      meta && metaSubject
        ? t("metaTopic", { topic: titleOf(meta.node, locale), subject: titleOf(metaSubject, locale) })
        : null,
  });
  // Structured data so search engines know this is a free lesson in a syllabus (D-068).
  useJsonLd(
    "lesson",
    meta && meta.items.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: meta.node.titleEn,
          alternateName: meta.node.titleNe,
          learningResourceType: "lesson",
          inLanguage: [
            ...(meta.items.some((i) => (i.body.ne?.length ?? 0) > 0) ? ["ne"] : []),
            ...(meta.items.some((i) => (i.body.en?.length ?? 0) > 0) ? ["en"] : []),
          ],
          isAccessibleForFree: true,
          url: window.location.href.split("#")[0],
          ...(metaSubject && metaSubject.id !== meta.node.id
            ? { isPartOf: { "@type": "Course", name: metaSubject.titleEn } }
            : {}),
          provider: { "@type": "Organization", name: "Neponix" },
        }
      : null,
  );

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
              ...(chapter && chapter.id !== subject.id
                ? [{ label: titleOf(chapter, locale), to: `/chapters/${chapter.id}` }]
                : []),
              { label: titleOf(node, locale) },
            ]}
          />
          <header className="topic__head">
            <h1 className="topic__title">{titleOf(node, locale)}</h1>
            <p className="topic__other" lang={locale === "ne" ? "en" : "ne"}>
              {otherTitleOf(node, locale)}
            </p>
            <div className="topic__tools">
              {hasBoth ? <LangSwitch value={readIn} onChange={setReadIn} /> : null}
              {children.length === 0 && items.length > 0 ? (
                <SaveButton nodeId={node.id} kind="topic" title={titleOf(node, locale)} />
              ) : null}
            </div>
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
            ) : item.role === "resource" ? (
              <DocumentCard
                key={item.versionId}
                item={item}
                description={<DocumentDescription item={item} readIn={readIn} />}
              />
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
        <Link to={`/chapters/${chapter.id}`}>{titleOf(chapter, locale)}</Link>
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
      {chapter.counts.notes + chapter.counts.examples > 0 ? (
        <Link to={`/chapters/${chapter.id}`} className="link-arrow chapter-nav__all">
          {t("chapterOpen")} <ArrowRight size={16} aria-hidden />
        </Link>
      ) : null}
      {chapter.counts.practice > 0 ? (
        <Link to={`/practice/${chapter.id}`} className="button button--block chapter-nav__practice">
          <PencilLine size={18} aria-hidden /> {t("practiceChapter")}
        </Link>
      ) : null}
    </aside>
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
