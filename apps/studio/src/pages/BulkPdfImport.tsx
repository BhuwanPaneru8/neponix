import {
  DOCUMENT_MIME_TYPES,
  type DocumentLanguage,
  type DocumentType,
  MAX_DOCUMENT_BYTES,
  type NodeTree,
} from "@elearning/contracts";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, CircleAlert, FileText, FileUp, LoaderCircle, Trash2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { api } from "../api/studio.js";
import { CurriculumPicker } from "../components/CurriculumPicker.js";
import { useToast } from "../components/feedback.js";
import { Alert, Button, Card, Field } from "../components/ui.js";
import {
  DOCUMENT_TYPE_LABELS,
  DocumentThumb,
  formatBytes,
  LANGUAGE_LABELS,
} from "../editor/DocumentEditor.js";

type QueueStatus = "queued" | "uploading" | "done" | "error";

interface QueuedPdf {
  localId: string;
  file: File;
  title: string;
  type: DocumentType;
  language: DocumentLanguage;
  status: QueueStatus;
  error?: string | undefined;
  itemId?: string | undefined;
  assetId?: string | undefined;
  submitted?: boolean | undefined;
}

/** Derives a readable document title from a PDF filename. */
export function titleFromFilename(name: string): string {
  const clean = name
    .replace(/\.pdf$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return "Untitled document";
  const capitalized = /^[a-z]/.test(clean) ? clean.charAt(0).toUpperCase() + clean.slice(1) : clean;
  return capitalized.slice(0, 200);
}

/** Flattens curriculum nodes into readable Subject › Chapter › Topic options. */
export function flattenTreeNodes(nodes: NodeTree[], prefix: string[] = []): { id: string; label: string }[] {
  const out: { id: string; label: string }[] = [];
  for (const node of nodes) {
    const labelPart = node.titleEn || node.titleNe;
    const path = [...prefix, labelPart];
    out.push({ id: node.id, label: path.join(" › ") });
    if (node.children.length > 0) {
      out.push(...flattenTreeNodes(node.children, path));
    }
  }
  return out;
}

function isPdfFile(file: File): boolean {
  return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
}

let seq = 0;
const nextLocalId = () => `pdf-${++seq}`;

/** Bulk upload workflow for multiple PDFs: upload, create document items, place on syllabus, optionally submit. */
export function BulkPdfImport({
  curriculumId,
  onPickCurriculum,
  tree,
}: {
  curriculumId: string | null;
  onPickCurriculum: (c: { id: string } | null) => void;
  tree: NodeTree[] | undefined;
}) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);

  const [nodeId, setNodeId] = useState("");
  const [defaultType, setDefaultType] = useState<DocumentType>("notes");
  const [defaultLanguage, setDefaultLanguage] = useState<DocumentLanguage>("ne");
  const [submitForReview, setSubmitForReview] = useState(false);
  const [queue, setQueue] = useState<QueuedPdf[]>([]);
  const [running, setRunning] = useState(false);

  // Reset selected placement node when the curriculum changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: curriculumId triggers reset cleanly.
  useEffect(() => {
    setNodeId("");
  }, [curriculumId]);

  const nodeOptions = tree ? flattenTreeNodes(tree) : [];

  const enqueueFiles = (files: FileList | File[]) => {
    const list = Array.from(files);
    if (list.length === 0) return;
    const next: QueuedPdf[] = list.map((file) => {
      if (!isPdfFile(file)) {
        return {
          localId: nextLocalId(),
          file,
          title: titleFromFilename(file.name),
          type: defaultType,
          language: defaultLanguage,
          status: "error",
          error: "Only PDF files are supported.",
        };
      }
      if (file.size > MAX_DOCUMENT_BYTES) {
        return {
          localId: nextLocalId(),
          file,
          title: titleFromFilename(file.name),
          type: defaultType,
          language: defaultLanguage,
          status: "error",
          error: `Exceeds ${formatBytes(MAX_DOCUMENT_BYTES)} limit (${formatBytes(file.size)}).`,
        };
      }
      return {
        localId: nextLocalId(),
        file,
        title: titleFromFilename(file.name),
        type: defaultType,
        language: defaultLanguage,
        status: "queued",
      };
    });
    setQueue((prev) => [...prev, ...next]);
  };

  const updateRow = (localId: string, patch: Partial<QueuedPdf>) => {
    setQueue((prev) => prev.map((row) => (row.localId === localId ? { ...row, ...patch } : row)));
  };

  const removeRow = (localId: string) => {
    setQueue((prev) => prev.filter((row) => row.localId !== localId));
  };

  const queuedCount = queue.filter((q) => q.status === "queued").length;
  const doneCount = queue.filter((q) => q.status === "done").length;
  const errorCount = queue.filter((q) => q.status === "error").length;

  const handleUploadAll = async () => {
    const targets = queue.filter((q) => q.status === "queued");
    if (targets.length === 0 || running) return;
    setRunning(true);
    let uploaded = 0;

    try {
      for (const row of targets) {
        const cleanTitle = row.title.trim();
        if (!cleanTitle) {
          updateRow(row.localId, { status: "error", error: "Add a title before uploading." });
          continue;
        }
        updateRow(row.localId, { status: "uploading", error: undefined });
        try {
          const asset = await api.uploadDocument(row.file);
          const version = await api.createItem({ kind: "document", questionType: null });
          await api.updateVersion(version.id, {
            body: {
              document: {
                assetId: asset.id,
                type: row.type,
                language: row.language,
                pages: asset.pages ?? 1,
                bytes: asset.bytes ?? Math.max(1, row.file.size),
              },
            },
            meta: { title: cleanTitle },
          });
          if (nodeId) {
            await api.place(version.itemId, { nodeId, role: "resource" });
          }
          if (submitForReview) {
            await api.submit(version.id);
          }
          uploaded += 1;
          updateRow(row.localId, {
            status: "done",
            itemId: version.itemId,
            assetId: asset.id,
            submitted: submitForReview,
            error: undefined,
          });
        } catch (err) {
          updateRow(row.localId, {
            status: "error",
            error: err instanceof Error ? err.message : "Upload failed.",
          });
        }
      }

      if (uploaded > 0) {
        for (const key of ["items", "counts", "review-queue"]) {
          await queryClient.invalidateQueries({ queryKey: [key] });
        }
        toast(`Uploaded ${uploaded} ${uploaded === 1 ? "PDF document" : "PDF documents"}`);
      }
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="steps">
      <Card>
        <div className="step-card">
          <span className="step-card__n">1</span>
          <div className="stack stack--sm">
            <h2 className="card__title">Defaults &amp; syllabus placement</h2>
            <p className="muted">
              Choose the curriculum topic, default document type and language for newly queued PDFs. You can
              override each row before uploading.
            </p>
            <div className="row row--wrap" style={{ alignItems: "flex-end" }}>
              <CurriculumPicker curriculumId={curriculumId} onChange={onPickCurriculum} />
              <Field label="Place under topic (optional)">
                <select
                  aria-label="Place under topic"
                  value={nodeId}
                  disabled={!curriculumId || nodeOptions.length === 0 || running}
                  onChange={(e) => setNodeId(e.target.value)}
                >
                  <option value="">Do not place yet</option>
                  {nodeOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="row row--wrap">
              <Field label="Default type">
                <select
                  aria-label="Default document type"
                  value={defaultType}
                  disabled={running}
                  onChange={(e) => setDefaultType(e.target.value as DocumentType)}
                >
                  {Object.entries(DOCUMENT_TYPE_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Default language">
                <select
                  aria-label="Default language"
                  value={defaultLanguage}
                  disabled={running}
                  onChange={(e) => setDefaultLanguage(e.target.value as DocumentLanguage)}
                >
                  {Object.entries(LANGUAGE_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <label className="check">
              <input
                type="checkbox"
                checked={submitForReview}
                disabled={running}
                onChange={(e) => setSubmitForReview(e.target.checked)}
              />
              Submit uploaded documents straight to review
            </label>
          </div>
        </div>
      </Card>

      <Card>
        <div className="step-card">
          <span className="step-card__n">2</span>
          <div className="stack">
            <h2 className="card__title">Choose PDF files</h2>
            <button
              type="button"
              className="dropzone"
              disabled={running}
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (!running) enqueueFiles(e.dataTransfer.files);
              }}
            >
              <span className="dropzone__icon">
                <FileUp size={22} aria-hidden />
              </span>
              <strong>Drop PDF files here, or choose multiple files</strong>
              <span className="subtle">
                Up to {formatBytes(MAX_DOCUMENT_BYTES)} per PDF · titles auto-fill from filenames
              </span>
            </button>
            <input
              ref={inputRef}
              type="file"
              accept={DOCUMENT_MIME_TYPES.join(",")}
              multiple
              hidden
              onChange={(e) => {
                if (e.target.files) enqueueFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        </div>
      </Card>

      {queue.length > 0 ? (
        <Card
          title="Upload queue"
          description={`${queue.length} ${queue.length === 1 ? "file" : "files"} selected`}
          bodyClassName=""
          footer={
            <div className="row row--wrap" style={{ width: "100%", justifyContent: "space-between" }}>
              <Button variant="ghost" disabled={running} onClick={() => setQueue([])}>
                Clear queue
              </Button>
              <Button
                variant="primary"
                icon={Upload}
                disabled={queuedCount === 0}
                loading={running}
                onClick={() => void handleUploadAll()}
              >
                Upload {queuedCount} {queuedCount === 1 ? "PDF" : "PDFs"}
              </Button>
            </div>
          }
        >
          <div className="card__body stack">
            <div className="row row--wrap">
              <span className="badge badge--dot">{queuedCount} queued</span>
              <span className="badge badge--green badge--dot">{doneCount} uploaded</span>
              {errorCount > 0 ? (
                <span className="badge badge--red badge--dot">{errorCount} failed</span>
              ) : null}
            </div>
            {doneCount > 0 ? (
              <Alert tone="success">
                First-page thumbnails generate automatically for uploaded PDFs. Click any uploaded title to
                inspect or edit its item page.
              </Alert>
            ) : null}
          </div>
          <div style={{ overflowX: "auto", borderTop: "1px solid var(--color-border)" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>File</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Language</th>
                  <th>Status</th>
                  <th className="num">Remove</th>
                </tr>
              </thead>
              <tbody>
                {queue.map((row) => {
                  const locked = running || row.status === "done" || row.status === "uploading";
                  return (
                    <tr key={row.localId}>
                      <td>
                        <div className="pdf-queue__file">
                          {row.assetId ? (
                            <DocumentThumb assetId={row.assetId} />
                          ) : (
                            <span className="type-icon type-icon--document" aria-hidden>
                              <FileText size={16} />
                            </span>
                          )}
                          <div>
                            <div className="mono">{row.file.name}</div>
                            <div className="subtle">{formatBytes(row.file.size)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        {row.status === "done" && row.itemId ? (
                          <Link to={`/items/${row.itemId}`}>{row.title}</Link>
                        ) : (
                          <input
                            type="text"
                            className="pdf-queue__title-input"
                            aria-label={`Title for ${row.file.name}`}
                            value={row.title}
                            maxLength={200}
                            disabled={locked}
                            onChange={(e) => updateRow(row.localId, { title: e.target.value })}
                          />
                        )}
                      </td>
                      <td>
                        <select
                          aria-label={`Type for ${row.file.name}`}
                          value={row.type}
                          disabled={locked}
                          onChange={(e) => updateRow(row.localId, { type: e.target.value as DocumentType })}
                        >
                          {Object.entries(DOCUMENT_TYPE_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <select
                          aria-label={`Language for ${row.file.name}`}
                          value={row.language}
                          disabled={locked}
                          onChange={(e) =>
                            updateRow(row.localId, { language: e.target.value as DocumentLanguage })
                          }
                        >
                          {Object.entries(LANGUAGE_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        {row.status === "queued" ? (
                          <span className="subtle">Queued</span>
                        ) : row.status === "uploading" ? (
                          <span className="row-status">
                            <LoaderCircle size={14} className="spin" aria-hidden /> Uploading…
                          </span>
                        ) : row.status === "done" ? (
                          <span className="row-status row-status--ok">
                            <CheckCircle2 size={14} aria-hidden /> {row.submitted ? "In review" : "Uploaded"}
                          </span>
                        ) : (
                          <span className="row-status row-status--error">
                            <CircleAlert size={14} aria-hidden /> {row.error ?? "Failed"}
                          </span>
                        )}
                      </td>
                      <td className="num">
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={Trash2}
                          aria-label={`Remove ${row.file.name}`}
                          disabled={row.status === "uploading" || running}
                          onClick={() => removeRow(row.localId)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
