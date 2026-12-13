import "../lib/strings/load-pages.js";
import { chapterPath, subjectPath, topicPath } from "@elearning/contracts/paths";
import { useCanonicalAddress, usePageId } from "../lib/address.js";
import "katex/dist/katex.min.css";
import type { ChapterResourceEntry, Locale, PathNode } from "@elearning/contracts";
import { CheckCircle2, Circle, Clock, Download, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FileList, sortFiles } from "../components/FileRow.js";
import { ContentSection, LangSwitch, WorkedExample } from "../components/LearnCards.js";
import { SaveButton } from "../components/SaveButton.js";
import { ShareButton } from "../components/ShareButton.js";
import { chaptersOf, Pager, SubjectSidebar, useSubjectOutline } from "../components/SubjectSidebar.js";
import { Breadcrumbs, ErrorState, NotFound, Progress } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useChapter, useOfflinePacks } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { usePrefs } from "../lib/prefs.js";
import { classPath, programInfo, shortName } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";

const hasLearning = (t: { counts: { lessons: number; notes: number; examples: number } }) =>
  t.counts.lessons + t.counts.notes + t.counts.examples > 0;
/** "1 chapter", "12 chapters"; a missing count (older cached data) reads as 0. */
const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;

/** Keeps entries together under the topic they belong to, in syllabus order. */
function byTopic(entries: readonly ChapterResourceEntry[]) {
  const groups: { node: PathNode; entries: ChapterResourceEntry[] }[] = [];
  for (const entry of entries) {
    const last = groups.at(-1);
    if (last && last.node.id === entry.node.id) last.entries.push(entry);
    else groups.push({ node: entry.node, entries: [entry] });
  }
  return groups;
}

/**
 * A chapter (D-075, restyled in D-130): its topics, PDF notes, key points, worked examples and
 * practice on one page, with the subject's chapters alongside and Previous/Next at the end.
 */
export function Chapter() {
  const id = usePageId();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const chapter = useChapter(id);
  useCanonicalAddress(chapter.data ? chapterPath(chapter.data.chapter) : null);
  const { byChapterId, downloadPack } = useOfflinePacks();
  const [saving, setSaving] = useState<"idle" | "saving" | "failed">("idle");
  const [readIn, setReadIn] = useState<Locale>(locale);
  const data = chapter.data;
  const subjectRef = data?.path[0];
  const { program, subject } = useSubjectOutline(subjectRef?.id);
  const info = program ? programInfo(program) : null;
  const subjectName = subjectRef ? shortName(titleOf(subjectRef)) : "";

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset the reading language for another chapter.
  useEffect(() => setReadIn(locale), [locale, id]);
  usePageMeta({
    title: data
      ? `${titleOf(data.chapter)}${info ? ` · ${info.name} ${subjectName}` : ` · ${subjectName}`}`
      : null,
    description: data ? t("metaChapter", { chapter: titleOf(data.chapter), subject: subjectName }) : null,
  });

  if (chapter.error)
    return chapter.error instanceof HttpError && chapter.error.status === 404 ? (
      <NotFound />
    ) : (
      <div className="container">
        <ErrorState onRetry={() => void chapter.refetch()} />
      </div>
    );
  if (!data)
    return (
      <div className="container reader" aria-busy="true">
        <div />
        <div>
          <div className="skeleton skeleton--line" style={{ width: "30%" }} />
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--card" />
        </div>
      </div>
    );

  const { notes, examples, files, practice, topics } = data;
  const node = data.chapter;
  const done = new Set(prefs.doneTopics);
  const ready = topics.filter(hasLearning);
  const finished = ready.filter((topic) => done.has(topic.id)).length;
  const next = ready.find((topic) => !done.has(topic.id));
  const nothingYet = ready.length === 0 && practice.total === 0 && files.length === 0;
  const items = [...notes, ...examples].map((e) => e.item);
  const hasBoth =
    items.some((i) => (i.body.ne?.length ?? 0) > 0) && items.some((i) => (i.body.en?.length ?? 0) > 0);
  const saved = byChapterId.get(node.id);
  const list = subject ? chaptersOf(subject) : [];
  const index = list.findIndex((c) => c.id === node.id);
  const prevChapter = index > 0 ? list[index - 1] : undefined;
  const nextChapter = index >= 0 ? list[index + 1] : undefined;
  const fileRows = sortFiles(
    files.map(({ node: where, item }) => ({
      item,
      context: where.id !== node.id ? titleOf(where) : undefined,
    })),
  );

  const save = async () => {
    setSaving("saving");
    try {
      await downloadPack(node.id);
      setSaving("idle");
    } catch {
      setSaving("failed");
    }
  };

  return (
    <div className="container reader">
      <aside className="reader__side no-print">
        <SubjectSidebar program={program} subject={subject} chapterId={node.id} />
      </aside>
      <article className="reader__main">
        <Breadcrumbs
          items={[
            { label: t("navHome"), to: "/" },
            ...(program && info ? [{ label: info.name, to: classPath(program.code) }] : []),
            ...(subjectRef ? [{ label: subjectName, to: subjectPath(subjectRef) }] : []),
            { label: titleOf(node) },
          ]}
        />
        <header className="doc-head">
          <p className="doc-head__eyebrow">
            {index >= 0 ? `${t("chapterN", { n: index + 1 })} · ` : ""}
            {subjectName}
          </p>
          <h1 className="doc-head__title">{titleOf(node)}</h1>
          {node.titleNe && node.titleNe !== titleOf(node) ? (
            <p className="doc-head__other" lang="ne">
              {node.titleNe}
            </p>
          ) : null}
          <p className="page-head__meta">
            <span>{plural(topics.length, "topic", "topics")}</span>
            {files.length > 0 ? <span>{plural(files.length, "PDF", "PDFs")}</span> : null}
            {examples.length > 0 ? (
              <span>{plural(examples.length, "worked example", "worked examples")}</span>
            ) : null}
            {practice.total > 0 ? (
              <span>{plural(practice.total, "practice question", "practice questions")}</span>
            ) : null}
          </p>
          <div className="doc-head__actions no-print">
            {next ? (
              <Link to={topicPath(next)} className="button button--primary">
                {finished === 0 ? t("chapterStart") : t("chapterContinueShort")}
              </Link>
            ) : null}
            {practice.total > 0 ? (
              <Link
                to={`/practice/${node.id}`}
                className={`button ${next ? "button--secondary" : "button--primary"}`}
              >
                {t("practiceChapter")}
              </Link>
            ) : null}
            <SaveButton nodeId={node.id} kind="chapter" title={titleOf(node)} />
            <ShareButton title={titleOf(node)} />
            {ready.length > 0 ? (
              saved ? (
                <span className="chapter-card__offline">
                  <CheckCircle2 size={14} aria-hidden /> {t("offlineSavedSize", { kb: saved.sizeKb })}
                </span>
              ) : (
                // Same outlined pill as Save and Share beside it, so the row reads as one set.
                <button
                  type="button"
                  className="save-button"
                  disabled={saving === "saving"}
                  onClick={() => void save()}
                >
                  <Download size={18} aria-hidden />
                  {saving === "saving" ? t("offlineDownloading") : t("offlineDownload")}
                </button>
              )
            ) : null}
          </div>
          {saving === "failed" ? <p className="error no-print">{t("offlineDownloadFailed")}</p> : null}
          {ready.length > 0 ? (
            <div className="doc-head__progress no-print">
              <Progress
                value={finished}
                max={ready.length}
                label={t("topicsDone", { done: finished, total: ready.length })}
              />
              <span>{t("topicsDone", { done: finished, total: ready.length })}</span>
            </div>
          ) : null}
        </header>

        {nothingYet ? (
          <div className="notice">
            <Clock size={20} aria-hidden />
            <p>{t("noLessonYet")}</p>
          </div>
        ) : null}

        {ready.length > 0 ? (
          <section className="doc-section no-print" aria-labelledby="topics-title">
            <h2 id="topics-title" className="h3">
              {t("chapterTopicsTitle")}
            </h2>
            <ol className="list">
              {topics.map((topic, i) => (
                <li key={topic.id}>
                  {hasLearning(topic) ? (
                    <Link to={topicPath(topic)} className="list-row">
                      <span className="list-row__num">{i + 1}</span>
                      <span className="list-row__body">
                        <span className="list-row__title">{titleOf(topic)}</span>
                      </span>
                      {done.has(topic.id) ? (
                        <CheckCircle2 size={18} aria-label={t("done")} className="topic-link__done" />
                      ) : (
                        <Circle size={18} aria-hidden className="topic-link__todo" />
                      )}
                    </Link>
                  ) : (
                    <span className="list-row topic-link--soon">
                      <span className="list-row__num">{i + 1}</span>
                      <span className="list-row__body">
                        <span className="list-row__title">{titleOf(topic)}</span>
                      </span>
                      <span className="badge">{t("comingSoon")}</span>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {fileRows.length > 0 ? (
          <section className="doc-section no-print" aria-labelledby="files-title">
            <h2 id="files-title" className="h3">
              {t("chapterPdfTitle")}
            </h2>
            <FileList files={fileRows} />
          </section>
        ) : null}

        {notes.length > 0 ? (
          <section className="doc-section chapter-sheet" aria-labelledby="notes-title">
            <div className="doc-section__head">
              <h2 id="notes-title" className="h3">
                {t("chapterNotesTitle")}
              </h2>
              <div className="doc-section__tools no-print">
                {hasBoth ? <LangSwitch value={readIn} onChange={setReadIn} /> : null}
                <button
                  type="button"
                  className="button button--ghost button--sm"
                  onClick={() => window.print()}
                >
                  <Printer size={15} aria-hidden /> {t("printSheet")}
                </button>
              </div>
            </div>
            {byTopic(notes).map((group) => (
              <div key={group.node.id} className="chapter-group">
                {group.node.id !== node.id ? (
                  <h3 className="chapter-group__title">
                    <Link to={topicPath(group.node)}>{titleOf(group.node, readIn)}</Link>
                  </h3>
                ) : null}
                {group.entries.map(({ item }) => (
                  <ContentSection key={item.versionId} item={item} readIn={readIn} printable={false} bare />
                ))}
              </div>
            ))}
          </section>
        ) : null}

        {examples.length > 0 ? (
          <section className="doc-section no-print" aria-labelledby="examples-title">
            <div className="doc-section__head">
              <h2 id="examples-title" className="h3">
                {t("chapterExamplesTitle")}
              </h2>
              {hasBoth && notes.length === 0 ? (
                <div className="doc-section__tools">
                  <LangSwitch value={readIn} onChange={setReadIn} />
                </div>
              ) : null}
            </div>
            {byTopic(examples).map((group) => (
              <div key={group.node.id} className="chapter-group">
                {group.node.id !== node.id ? (
                  <h3 className="chapter-group__title">
                    <Link to={topicPath(group.node)}>{titleOf(group.node, readIn)}</Link>
                  </h3>
                ) : null}
                {group.entries.map(({ item }) => (
                  <WorkedExample key={item.versionId} item={item} readIn={readIn} />
                ))}
              </div>
            ))}
          </section>
        ) : null}

        {practice.total > 0 ? (
          <section className="doc-section no-print" aria-labelledby="practice-title">
            <h2 id="practice-title" className="h3">
              {t("navPractice")}
            </h2>
            <Link to={`/practice/${node.id}`} className="tile tile--outline practice-tile">
              <span className="tile__title tile__title--sm">
                {t("chapterPracticeTitle", { chapter: titleOf(node) })}
              </span>
              <span className="tile__text">
                {plural(practice.total, "question", "questions")}
                {practice.pastPaper > 0
                  ? ` · ${plural(practice.pastPaper, "from past papers", "from past papers")}`
                  : ""}
                {" · "}
                {t("chapterPracticeIntro")}
              </span>
              <span className="tile__link">{t("practiceStart")}</span>
            </Link>
          </section>
        ) : null}

        <Pager
          prev={prevChapter ? { to: chapterPath(prevChapter), label: titleOf(prevChapter) } : undefined}
          next={nextChapter ? { to: chapterPath(nextChapter), label: titleOf(nextChapter) } : undefined}
        />
      </article>
    </div>
  );
}
