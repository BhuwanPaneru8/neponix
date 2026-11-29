import "katex/dist/katex.min.css";
import type { ChapterResourceEntry, Locale, PathNode } from "@elearning/contracts";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Download,
  PencilLine,
  Printer,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { DocumentCard } from "../components/DocumentCard.js";
import { ContentSection, DocumentDescription, LangSwitch, WorkedExample } from "../components/LearnCards.js";
import { SaveButton } from "../components/SaveButton.js";
import { Breadcrumbs, Button, ErrorState, NotFound, Progress } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useChapter, useOfflinePacks } from "../lib/data.js";
import { otherTitleOf, titleOf, useT } from "../lib/i18n.js";
import { usePrefs } from "../lib/prefs.js";
import { useScrollSpy } from "../lib/scroll-spy.js";
import { usePageMeta } from "../lib/title.js";

type Section = "topics" | "notes" | "examples" | "files" | "practice";

const hasLearning = (t: { counts: { lessons: number; notes: number; examples: number } }) =>
  t.counts.lessons + t.counts.notes + t.counts.examples > 0;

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
 * Chapter page (D-075): everything for one chapter in one place — its topics with progress, every
 * key point on one printable sheet, the worked examples and the chapter's practice. `/chapters/:id`.
 */
export function Chapter() {
  const { id = "" } = useParams();
  const { t, locale } = useT();
  const prefs = usePrefs();
  const chapter = useChapter(id);
  const { byChapterId, downloadPack } = useOfflinePacks();
  const [saving, setSaving] = useState<"idle" | "saving" | "failed">("idle");
  const [readIn, setReadIn] = useState<Locale>(locale);
  const data = chapter.data;
  const subject = data?.path[0];

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset the reading language for another chapter.
  useEffect(() => setReadIn(locale), [locale, id]);
  usePageMeta({
    title: data && subject ? `${titleOf(data.chapter, locale)} · ${titleOf(subject, locale)}` : null,
    description:
      data && subject
        ? t("metaChapter", { chapter: titleOf(data.chapter, locale), subject: titleOf(subject, locale) })
        : null,
  });

  const sections: Section[] = data
    ? [
        "topics",
        ...(data.notes.length > 0 ? (["notes"] as const) : []),
        ...(data.examples.length > 0 ? (["examples"] as const) : []),
        ...(data.files.length > 0 ? (["files"] as const) : []),
        ...(data.practice.total > 0 ? (["practice"] as const) : []),
      ]
    : [];
  const current = useScrollSpy(sections, Boolean(data));

  if (chapter.error)
    return chapter.error instanceof HttpError && chapter.error.status === 404 ? (
      <NotFound />
    ) : (
      <div className="page">
        <ErrorState onRetry={() => void chapter.refetch()} />
      </div>
    );
  if (!data)
    return (
      <div className="page page--wide" aria-busy="true">
        <div className="skeleton skeleton--line" style={{ width: "30%" }} />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" style={{ width: "45%", marginBottom: "var(--space-6)" }} />
        <div className="skeleton skeleton--card" />
      </div>
    );

  const { notes, examples, files, practice, topics } = data;
  const node = data.chapter;
  const done = new Set(prefs.doneTopics);
  const ready = topics.filter(hasLearning);
  const finished = ready.filter((topic) => done.has(topic.id)).length;
  const next = ready.find((topic) => !done.has(topic.id));
  const progressLabel = t("topicsDone", { done: finished, total: ready.length });
  const nothingYet = ready.length === 0 && practice.total === 0 && files.length === 0;
  const items = [...notes, ...examples].map((e) => e.item);
  const hasBoth =
    items.some((i) => (i.body.ne?.length ?? 0) > 0) && items.some((i) => (i.body.en?.length ?? 0) > 0);
  const saved = byChapterId.get(node.id);
  const plural = (one: Parameters<typeof t>[0], many: Parameters<typeof t>[0], n: number) =>
    t(n === 1 ? one : many, { n });
  const sectionLabel: Record<Section, string> = {
    topics: t("chapterTopicsTitle"),
    notes: t("chapterNotesTitle"),
    examples: t("chapterExamplesTitle"),
    files: t("filesTitle"),
    practice: t("navPractice"),
  };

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
    <div className="chapter-page">
      <header className="hub-head">
        <div className="hub-head__inner">
          <Breadcrumbs
            items={[
              ...(subject ? [{ label: titleOf(subject, locale), to: `/subjects/${subject.id}` }] : []),
              { label: titleOf(node, locale) },
            ]}
          />
          <h1 className="hero__title hub-head__title">{titleOf(node, locale)}</h1>
          <p className="hub-head__other" lang={locale === "ne" ? "en" : "ne"}>
            {otherTitleOf(node, locale)}
          </p>
          <p className="hub-head__meta">
            <span>{plural("chapterTopics1", "chapterTopics", topics.length)}</span>
            {notes.length > 0 ? <span>{plural("chapterNotes1", "chapterNotes", notes.length)}</span> : null}
            {examples.length > 0 ? (
              <span>{plural("chapterExamples1", "chapterExamples", examples.length)}</span>
            ) : null}
            {files.length > 0 ? <span>{plural("chapterFiles1", "chapterFiles", files.length)}</span> : null}
            {practice.total > 0 ? (
              <span>{plural("practiceCount1", "practiceCount", practice.total)}</span>
            ) : null}
          </p>
          {ready.length > 0 ? (
            <div className="chapter-page__progress no-print">
              <Progress value={finished} max={ready.length} label={progressLabel} />
              <span>{progressLabel}</span>
            </div>
          ) : null}
          <div className="chapter-page__actions no-print">
            {next ? (
              <Link to={`/learn/${next.id}`} className="button button--primary button--lg">
                {finished === 0 ? t("chapterStart") : t("chapterContinue", { topic: titleOf(next, locale) })}
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : null}
            {practice.total > 0 ? (
              <Link
                to={`/practice/${node.id}`}
                className={`button button--lg${next ? " button--secondary" : " button--primary"}`}
              >
                <PencilLine size={18} aria-hidden /> {t("practiceChapter")}
              </Link>
            ) : null}
            <SaveButton nodeId={node.id} kind="chapter" title={titleOf(node, locale)} />
            {ready.length > 0 ? (
              saved ? (
                <span className="offline-pill">
                  <CheckCircle2 size={14} aria-hidden /> {t("offlineSavedSize", { kb: saved.sizeKb })}
                </span>
              ) : (
                <Button
                  variant="ghost"
                  icon={Download}
                  disabled={saving === "saving"}
                  onClick={() => void save()}
                >
                  {saving === "saving" ? t("offlineDownloading") : t("offlineDownload")}
                </Button>
              )
            ) : null}
          </div>
          {saving === "failed" ? <p className="offline-err no-print">{t("offlineDownloadFailed")}</p> : null}
          {ready.length > 0 && !next ? (
            <p className="chapter-page__done no-print">{t("chapterAllDone")}</p>
          ) : null}
        </div>
      </header>

      {sections.length > 1 ? (
        <nav className="hub-nav no-print" aria-label={t("chapterSections")}>
          <div className="hub-nav__inner">
            {sections.map((s) => (
              <a key={s} href={`#${s}`} aria-current={current === s ? "true" : undefined}>
                {sectionLabel[s]}
              </a>
            ))}
          </div>
        </nav>
      ) : null}

      <section id="topics" className="hub-section no-print" aria-labelledby="topics-title">
        <div className="band__inner chapter-page__narrow">
          <h2 id="topics-title" className="display-2">
            {sectionLabel.topics}
          </h2>
          {nothingYet ? (
            <div className="notice">
              <Clock size={20} aria-hidden />
              <p>{t("noLessonYet")}</p>
            </div>
          ) : null}
          <ol className="topics topics--card">
            {topics.map((topic) =>
              hasLearning(topic) ? (
                <li key={topic.id}>
                  <Link to={`/learn/${topic.id}`} className="topic-row">
                    {done.has(topic.id) ? (
                      <CheckCircle2 size={20} aria-label={t("done")} className="topic-row__done" />
                    ) : (
                      <Circle size={20} aria-hidden className="topic-row__todo" />
                    )}
                    <span className="topic-row__title">{titleOf(topic, locale)}</span>
                    <ChevronRight size={18} aria-hidden className="topic-row__chevron" />
                  </Link>
                </li>
              ) : (
                <li key={topic.id}>
                  <span className="topic-row topic-row--soon">
                    <Circle size={20} aria-hidden className="topic-row__todo" />
                    <span className="topic-row__title">{titleOf(topic, locale)}</span>
                    <span className="tag">{t("comingSoon")}</span>
                  </span>
                </li>
              ),
            )}
          </ol>
        </div>
      </section>

      {notes.length > 0 ? (
        <section id="notes" className="hub-section chapter-sheet" aria-labelledby="notes-title">
          <div className="band__inner chapter-page__narrow">
            <div className="chapter-page__section-head">
              <div>
                <h2 id="notes-title" className="display-2">
                  {sectionLabel.notes}
                </h2>
                <p className="band__lede no-print">{t("chapterNotesIntro")}</p>
              </div>
              <div className="chapter-page__tools no-print">
                {hasBoth ? <LangSwitch value={readIn} onChange={setReadIn} /> : null}
                <Button variant="secondary" icon={Printer} onClick={() => window.print()}>
                  {t("printSheet")}
                </Button>
              </div>
            </div>
            {byTopic(notes).map((group) => (
              <div key={group.node.id} className="chapter-group">
                {group.node.id !== node.id ? (
                  <h3 className="chapter-group__title">
                    <Link to={`/learn/${group.node.id}`}>{titleOf(group.node, readIn)}</Link>
                  </h3>
                ) : null}
                {group.entries.map(({ item }) => (
                  <ContentSection key={item.versionId} item={item} readIn={readIn} printable={false} bare />
                ))}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {examples.length > 0 ? (
        <section id="examples" className="hub-section no-print" aria-labelledby="examples-title">
          <div className="band__inner chapter-page__narrow">
            <div className="chapter-page__section-head">
              <div>
                <h2 id="examples-title" className="display-2">
                  {sectionLabel.examples}
                </h2>
                <p className="band__lede">{t("chapterExamplesIntro")}</p>
              </div>
              {hasBoth && notes.length === 0 ? (
                <div className="chapter-page__tools">
                  <LangSwitch value={readIn} onChange={setReadIn} />
                </div>
              ) : null}
            </div>
            {byTopic(examples).map((group) => (
              <div key={group.node.id} className="chapter-group">
                {group.node.id !== node.id ? (
                  <h3 className="chapter-group__title">
                    <Link to={`/learn/${group.node.id}`}>{titleOf(group.node, readIn)}</Link>
                  </h3>
                ) : null}
                {group.entries.map(({ item }) => (
                  <WorkedExample key={item.versionId} item={item} readIn={readIn} />
                ))}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {files.length > 0 ? (
        <section id="files" className="hub-section no-print" aria-labelledby="files-title">
          <div className="band__inner chapter-page__narrow">
            <h2 id="files-title" className="display-2">
              {sectionLabel.files}
            </h2>
            <p className="band__lede">{t("chapterFilesIntro")}</p>
            <div className="doc-list">
              {files.map(({ node: where, item }) => (
                <DocumentCard
                  key={item.versionId}
                  item={item}
                  description={<DocumentDescription item={item} readIn={locale} />}
                  {...(where.id !== node.id ? { context: titleOf(where, locale) } : {})}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {practice.total > 0 ? (
        <section id="practice" className="hub-section no-print" aria-labelledby="practice-title">
          <div className="band__inner chapter-page__narrow">
            <h2 id="practice-title" className="display-2">
              {sectionLabel.practice}
            </h2>
            <p className="band__lede">{t("chapterPracticeIntro")}</p>
            <Link to={`/practice/${node.id}`} className="practice-cta">
              <span className="practice-cta__icon" aria-hidden>
                <PencilLine size={22} />
              </span>
              <span className="practice-cta__text">
                <span className="practice-cta__title">{t("practiceChapter")}</span>
                <span className="practice-cta__sub">
                  {plural("practiceCount1", "practiceCount", practice.total)}
                  {practice.pastPaper > 0
                    ? ` · ${plural("chapterPastPaper1", "chapterPastPaper", practice.pastPaper)}`
                    : ""}
                </span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
