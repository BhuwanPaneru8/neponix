import type { CatalogProgram, OutlineNode } from "@elearning/contracts";
import { BookOpen, ChevronRight, FileText, Layers, SearchX } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { SearchBox } from "../components/Shell.js";
import { EmptyState, ErrorState, Skeleton } from "../components/ui.js";
import { useAllOutlines } from "../lib/data.js";
import { otherTitleOf, type StringKey, titleOf, useT } from "../lib/i18n.js";
import { hasLearning } from "../lib/outline.js";
import { useDocumentTitle } from "../lib/title.js";

type Group = "subjects" | "chapters" | "topics";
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
];
const MAX_PER_GROUP = 20;

/** Lower-case, accents removed, single spaces: "Venn  Diagrams" and "venn diagrams" match. */
export function normalise(text: string): string {
  return text.toLocaleLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
}

/** 3 = a title starts with the query, 2 = a word starts with it, 1 = every word appears, 0 = no match. */
export function matchScore(query: string, titles: string[]): number {
  const q = normalise(query);
  if (!q) return 0;
  const words = q.split(" ");
  let best = 0;
  for (const raw of titles) {
    const title = normalise(raw);
    if (title.startsWith(q)) best = Math.max(best, 3);
    else if (title.includes(` ${q}`)) best = Math.max(best, 2);
    else if (words.every((w) => title.includes(w))) best = Math.max(best, 1);
  }
  return best;
}

/** Site search across every class's published syllabus (D-067). */
export function SearchPage() {
  const { t } = useT();
  const [params] = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  useDocumentTitle(query ? `${query} · ${t("searchTitle")}` : t("searchTitle"));
  const { entries, isLoading, error, catalog } = useAllOutlines();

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

  return (
    <div className="page">
      <h1 className="page-title">{t("searchTitle")}</h1>
      <SearchBox className="search-page__box" autoFocus={!query} />
      {!query ? (
        <p className="muted search-page__hint">{t("searchHint")}</p>
      ) : error ? (
        <ErrorState onRetry={() => void catalog.refetch()} />
      ) : isLoading ? (
        <Skeleton lines={5} />
      ) : hits.length === 0 ? (
        <EmptyState icon={SearchX} title={t("searchNoResults", { q: query })}>
          <p>{t("searchNoResultsHint")}</p>
          <Link to="/subjects" className="button button--primary">
            {t("landingBrowse")}
          </Link>
        </EmptyState>
      ) : (
        <>
          <p className="subtle search-page__count" role="status">
            {hits.length === 1
              ? t("searchResultsFor1", { q: query })
              : t("searchResultsFor", { q: query, n: hits.length })}
          </p>
          {GROUPS.map(({ key, label, icon: Icon }) => {
            const list = hits.filter((h) => h.group === key).slice(0, MAX_PER_GROUP);
            if (list.length === 0) return null;
            return (
              <section key={key} className="section" aria-labelledby={`results-${key}`}>
                <h2 id={`results-${key}`} className="section__title">
                  <Icon size={18} aria-hidden className="inline-icon" /> {t(label)}
                </h2>
                <ul className="result-list">
                  {list.map((hit) => (
                    <li key={hit.node.id}>
                      <ResultRow hit={hit} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}

function ResultRow({ hit }: { hit: Hit }) {
  const { t, locale } = useT();
  const { node, group, program, subject, trail } = hit;
  const to =
    group === "topics"
      ? `/learn/${node.id}`
      : group === "chapters"
        ? `/chapters/${node.id}`
        : `/subjects/${subject.id}`;
  const where = [locale === "ne" ? program.nameNe : program.nameEn, ...trail.map((n) => titleOf(n, locale))];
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
