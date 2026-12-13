import "../lib/strings/load-pages.js";
import { chapterPath, subjectPath, topicPath } from "@elearning/contracts/paths";
import { useCanonicalAddress, usePageId } from "../lib/address.js";
import "katex/dist/katex.min.css";
import type { Locale } from "@elearning/contracts";
import { CheckCircle2, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { FileList, sortFiles } from "../components/FileRow.js";
import { ContentSection, LangSwitch, WorkedExample } from "../components/LearnCards.js";
import { SaveButton } from "../components/SaveButton.js";
import { ShareButton } from "../components/ShareButton.js";
import { Pager, SubjectSidebar } from "../components/SubjectSidebar.js";
import { Breadcrumbs, ErrorState, NotFound } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useCurriculum, useNodePage, useOutlineOf } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { toggleTopicDone, updatePrefs, usePrefs } from "../lib/prefs.js";
import { classPath, programInfo, shortName } from "../lib/programs.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

/** Topic / lesson (screen 5): lessons, worked examples and key points, then the next topic. */
export function Topic() {
  const id = usePageId();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const page = useNodePage(id);
  useCanonicalAddress(page.data ? topicPath(page.data.node) : null);
  // Previous/next and the chapter list come from the topic's own class, so any link works (D-067).
  const outline = useOutlineOf(page.data?.node.curriculumId ?? null);
  const { catalog } = useCurriculum();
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
      <div className="container">
        <ErrorState onRetry={() => void page.refetch()} />
      </div>
    );
  if (page.isPending)
    return (
      <div className="container reader route-fallback" aria-busy="true">
        <div />
        <div>
          <div className="skeleton skeleton--line" style={{ width: "30%" }} />
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--line" style={{ width: "45%", marginBottom: "var(--space-6)" }} />
          <div className="skeleton skeleton--card" />
        </div>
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

  const program = catalog.data?.programs.find((p) => p.curriculumId === page.data?.node.curriculumId);
  const info = program ? programInfo(program) : null;
  const resources = items.filter((item) => item.role === "resource");
  const reading = items.filter((item) => item.role !== "resource");

  return (
    <div className="container reader">
      <aside className="reader__side no-print">
        <SubjectSidebar
          program={program}
          subject={subjectOutline}
          chapterId={chapter && chapter.id !== subject.id ? chapter.id : undefined}
          topicId={node.id}
        />
      </aside>
      <article className="reader__main topic">
        <ReadingProgress />
        <Breadcrumbs
          items={[
            { label: t("navHome"), to: "/" },
            ...(program && info ? [{ label: info.name, to: classPath(program.code) }] : []),
            { label: shortName(titleOf(subject)), to: subjectPath(subject) },
            ...(chapter && chapter.id !== subject.id
              ? [{ label: titleOf(chapter), to: chapterPath(chapter) }]
              : []),
            { label: titleOf(node) },
          ]}
        />
        <header className="doc-head">
          {chapter && chapter.id !== subject.id ? (
            <p className="doc-head__eyebrow">{titleOf(chapter)}</p>
          ) : null}
          <h1 className="doc-head__title">{titleOf(node)}</h1>
          {node.titleNe && node.titleNe !== titleOf(node) ? (
            <p className="doc-head__other" lang="ne">
              {node.titleNe}
            </p>
          ) : null}
          <div className="doc-head__actions no-print">
            {hasBoth ? <LangSwitch value={readIn} onChange={setReadIn} /> : null}
            {children.length === 0 && items.length > 0 ? (
              <SaveButton nodeId={node.id} kind="topic" title={titleOf(node)} />
            ) : null}
            <ShareButton title={titleOf(node)} />
          </div>
        </header>

        {children.length > 0 ? (
          <ol className="list">
            {children.map((c, i) => (
              <li key={c.id}>
                <Link to={topicPath(c)} className="list-row">
                  <span className="list-row__num">{i + 1}</span>
                  <span className="list-row__body">
                    <span className="list-row__title">{titleOf(c)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        ) : null}

        {items.length === 0 && children.length === 0 ? (
          <div className="notice">
            <Clock size={20} aria-hidden />
            <p>{t("noLessonYet")}</p>
          </div>
        ) : null}

        <div className="topic__body">
          {reading.map((item) =>
            item.role === "example" ? (
              <WorkedExample key={item.versionId} item={item} readIn={readIn} />
            ) : (
              <ContentSection key={item.versionId} item={item} readIn={readIn} />
            ),
          )}
        </div>

        {resources.length > 0 ? (
          <section className="doc-section no-print" aria-labelledby="topic-files-title">
            <h2 id="topic-files-title" className="h3">
              {t("chapterPdfTitle")}
            </h2>
            <FileList files={sortFiles(resources.map((item) => ({ item })))} />
          </section>
        ) : null}

        {node.counts.practice > 0 ? (
          <section className="doc-section no-print" aria-labelledby="topic-practice-title">
            <h2 id="topic-practice-title" className="h3">
              {t("navPractice")}
            </h2>
            <Link to={`/practice/${node.id}`} className="tile tile--outline practice-tile">
              <span className="tile__title tile__title--sm">{t("practiceTopic")}</span>
              <span className="tile__text">
                {(() => {
                  const count = Math.min(node.counts.practice, 20);
                  return t(count === 1 ? "practiceTopicSub1" : "practiceTopicSub", {
                    n: count,
                    m: Math.max(2, Math.ceil(count * 1.5)),
                  });
                })()}
              </span>
              <span className="tile__link">{t("practiceStart")}</span>
            </Link>
          </section>
        ) : null}

        {items.length > 0 ? (
          <div className="topic__finish no-print">
            <button
              type="button"
              className={`button ${isDone ? "button--secondary" : "button--dark"}`}
              aria-pressed={isDone}
              onClick={() => toggleTopicDone(node.id, !isDone)}
            >
              <CheckCircle2 size={18} aria-hidden />
              {isDone ? t("markedDone") : t("markDone")}
            </button>
          </div>
        ) : null}

        <Pager
          prev={prev ? { to: topicPath(prev), label: titleOf(prev) } : undefined}
          next={next ? { to: topicPath(next), label: titleOf(next) } : undefined}
        />
      </article>
    </div>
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
