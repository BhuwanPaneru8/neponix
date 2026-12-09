import "../lib/strings/load-pages.js";
import type { CatalogProgram, FileHit, OutlineNode } from "@elearning/contracts";
import { chapterPath, filePath, subjectPath, topicPath } from "@elearning/contracts/paths";
import { matchScore } from "@elearning/contracts/search";
import { BookOpen, ChevronRight, Files, FileText, Layers, SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { FileThumb } from "../components/FileRow.js";
import { SearchBox } from "../components/Shell.js";
import { EmptyState, ErrorState, Skeleton } from "../components/ui.js";
import { useAllOutlines, useFileSearch } from "../lib/data.js";
import { useFileSize } from "../lib/file-size.js";
import { otherTitleOf, type StringKey, titleOf, useT } from "../lib/i18n.js";
import { hasLearning } from "../lib/outline.js";
import { programInfo } from "../lib/programs.js";
import { useOpenFile } from "../lib/reader.js";
import { useDocumentTitle } from "../lib/title.js";

type Group = "subjects" | "chapters" | "topics" | "files";
type GroupFilter = "all" | Group;
interface Hit {
  node: OutlineNode;
  group: Group;
  program: CatalogProgram;
  subject: OutlineNode;
  trail: OutlineNode[];
  score: number;
}

const GROUPS: { key: Group; label: StringKey; icon: typeof BookOpen }[] = [
  { key: "subjects", label: "searchGroupSubjects", icon: BookOpen },
  { key: "chapters", label: "searchGroupChapters", icon: Layers },
  { key: "topics", label: "searchGroupTopics", icon: FileText },
  { key: "files", label: "searchGroupFiles", icon: Files },
];
const MAX_PER_GROUP = 20;

/**
 * Site search (D-067): every class's syllabus, matched on the phone from the outlines it already
 * has, and published files, matched by the API (D-085) because the phone has no list of them.
 */
export function SearchPage() {
  const { t } = useT();
  const [params] = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  const [kindFilter, setKindFilter] = useState<GroupFilter>("all");
  const [classFilter, setClassFilter] = useState<string>("");
  useDocumentTitle(query ? `${query} · ${t("searchTitle")}` : t("searchTitle"));
  const { entries, isLoading, error, catalog } = useAllOutlines();
  const files = useFileSearch(query);

  // Reset narrowing filters when the search text changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset filters on query change by design.
  useEffect(() => {
    setKindFilter("all");
    setClassFilter("");
  }, [query]);

  const hits: Hit[] = [];
  if (query) {
    for (const { program, outline } of entries) {
      for (const subject of outline?.subjects ?? []) {
        const walk = (node: OutlineNode, trail: OutlineNode[]) => {
          const score = matchScore(query, [node.titleNe, node.titleEn, node.code]);
          if (score > 0) {
            const group: Group =
              node.kind === "subject" ? "subjects" : node.kind === "topic" ? "topics" : "chapters";
            hits.push({ node, group, program, subject, trail, score });
          }
          for (const child of node.children) walk(child, [...trail, node]);
        };
        walk(subject, []);
      }
    }
    hits.sort((a, b) => b.score - a.score);
  }
  const allFileHits = files.data?.results ?? [];

  const availableClasses = new Map<string, string>();
  for (const h of hits) availableClasses.set(h.program.code, programInfo(h.program).name);
  for (const f of allFileHits) availableClasses.set(f.program.code, programInfo(f.program).name);

  const classScopedHits = classFilter ? hits.filter((h) => h.program.code === classFilter) : hits;
  const classScopedFiles = classFilter
    ? allFileHits.filter((f) => f.program.code === classFilter)
    : allFileHits;

  const filteredHits =
    kindFilter === "all" || kindFilter === "files"
      ? kindFilter === "files"
        ? []
        : classScopedHits
      : classScopedHits.filter((h) => h.group === kindFilter);
  const filteredFiles = kindFilter === "all" || kindFilter === "files" ? classScopedFiles : [];

  // The API ranks files the same way; its best score orders the groups (files rank first for
  // "model question 2081", chapters first for "sets").
  const fileBest = filteredFiles.length > 0 ? matchScore(query, [filteredFiles[0]?.title ?? ""]) || 1 : 0;
  const groups = GROUPS.map((g, order) => {
    const best =
      g.key === "files"
        ? fileBest
        : Math.max(0, ...filteredHits.filter((h) => h.group === g.key).map((h) => h.score));
    return { ...g, best, order };
  })
    .filter((g) => g.best > 0)
    .sort((a, b) => b.best - a.best || a.order - b.order);

  const rawTotal = hits.length + allFileHits.length;
  const shownTotal = filteredHits.length + filteredFiles.length;
  const filesPending = files.isLoading;

  const groupCount = (key: Group) =>
    key === "files" ? classScopedFiles.length : classScopedHits.filter((h) => h.group === key).length;

  return (
    <div className="page">
      <h1 className="page-title">{t("searchTitle")}</h1>
      <SearchBox className="search-page__box" autoFocus={!query} />
      {!query ? (
        <div className="search-empty-tools stack">
          <p className="muted search-page__hint">{t("searchHint")}</p>
          <p className="muted">{t("searchQuickQueries")}</p>
          <section className="search-quick" aria-labelledby="search-quick-title">
            <h2 id="search-quick-title" className="h3">
              {t("searchQuickTitle")}
            </h2>
            <div className="search-quick__links">
              <Link to="/model-papers" className="button button--secondary button--sm">
                {t("navPapers")}
              </Link>
              <Link to="/gpa-calculator" className="button button--secondary button--sm">
                {t("navGpa")}
              </Link>
              <Link to="/exam-calendar" className="button button--secondary button--sm">
                {t("navExamCalendar")}
              </Link>
              <Link to="/tests/create" className="button button--secondary button--sm">
                {t("testsCreateTitle")}
              </Link>
            </div>
          </section>
        </div>
      ) : error && allFileHits.length === 0 ? (
        <ErrorState onRetry={() => void catalog.refetch()} />
      ) : (isLoading || filesPending) && rawTotal === 0 ? (
        <Skeleton lines={5} />
      ) : rawTotal === 0 ? (
        <>
          <EmptyState icon={SearchX} title={t("searchNoResults", { q: query })}>
            <p>{t("searchNoResultsHint")}</p>
            <Link to="/subjects" className="button button--primary">
              {t("landingBrowse")}
            </Link>
          </EmptyState>
          {files.isError ? <p className="muted search-page__hint">{t("searchFilesFailed")}</p> : null}
        </>
      ) : (
        <>
          <div className="search-toolbar">
            <div className="directory-tabs" role="tablist" aria-label={t("searchTitle")}>
              <button
                type="button"
                role="tab"
                aria-selected={kindFilter === "all"}
                className="directory-tabs__tab"
                onClick={() => setKindFilter("all")}
              >
                {t("searchFilterAll", { n: classScopedHits.length + classScopedFiles.length })}
              </button>
              {GROUPS.map((g) => {
                const count = groupCount(g.key);
                if (count === 0) return null;
                return (
                  <button
                    key={g.key}
                    type="button"
                    role="tab"
                    aria-selected={kindFilter === g.key}
                    className="directory-tabs__tab"
                    onClick={() => setKindFilter(g.key)}
                  >
                    {t(g.label)} ({count})
                  </button>
                );
              })}
            </div>
            {availableClasses.size > 1 ? (
              <select
                className="search-class-select"
                aria-label={t("searchFilterClass")}
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
              >
                <option value="">{t("searchAllClasses")}</option>
                {[...availableClasses.entries()].map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            ) : null}
          </div>

          <p className="subtle search-page__count" role="status">
            {shownTotal === 1
              ? t("searchResultsFor1", { q: query })
              : t("searchResultsFor", { q: query, n: shownTotal })}
          </p>

          {shownTotal === 0 ? (
            <div className="stack">
              <p className="muted">{t("searchFilterEmpty")}</p>
              <div>
                <button
                  type="button"
                  className="button button--secondary button--sm"
                  onClick={() => {
                    setKindFilter("all");
                    setClassFilter("");
                  }}
                >
                  {t("searchResetFilters")}
                </button>
              </div>
            </div>
          ) : (
            groups.map(({ key, label, icon: Icon }) => (
              <section key={key} className="section" aria-labelledby={`results-${key}`}>
                <h2 id={`results-${key}`} className="section__title">
                  <Icon size={18} aria-hidden className="inline-icon" /> {t(label)}
                </h2>
                <ul className="result-list">
                  {key === "files"
                    ? filteredFiles.map((hit) => (
                        <li key={hit.itemId}>
                          <FileResultRow hit={hit} />
                        </li>
                      ))
                    : filteredHits
                        .filter((h) => h.group === key)
                        .slice(0, MAX_PER_GROUP)
                        .map((hit) => (
                          <li key={hit.node.id}>
                            <ResultRow hit={hit} />
                          </li>
                        ))}
                </ul>
              </section>
            ))
          )}
          {files.isError ? <p className="muted search-page__hint">{t("searchFilesFailed")}</p> : null}
          {filesPending ? <Skeleton lines={2} /> : null}
        </>
      )}
    </div>
  );
}

function ResultRow({ hit }: { hit: Hit }) {
  const { t, locale } = useT();
  const { node, group, program, subject, trail } = hit;
  const to =
    group === "topics" ? topicPath(node) : group === "chapters" ? chapterPath(node) : subjectPath(subject);
  const where = [programInfo(program).name, ...trail.map((n) => titleOf(n, locale))];
  const soon = group === "topics" && !hasLearning(node);
  return (
    <Link to={to} className="result-row">
      <span className="result-row__text">
        <span className="result-row__title">{titleOf(node, locale)}</span>
        <span className="result-row__other" lang={locale === "ne" ? "en" : "ne"}>
          {otherTitleOf(node, locale)}
        </span>
        <span className="result-row__where">{where.join(" › ")}</span>
      </span>
      {soon ? <span className="tag">{t("comingSoon")}</span> : null}
      <ChevronRight size={18} aria-hidden className="result-row__chevron" />
    </Link>
  );
}

/** A file result (D-085): what it is, how big, and where it sits; opens in the reader (D-134). */
function FileResultRow({ hit }: { hit: FileHit }) {
  const { t, locale } = useT();
  const size = useFileSize();
  const openFile = useOpenFile();
  const type = t(`docType_${hit.type}` as StringKey);
  const where = [programInfo(hit.program).name, ...hit.path.map((n) => titleOf(n, locale))];
  return (
    <Link
      to={filePath({ itemId: hit.itemId, title: hit.title })}
      onClick={openFile(hit.itemId)}
      className="result-row"
    >
      <FileThumb assetId={hit.assetId} type={hit.type} />
      <span className="result-row__text">
        <span className="result-row__title">{hit.title || type}</span>
        <span className="result-row__other">
          {[type, t(hit.pages === 1 ? "docPages1" : "docPages", { n: hit.pages }), size(hit.bytes)].join(
            " · ",
          )}
        </span>
        <span className="result-row__where">{where.join(" › ")}</span>
      </span>
      <span className="tag">PDF</span>
      <ChevronRight size={18} aria-hidden className="result-row__chevron" />
    </Link>
  );
}
