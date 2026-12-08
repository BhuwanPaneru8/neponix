import "../lib/strings/load-pages.js";
import type { CatalogProgram, OutlineNode } from "@elearning/contracts";
import { chapterPath, subjectPath, topicPath } from "@elearning/contracts/paths";
import { Link } from "react-router";
import { useCurriculum, useNodePage, useOutlineOf } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { hasLearning } from "../lib/outline.js";
import { classPath, programInfo, shortName } from "../lib/programs.js";

/** A subject with its class, found from the subject's id (cached with the rest of the site). */
export function useSubjectOutline(subjectId: string | undefined): {
  program: CatalogProgram | undefined;
  subject: OutlineNode | undefined;
} {
  const page = useNodePage(subjectId ?? "");
  const curriculumId = page.data?.node.curriculumId ?? null;
  const outline = useOutlineOf(curriculumId);
  const { catalog } = useCurriculum();
  return {
    program: catalog.data?.programs.find((p) => p.curriculumId === curriculumId),
    subject: outline.data?.subjects.find((s) => s.id === subjectId),
  };
}

/** Chapters of a subject in order; a subject without chapters counts as one. */
export const chaptersOf = (subject: OutlineNode) => subject.children.filter((c) => c.kind === "chapter");

/**
 * The reading sidebar (D-130, like a tutorial site's contents): the subject's chapters, with the
 * open chapter's topics listed under it. Wide screens only; phones use the pager and breadcrumbs.
 */
export function SubjectSidebar({
  program,
  subject,
  chapterId,
  topicId,
}: {
  program: CatalogProgram | undefined;
  subject: OutlineNode | undefined;
  chapterId?: string | undefined;
  topicId?: string | undefined;
}) {
  const { t } = useT();
  if (!subject) return null;
  return (
    <nav aria-label={t("sidebarLabel")} className="side-nav">
      <p className="side-nav__title">
        <Link to={subjectPath(subject)}>
          {program ? `${programInfo(program).name} · ` : ""}
          {shortName(titleOf(subject))}
        </Link>
      </p>
      <ol className="side-nav__list">
        {chaptersOf(subject).map((chapter) => {
          const open = chapter.id === chapterId;
          const topics = chapter.children.filter((x) => x.kind === "topic" && hasLearning(x));
          return (
            <li key={chapter.id}>
              <Link
                to={chapterPath(chapter)}
                className="side-nav__link"
                aria-current={open && !topicId ? "page" : undefined}
              >
                {titleOf(chapter)}
              </Link>
              {open && topics.length > 0 ? (
                <ol className="side-nav__sub">
                  {topics.map((topic) => (
                    <li key={topic.id}>
                      <Link
                        to={topicPath(topic)}
                        className="side-nav__link side-nav__link--sub"
                        aria-current={topic.id === topicId ? "page" : undefined}
                      >
                        {titleOf(topic)}
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          );
        })}
      </ol>
      {program ? (
        <p className="side-nav__foot">
          <Link to={classPath(program.code)} className="text-link">
            {t("sidebarAllSubjects", { class: programInfo(program).name })}
          </Link>
        </p>
      ) : null}
    </nav>
  );
}

/** Previous and next links at the end of a page. */
export function Pager({
  prev,
  next,
}: {
  prev?: { to: string; label: string } | undefined;
  next?: { to: string; label: string } | undefined;
}) {
  const { t } = useT();
  if (!prev && !next) return null;
  return (
    <nav className="pager no-print" aria-label={t("pagerLabel")}>
      {prev ? (
        <Link to={prev.to} className="pager__link pager__link--prev" rel="prev">
          <small>← {t("pagerPrev")}</small>
          <span>{prev.label}</span>
        </Link>
      ) : null}
      {next ? (
        <Link to={next.to} className="pager__link pager__link--next" rel="next">
          <small>{t("pagerNext")} →</small>
          <span>{next.label}</span>
        </Link>
      ) : null}
    </nav>
  );
}
