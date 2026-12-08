import "katex/dist/katex.min.css";
import type { PathNode } from "@elearning/contracts";
import { documentPreviewJpeg, documentSrc } from "@elearning/contracts/media-urls";
import { ArrowRight, Download } from "lucide-react";
import { Link, useParams } from "react-router";
import { FilePreview } from "../components/FilePreview.js";
import { FileList, sortFiles } from "../components/FileRow.js";
import { DocumentDescription } from "../components/LearnCards.js";
import { PdfViewer } from "../components/PdfViewer.js";
import { ReportButton } from "../components/ReportSheet.js";
import { Breadcrumbs, ErrorState, NotFound } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useFilePage } from "../lib/data.js";
import { useFileSize } from "../lib/file-size.js";
import { type StringKey, titleOf, useT } from "../lib/i18n.js";
import { classPath, programInfo, shortName } from "../lib/programs.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

const placeHref = (n: PathNode) =>
  n.kind === "subject" ? `/subjects/${n.id}` : n.kind === "topic" ? `/learn/${n.id}` : `/chapters/${n.id}`;

/** A safe file name for "Download": the title, without characters phones reject. */
const fileName = (title: string) =>
  `${
    title
      .replace(/[\\/:*?"<>|]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 120) || "Neponix"
  }.pdf`;

/**
 * A file's own page (D-083, D-130), `/files/:id`: the PDF read right here, with what it is, where it
 * belongs and the files beside it. One address per file, so it can be shared and found by search.
 */
export function FilePage() {
  const { id = "" } = useParams();
  const { t } = useT();
  const size = useFileSize();
  const query = useFilePage(id);
  const data = query.data;
  const file = data?.item.body.document;
  const typeLabel = file ? t(`docType_${file.type}` as StringKey) : "";
  const title = data ? data.item.meta.title?.trim() || typeLabel : null;
  const place = data?.path.at(-1);
  const info = data ? programInfo(data.program) : null;
  const subject = data?.path[0];
  const subjectName = subject ? shortName(titleOf(subject)) : "";
  const placeText = data
    ? data.path.map((p, i) => (i === 0 ? shortName(titleOf(p)) : titleOf(p))).join(" › ")
    : "";

  usePageMeta({
    title: title && info ? `${title} · ${info.name} ${subjectName} ${typeLabel} PDF` : null,
    description:
      data && file && info
        ? t("metaFile", {
            type: typeLabel,
            place: placeText,
            class: info.name,
            pages: t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages }),
          })
        : null,
  });
  useJsonLd(
    "file",
    data && file && title && info
      ? {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: title,
          learningResourceType: typeLabel,
          educationalLevel: info.name,
          inLanguage: file.language === "both" ? ["ne", "en"] : file.language,
          isAccessibleForFree: true,
          url: `${window.location.origin}/files/${data.item.itemId}`,
          ...(data.preview
            ? { thumbnailUrl: `${window.location.origin}${documentPreviewJpeg(file.assetId)}` }
            : {}),
          encoding: { "@type": "MediaObject", encodingFormat: "application/pdf" },
          provider: { "@type": "Organization", name: "Neponix", url: window.location.origin },
        }
      : null,
  );

  if (query.error)
    return query.error instanceof HttpError && query.error.status === 404 ? (
      <NotFound />
    ) : (
      <div className="container">
        <ErrorState onRetry={() => void query.refetch()} />
      </div>
    );
  if (!data || !file || !title || !place || !info)
    return (
      <div className="container page-head" aria-busy="true">
        <div className="skeleton skeleton--line" style={{ width: "30%" }} />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--card" />
      </div>
    );

  const src = documentSrc(file.assetId);
  const related = sortFiles(data.related.map((item) => ({ item })));

  return (
    <div className="container file-page">
      <Breadcrumbs
        items={[
          { label: info.name, to: classPath(data.program.code) },
          ...data.path.map((p, i) => ({
            label: i === 0 ? shortName(titleOf(p)) : titleOf(p),
            to: placeHref(p),
          })),
          { label: title },
        ]}
      />
      <header className="file-head">
        <div className="file-head__text">
          <p className="doc-head__eyebrow">
            {typeLabel} · {info.name} {subjectName}
          </p>
          <h1 className="file-head__title">{title}</h1>
          <p className="page-head__meta">
            <span>{t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages })}</span>
            <span>{size(file.bytes)}</span>
            <span>{t(`docLang_${file.language}` as StringKey)}</span>
          </p>
        </div>
        <div className="file-head__actions">
          <a href={src} download={fileName(title)} className="button button--secondary">
            <Download size={16} aria-hidden /> {t("docDownload")}
          </a>
          <ReportButton versionId={data.item.versionId} />
        </div>
      </header>

      <PdfViewer
        src={src}
        title={title}
        pages={file.pages}
        downloadName={fileName(title)}
        sizeText={size(file.bytes)}
        fallback={
          data.preview ? (
            <FilePreview
              assetId={file.assetId}
              width={data.preview.width}
              height={data.preview.height}
              title={title}
            />
          ) : null
        }
      />

      <div className="file-page__desc">
        <DocumentDescription item={data.item} readIn="en" />
      </div>

      <div className="file-page__below">
        <section aria-labelledby="file-place">
          <h2 id="file-place" className="h3">
            {t("filePlaceTitle")}
          </h2>
          <Link to={placeHref(place)} className="list-row file-page__place">
            <span className="list-row__body">
              <span className="list-row__title">{t("fileOpenPlace", { place: titleOf(place) })}</span>
              <span className="list-row__sub">
                {info.name} · {placeText}
              </span>
            </span>
            <ArrowRight size={18} aria-hidden className="list-row__end" />
          </Link>
        </section>
        {related.length > 0 ? (
          <section aria-labelledby="file-more">
            <h2 id="file-more" className="h3">
              {t("fileMoreTitle")}
            </h2>
            <FileList files={related} />
          </section>
        ) : null}
      </div>
    </div>
  );
}
