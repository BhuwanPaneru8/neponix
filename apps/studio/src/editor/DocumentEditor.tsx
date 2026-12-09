import {
  DOCUMENT_MIME_TYPES,
  type DocumentFile,
  type DocumentLanguage,
  type DocumentType,
  documentPreviewSrc,
  documentSrc,
  MAX_DOCUMENT_BYTES,
} from "@elearning/contracts";
import { useMutation } from "@tanstack/react-query";
import { ExternalLink, FileText, Upload } from "lucide-react";
import { useId, useRef, useState } from "react";
import { api } from "../api/studio.js";
import { Button, ErrorNote, Field } from "../components/ui.js";

/** First-page thumbnail for an uploaded PDF in Studio, falling back cleanly if preview is missing. */
export function DocumentThumb({ assetId }: { assetId: string }) {
  const [failedId, setFailedId] = useState<string | null>(null);
  if (failedId === assetId) {
    return (
      <span className="type-icon type-icon--document" aria-hidden>
        <FileText size={16} />
      </span>
    );
  }
  return (
    <span className="document-editor__thumb" aria-hidden="true">
      <img
        src={documentPreviewSrc(assetId, 320)}
        alt=""
        width={44}
        height={58}
        loading="lazy"
        decoding="async"
        onError={() => setFailedId(assetId)}
      />
    </span>
  );
}

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  notes: "Notes",
  formula_sheet: "Formula sheet",
  model_paper: "Model question paper",
  past_paper: "Past exam paper",
  solutions: "Solutions",
  worksheet: "Worksheet",
  syllabus: "Syllabus",
  other: "Other",
};

export const LANGUAGE_LABELS: Record<DocumentLanguage, string> = {
  ne: "नेपाली",
  en: "English",
  both: "नेपाली and English",
};

export const formatBytes = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/**
 * The PDF behind a document item (D-076): upload or replace the file, and say what it is and which
 * language it is in. The server checks the file and records its true size and page count.
 */
export function DocumentEditor({
  value,
  onChange,
}: {
  value: DocumentFile | undefined;
  onChange: (file: DocumentFile) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const hintId = useId();
  const upload = useMutation({
    mutationFn: (file: File) => {
      if (file.size > MAX_DOCUMENT_BYTES) {
        throw new Error(
          `The file is ${formatBytes(file.size)}; the limit is ${formatBytes(MAX_DOCUMENT_BYTES)}.`,
        );
      }
      return api.uploadDocument(file);
    },
    onSuccess: (asset) =>
      onChange({
        assetId: asset.id,
        type: value?.type ?? "notes",
        language: value?.language ?? "ne",
        pages: asset.pages ?? 1,
        bytes: asset.bytes ?? 1,
      }),
  });
  const pick = (
    <>
      <input
        ref={input}
        type="file"
        accept={DOCUMENT_MIME_TYPES.join(",")}
        className="visually-hidden"
        aria-describedby={hintId}
        tabIndex={-1}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) upload.mutate(file);
          e.target.value = "";
        }}
      />
      <Button
        icon={Upload}
        variant={value ? "secondary" : "primary"}
        loading={upload.isPending}
        onClick={() => input.current?.click()}
      >
        {value ? "Replace PDF" : "Upload PDF"}
      </Button>
    </>
  );
  return (
    <div className="document-editor">
      {value ? (
        <div className="document-editor__file">
          <DocumentThumb assetId={value.assetId} />
          <span className="grow">
            <strong>PDF</strong>
            <span className="muted">
              {" "}
              · {value.pages} {value.pages === 1 ? "page" : "pages"} · {formatBytes(value.bytes)}
            </span>
          </span>
          <a
            href={documentSrc(value.assetId)}
            target="_blank"
            rel="noreferrer"
            className="button button--ghost button--sm"
          >
            <ExternalLink size={14} aria-hidden /> Open
          </a>
          {pick}
        </div>
      ) : (
        <div className="document-editor__empty">{pick}</div>
      )}
      <p id={hintId} className="field__hint">
        PDF only, up to {formatBytes(MAX_DOCUMENT_BYTES)}. Remove any password first. Students see the page
        count and size before they download, so keep scans compressed.
      </p>
      {upload.error ? <ErrorNote error={upload.error} /> : null}
      {value ? (
        <div className="row row--wrap">
          <Field label="What is it?">
            <select
              value={value.type}
              onChange={(e) => onChange({ ...value, type: e.target.value as DocumentType })}
            >
              {Object.entries(DOCUMENT_TYPE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Language of the file">
            <select
              value={value.language}
              onChange={(e) => onChange({ ...value, language: e.target.value as DocumentLanguage })}
            >
              {Object.entries(LANGUAGE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      ) : null}
    </div>
  );
}
