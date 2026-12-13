import "../lib/strings/load-pages.js";
import { Link, useParams } from "react-router";
import { Breadcrumbs, ErrorState, NotFound, Skeleton } from "../components/ui.js";
import { useCurriculum, useOutlineOf } from "../lib/data.js";
import { useT } from "../lib/i18n.js";
import { updatePrefs, usePrefs } from "../lib/prefs.js";
import { programInfo, syllabusLabel } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";
import { SubjectCard } from "./Home.js";

/** "1 chapter", "12 chapters"; a missing count (older cached data) reads as 0. */
const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;

/**
 * A class page (D-072, restyled in D-130, simplified in D-161): the class's subjects and nothing
 * else in the way. Each subject opens on its four tabs (PDF notes, Digital notes, Model papers,
 * Practice & tests); other classes are one tap away in the header menu. `/classes/:code`.
 */
export function ClassHub() {
  const { code = "" } = useParams();
  const { t } = useT();
  const prefs = usePrefs();
  const { catalog } = useCurriculum();
  const program = (catalog.data?.programs ?? []).find((p) => p.code === code);
  const outline = useOutlineOf(program?.curriculumId ?? null);
  const info = program ? programInfo(program) : null;
  const name = info ? `${info.name}${info.board && info.main ? ` (${info.board})` : ""}` : null;
  usePageMeta({
    title: name ? `${name} notes, model papers and practice` : null,
    description: name ? t("metaClass", { class: name }) : null,
  });

  if (catalog.error || outline.error)
    return (
      <div className="container">
        <ErrorState onRetry={() => void (catalog.error ? catalog.refetch() : outline.refetch())} />
      </div>
    );
  if (catalog.isPending || (program && outline.isPending))
    return (
      <div className="container page-head route-fallback">
        <Skeleton lines={8} />
      </div>
    );
  if (!program || !outline.data || !info) return <NotFound />;

  const subjects = outline.data.subjects;
  const chapters = subjects.reduce((n, s) => n + s.children.filter((c) => c.kind === "chapter").length, 0);
  const pdfs = subjects.reduce((n, s) => n + s.counts.resources, 0);
  const done = new Set(prefs.doneTopics);
  const isMine = prefs.curriculumId === program.curriculumId;

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: info.name }]} />
          {info.board ? <p className="page-head__eyebrow">{info.board}</p> : null}
          <h1 className="page-head__title">{info.name}</h1>
          <p className="page-head__meta">
            <span>{plural(subjects.length, "subject", "subjects")}</span>
            <span>{plural(chapters, "chapter", "chapters")}</span>
            {pdfs > 0 ? <span>{plural(pdfs, "PDF", "PDFs")}</span> : null}
            {syllabusLabel(program.versionLabel) ? <span>{syllabusLabel(program.versionLabel)}</span> : null}
          </p>
          <div className="page-head__actions">
            {isMine ? (
              <span className="badge badge--done">{t("hubIsMine")}</span>
            ) : (
              <button
                type="button"
                className="button button--secondary button--sm"
                onClick={() =>
                  updatePrefs({ curriculumId: program.curriculumId, subjects: [], lastTopic: null })
                }
              >
                {t("hubSetMine")}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container page-body stack-lg">
        <section aria-labelledby="subjects-title">
          <h2 id="subjects-title" className="h2">
            {t("hubSubjectsTitle")}
          </h2>
          <p className="h2-lead">{t("hubSubjectsLead")}</p>
          <div className="card-grid card-grid--3">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} done={done} />
            ))}
          </div>
        </section>
        <p className="directory__links">
          <Link to={`/model-papers?class=${encodeURIComponent(program.code)}`} className="text-link">
            {t("homeClassPapers", { name: info.name })} →
          </Link>
          <Link to={`/tests?class=${encodeURIComponent(program.code)}`} className="text-link">
            {t("homeClassTests", { name: info.name })} →
          </Link>
        </p>
      </div>
    </>
  );
}
