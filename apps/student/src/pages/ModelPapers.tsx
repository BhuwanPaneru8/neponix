import "../lib/strings/load-pages.js";
import { subjectPath } from "@elearning/contracts/paths";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router";
import { FileList } from "../components/FileRow.js";
import { Breadcrumbs, ErrorState, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { titleOf, useT } from "../lib/i18n.js";
import { classPath, programInfo, shortName } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";

/**
 * Every model paper in one place (D-133), `/model-papers`: one tab per class, then each subject's
 * papers, each sitting just above its solutions. `?class=<code>` opens a class directly.
 */
export function ModelPapers() {
  const { t } = useT();
  const [params, setParams] = useSearchParams();
  const papers = useQuery({
    queryKey: ["model-papers"],
    queryFn: ({ signal }) => api.modelPapers(signal),
    staleTime: 10 * 60_000,
  });
  usePageMeta({ title: t("papersPageTitle"), description: t("papersPageDescription") });

  const programs = papers.data?.programs ?? [];
  const current = programs.find((p) => p.program.code === params.get("class")) ?? programs[0];
  // Solutions belong to a paper, so only the papers are counted.
  const count = (p: (typeof programs)[number]) =>
    p.subjects.reduce((n, s) => n + s.items.filter((i) => i.body.document?.type !== "solutions").length, 0);

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("navPapers") }]} />
          <h1 className="page-head__title">{t("navPapers")}</h1>
          <p className="page-head__lead">{t("papersPageLead")}</p>
          <div className="page-head__actions">
            <Link to="/exams" className="button button--secondary button--sm">
              {t("papersMockLink")}
            </Link>
          </div>
        </div>
      </div>
      <div className="container page-body">
        {papers.error ? (
          <ErrorState onRetry={() => void papers.refetch()} />
        ) : papers.isPending ? (
          <Skeleton lines={8} />
        ) : !current ? (
          <p className="muted">{t("viewPapersEmpty")}</p>
        ) : (
          <>
            <div className="directory-tabs" role="tablist" aria-label={t("navPapers")}>
              {programs.map((p) => {
                const selected = p.program.code === current.program.code;
                return (
                  <button
                    key={p.program.id}
                    type="button"
                    role="tab"
                    id={`papers-tab-${p.program.code}`}
                    aria-selected={selected}
                    aria-controls="papers-panel"
                    tabIndex={selected ? 0 : -1}
                    className="directory-tabs__tab"
                    onClick={() => setParams({ class: p.program.code }, { replace: true })}
                  >
                    {programInfo(p.program).name}
                  </button>
                );
              })}
            </div>
            <div
              id="papers-panel"
              role="tabpanel"
              aria-labelledby={`papers-tab-${current.program.code}`}
              className="papers-panel stack-lg"
            >
              <p className="muted">
                {t("papersCount", { n: count(current), name: programInfo(current.program).name })}{" "}
                <Link to={classPath(current.program.code)} className="text-link">
                  {t("homeOpenClass", { name: programInfo(current.program).name })} →
                </Link>
              </p>
              {current.subjects.map(({ subject, items }) => (
                <section key={subject.id} aria-labelledby={`papers-${subject.id}`}>
                  <h2 id={`papers-${subject.id}`} className="h3 notes-group__title">
                    <Link to={`${subjectPath(subject)}?view=papers`}>{shortName(titleOf(subject))}</Link>
                  </h2>
                  <FileList files={items.map((item) => ({ item }))} shortTitles />
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
