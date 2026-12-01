import "katex/dist/katex.min.css";
import type { PathNode } from "@elearning/contracts";
import { documentPreviewJpeg } from "@elearning/contracts/media-urls";
import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { DocumentCard } from "../components/DocumentCard.js";
import { FilePreview } from "../components/FilePreview.js";
import { DocumentDescription } from "../components/LearnCards.js";
import { Breadcrumbs, ErrorState, NotFound } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useFilePage } from "../lib/data.js";
import { type StringKey, titleOf, useT } from "../lib/i18n.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

const placeHref = (n: PathNode) =>
  n.kind === "subject" ? `/subjects/${n.id}` : n.kind === "topic" ? `/learn/${n.id}` : `/chapters/${n.id}`;

/**
 * A file's own page (D-083), `/files/:id`: what it is, where it belongs in the syllabus, Open and
 * Download, and the other files beside it. One address per file, so it can be shared on Viber or
 * Facebook and found by search ("SEE maths model question pdf").
 */
export function FilePage() {
  const { id = "" } = useParams();
  const { t, locale, n } = useT();
  const query = useFilePage(id);
  const data = query.data;
  const file = data?.item.body.document;
  const typeLabel = file ? t(`docType_${file.type}` as StringKey) : "";
  const title = data ? data.item.meta.title?.trim() || typeLabel : null;
  const place = data?.path.at(-1);
  const className = data ? (locale === "ne" ? data.program.nameNe : data.program.nameEn) : "";
  const placeText = data ? data.path.map((p) => titleOf(p, locale)).join(" › ") : "";

  const subject = data?.path[0];
  usePageMeta({
    title: title && subject ? `${title} · ${typeLabel} · ${titleOf(subject, locale)}` : null,
    description:
      data && file
        ? t("metaFile", {
            type: typeLabel,
            place: placeText,
            class: className,
            pages: t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages }),
          })
        : null,
  });
  useJsonLd(
    "file",
    data && file && title
      ? {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: title,
          learningResourceType: typeLabel,
          educationalLevel: className,
          inLanguage: file.language === "both" ? ["ne", "en"] : file.language,
          isAccessibleForFree: true,
          url: `${window.location.origin}/files/${data.item.itemId}`,
          ...(data.preview
            ? { thumbnailUrl: `${window.location.origin}${documentPreviewJpeg(file.assetId)}` }
            : {}),
          encoding: { "@type": "MediaObject", encodingFormat: "application/pdf" },
        }
      : null,
  );

  if (query.error)
    return query.error instanceof HttpError && query.error.status === 404 ? (
      <NotFound />
    ) : (
      <div className="page">
        <ErrorState onRetry={() => void query.refetch()} />
      </div>
    );
  if (!data || !file || !title || !place)
    return (
      <div className="page" aria-busy="true">
        <div className="skeleton skeleton--line" style={{ width: "30%" }} />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--card" />
      </div>
    );

  return (
    <div className="page file-page">
      <Breadcrumbs
        items={[
          { label: className, to: `/classes/${encodeURIComponent(data.program.code)}` },
          ...data.path.map((p) => ({ label: titleOf(p, locale), to: placeHref(p) })),
          { label: title },
        ]}
      />
      <p className="file-page__type">{typeLabel}</p>
      <h1 className="hero__title file-page__title">{title}</h1>
      <p className="file-page__where">
        {className} · {placeText}
      </p>

      <div className={data.preview ? "file-page__main file-page__main--preview" : "file-page__main"}>
        <DocumentCard
          item={data.item}
          onOwnPage
          description={<DocumentDescription item={data.item} readIn={locale} />}
        />
        {data.preview ? (
          <FilePreview
            assetId={file.assetId}
            width={data.preview.width}
            height={data.preview.height}
            title={title}
          />
        ) : null}
      </div>

      <section className="file-page__section" aria-labelledby="file-place">
        <h2 id="file-place" className="file-page__h2">
          {t("filePlaceTitle")}
        </h2>
        <Link to={placeHref(place)} className="file-page__place">
          <span>
            <strong>{t("fileOpenPlace", { place: titleOf(place, locale) })}</strong>
            <small>{placeText}</small>
          </span>
          <ArrowRight size={18} aria-hidden />
        </Link>
      </section>

      {data.related.length > 0 ? (
        <section className="file-page__section" aria-labelledby="file-more">
          <h2 id="file-more" className="file-page__h2">
            {t("fileMoreTitle")} <span className="file-page__count">({n(data.related.length)})</span>
          </h2>
          <div className="doc-list">
            {data.related.map((item) => (
              <DocumentCard key={item.versionId} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
