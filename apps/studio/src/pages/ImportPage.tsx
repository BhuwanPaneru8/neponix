import {
  CsvError,
  csvRecords,
  IMPORT_COLUMNS,
  IMPORT_EXAMPLES,
  IMPORT_MAX_ROWS,
  type ImportQuestion,
  type ImportQuestionsResult,
  type NodeTree,
  type ParsedRow,
  parseQuestionRow,
  toCsv,
  unknownColumns,
} from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  CircleAlert,
  Download,
  FileSpreadsheet,
  FileText,
  FileUp,
  PencilLine,
  RotateCcw,
} from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ApiError, saveBlob } from "../api/client.js";
import { api } from "../api/studio.js";
import { CurriculumPicker, useSelectedCurriculum } from "../components/CurriculumPicker.js";
import { useToast } from "../components/feedback.js";
import { Alert, Button, Card, ErrorNote, PageHeader, plural, QUESTION_LABELS } from "../components/ui.js";
import { BulkPdfImport } from "./BulkPdfImport.js";

interface Row {
  sheetRow: number;
  parsed: ParsedRow;
  /** Problems found against the chosen curriculum (unknown topic code). */
  extra: string[];
}

const flattenCodes = (nodes: NodeTree[]): string[] =>
  nodes.flatMap((n) => [n.code, ...flattenCodes(n.children)]);

function downloadTemplate() {
  const rows = [[...IMPORT_COLUMNS], ...IMPORT_EXAMPLES.map((ex) => IMPORT_COLUMNS.map((c) => ex[c] ?? ""))];
  saveBlob(new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" }), "question-import-template.csv");
}

/** Bulk import of questions from a spreadsheet (C-11) or bulk PDF documents. */
export function ImportPage() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("tab") === "pdfs" ? "pdfs" : "csv";
  const [curriculumId, setCurriculumId] = useSelectedCurriculum();
  const onPick = useCallback((c: { id: string } | null) => setCurriculumId(c?.id ?? null), [setCurriculumId]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [records, setRecords] = useState<{ row: number; values: Record<string, string> }[]>([]);
  const [unknown, setUnknown] = useState<string[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitForReview, setSubmitForReview] = useState(false);
  const [skipErrors, setSkipErrors] = useState(false);
  const [result, setResult] = useState<ImportQuestionsResult | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const tree = useQuery({
    queryKey: ["tree", curriculumId],
    queryFn: () => api.tree(curriculumId as string),
    enabled: curriculumId !== null,
  });
  const codes = useMemo(() => new Set(flattenCodes(tree.data ?? [])), [tree.data]);

  const rows: Row[] = useMemo(
    () =>
      records.map((r) => {
        const parsed = parseQuestionRow(r.values);
        const extra: string[] = [];
        if (parsed.ok && parsed.question.topicCode) {
          if (!curriculumId) extra.push("Choose a curriculum above to place questions by topic code");
          else if (tree.data && !codes.has(parsed.question.topicCode))
            extra.push(`No topic with code "${parsed.question.topicCode}" in this curriculum`);
        }
        return { sheetRow: r.row, parsed, extra };
      }),
    [records, curriculumId, tree.data, codes],
  );
  const errorRows = rows.filter((r) => !r.parsed.ok || r.extra.length > 0);
  const okRows = rows.filter((r) => r.parsed.ok && r.extra.length === 0);
  const incomplete = okRows.filter((r) => r.parsed.ok && r.parsed.incomplete.length > 0);
  const tooMany = okRows.length > IMPORT_MAX_ROWS;
  const canImport = okRows.length > 0 && !tooMany && (errorRows.length === 0 || skipErrors);

  const run = useMutation({
    mutationFn: () =>
      api.importQuestions({
        curriculumId,
        submitForReview,
        rows: okRows.map((r) => (r.parsed as { question: ImportQuestion }).question),
      }),
    onSuccess: async (res) => {
      setResult(res);
      toast(`Imported ${res.created} questions`);
      for (const key of ["items", "counts", "review-queue"])
        await queryClient.invalidateQueries({ queryKey: [key] });
    },
  });

  const readFile = async (file: File | undefined) => {
    if (!file) return;
    setResult(null);
    run.reset();
    setFileError(null);
    setFileName(file.name);
    if (!/\.csv$/i.test(file.name) && file.type !== "text/csv") {
      setRecords([]);
      setFileError(
        "Save the sheet as CSV first (File → Download / Save as → CSV UTF-8), then upload that file.",
      );
      return;
    }
    try {
      const { headers, records: parsed } = csvRecords(await file.text());
      if (!headers.includes("type")) {
        setRecords([]);
        setFileError(
          "The first row must be the column headers from the template (it needs a “type” column).",
        );
        return;
      }
      setUnknown(unknownColumns(headers));
      setRecords(parsed);
      if (parsed.length === 0) setFileError("The file has headers but no question rows.");
    } catch (error) {
      setRecords([]);
      setFileError(error instanceof CsvError ? error.message : "The file could not be read as CSV.");
    }
  };

  // Server errors name rows by position in what was sent; show spreadsheet row numbers instead.
  const serverError =
    run.error instanceof ApiError && run.error.errors
      ? new ApiError(
          run.error.status,
          run.error.code,
          run.error.message,
          run.error.errors.map((e) => ({ ...e, row: e.row ? okRows[e.row - 1]?.sheetRow : undefined })),
        )
      : run.error;

  if (result) {
    const drafts = result.created - result.submitted;
    return (
      <div className="page page--narrow">
        <PageHeader title="Import complete" />
        <Card>
          <div className="stack">
            <Alert tone="success" title={`${plural(result.created, "question")} imported`}>
              {result.submitted > 0 ? `${result.submitted} went to review. ` : ""}
              {drafts > 0 ? `${drafts} ${drafts === 1 ? "is a draft" : "are drafts"}. ` : ""}
              {result.placed > 0
                ? `${result.placed} ${result.placed === 1 ? "was placed under its topic" : "were placed under their topics"}.`
                : ""}
            </Alert>
            <p className="muted">
              Every imported question still needs a second person to approve it before students see it.
            </p>
            <div className="row row--wrap">
              <Link className="btn btn--primary" to="/content?mine=1">
                <PencilLine size={16} aria-hidden /> Open my imported questions
              </Link>
              <Button
                icon={RotateCcw}
                onClick={() => {
                  setResult(null);
                  setRecords([]);
                  setFileName(null);
                }}
              >
                Import another file
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="page">
      <PageHeader
        title={tab === "csv" ? "Import questions" : "Bulk upload PDFs"}
        subtitle={
          tab === "csv"
            ? "Bring in questions from Excel, Google Sheets or LibreOffice. Nothing is saved until every row checks out, and imported questions still go through review."
            : "Drop multiple PDF notes, model papers or worksheets at once. Thumbnails generate automatically and each file becomes a document item ready for review."
        }
        actions={
          <div className="segmented" role="tablist" aria-label="Import mode">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "csv"}
              onClick={() => setSearchParams({})}
            >
              <FileSpreadsheet size={15} aria-hidden /> Questions (CSV)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "pdfs"}
              onClick={() => setSearchParams({ tab: "pdfs" })}
            >
              <FileText size={15} aria-hidden /> PDF documents
            </button>
          </div>
        }
      />
      {tab === "pdfs" ? (
        <BulkPdfImport curriculumId={curriculumId} onPickCurriculum={onPick} tree={tree.data} />
      ) : (
        <div className="steps">
          <Card>
            <div className="step-card">
              <span className="step-card__n">1</span>
              <div className="stack stack--sm">
                <h2 className="card__title">Fill in the template</h2>
                <p className="muted">
                  One question per row. Write maths between dollar signs (<span className="mono">$x^2$</span>
                  ), Nepali digits are fine for numbers, and a marking scheme has one step per line ending in
                  its marks, like <span className="mono">Formula [1]</span>.
                </p>
                <div className="row row--wrap">
                  <Button icon={Download} onClick={downloadTemplate}>
                    Download template (CSV)
                  </Button>
                  <details>
                    <summary className="subtle" style={{ cursor: "pointer" }}>
                      Column guide
                    </summary>
                    <ColumnGuide />
                  </details>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="step-card">
              <span className="step-card__n">2</span>
              <div className="stack stack--sm">
                <h2 className="card__title">Choose the curriculum</h2>
                <p className="muted">
                  Rows with a <span className="mono">topic</span> code are placed under that topic as
                  practice. Leave the column empty to place questions later.
                </p>
                <CurriculumPicker curriculumId={curriculumId} onChange={onPick} />
              </div>
            </div>
          </Card>

          <Card>
            <div className="step-card">
              <span className="step-card__n">3</span>
              <div className="stack">
                <h2 className="card__title">Upload the file</h2>
                <button
                  type="button"
                  className="dropzone"
                  onClick={() => input.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    void readFile(e.dataTransfer.files[0]);
                  }}
                >
                  <span className="dropzone__icon">
                    <FileUp size={22} aria-hidden />
                  </span>
                  <strong>{fileName ?? "Drop a CSV file here, or choose one"}</strong>
                  <span className="subtle">Up to {IMPORT_MAX_ROWS} questions per file</span>
                </button>
                <input
                  ref={input}
                  type="file"
                  accept=".csv,text/csv"
                  hidden
                  onChange={(e) => {
                    void readFile(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
                {fileError ? <Alert tone="danger">{fileError}</Alert> : null}
                {unknown.length > 0 ? (
                  <Alert tone="warning" title="Some columns will be ignored">
                    {unknown.join(", ")}. Check the spelling against the template.
                  </Alert>
                ) : null}
              </div>
            </div>
          </Card>

          {rows.length > 0 ? (
            <Card
              title="Check the rows"
              description={`${rows.length} rows in ${fileName}`}
              footer={
                <div className="row row--wrap" style={{ width: "100%", justifyContent: "space-between" }}>
                  <div className="row row--wrap" style={{ gap: "var(--space-4)" }}>
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={submitForReview}
                        onChange={(e) => setSubmitForReview(e.target.checked)}
                      />
                      Send complete questions straight to review
                    </label>
                    {errorRows.length > 0 ? (
                      <label className="check">
                        <input
                          type="checkbox"
                          checked={skipErrors}
                          onChange={(e) => setSkipErrors(e.target.checked)}
                        />
                        {errorRows.length === 1
                          ? "Skip the row with errors"
                          : `Skip the ${errorRows.length} rows with errors`}
                      </label>
                    ) : null}
                  </div>
                  <Button
                    variant="primary"
                    icon={FileSpreadsheet}
                    disabled={!canImport}
                    loading={run.isPending}
                    onClick={() => run.mutate()}
                  >
                    Import {okRows.length} questions
                  </Button>
                </div>
              }
              bodyClassName=""
            >
              <div className="card__body stack">
                <div className="row row--wrap">
                  <span className="badge badge--green badge--dot">
                    {okRows.length - incomplete.length} ready
                  </span>
                  <span className="badge badge--amber badge--dot">{incomplete.length} will be drafts</span>
                  <span className="badge badge--red badge--dot">{errorRows.length} with errors</span>
                </div>
                {tooMany ? (
                  <Alert tone="danger">
                    This file has more than {IMPORT_MAX_ROWS} questions. Split it into smaller files.
                  </Alert>
                ) : null}
                {errorRows.length > 0 && !skipErrors ? (
                  <Alert tone="warning">
                    Fix the rows with errors in your spreadsheet and upload it again, or skip them for now.
                  </Alert>
                ) : null}
                <ErrorNote error={serverError} />
              </div>
              <div style={{ overflowX: "auto", borderTop: "1px solid var(--color-border)" }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th className="num">Row</th>
                      <th>Status</th>
                      <th>Question</th>
                      <th>Topic</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <ImportRow key={r.sheetRow} row={r} />
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          ) : null}
        </div>
      )}
    </div>
  );
}

function ImportRow({ row }: { row: Row }) {
  const { parsed, extra } = row;
  const errors = parsed.ok ? extra : parsed.errors;
  const status =
    errors.length > 0 ? (
      <span className="row-status row-status--error">
        <CircleAlert size={14} aria-hidden /> Error
      </span>
    ) : parsed.ok && parsed.incomplete.length > 0 ? (
      <span className="row-status row-status--warn">
        <PencilLine size={14} aria-hidden /> Draft
      </span>
    ) : (
      <span className="row-status row-status--ok">
        <CheckCircle2 size={14} aria-hidden /> Ready
      </span>
    );
  const notes = errors.length > 0 ? errors : parsed.ok ? parsed.incomplete : [];
  return (
    <tr>
      <td className="num subtle">{row.sheetRow}</td>
      <td>{status}</td>
      <td>
        {parsed.ok ? (
          <>
            <div style={{ fontWeight: 500 }}>{parsed.question.meta.title || "Untitled"}</div>
            <div className="subtle">
              {QUESTION_LABELS[parsed.question.questionType]}
              {parsed.question.meta.marks
                ? ` · ${parsed.question.meta.marks} ${parsed.question.meta.marks === 1 ? "mark" : "marks"}`
                : ""}
            </div>
          </>
        ) : (
          <span className="subtle">–</span>
        )}
      </td>
      <td className="mono subtle">{parsed.ok ? (parsed.question.topicCode ?? "–") : "–"}</td>
      <td>
        {notes.length > 0 ? (
          <ul className="issue-list">
            {notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
      </td>
    </tr>
  );
}

const GUIDE: [string, string][] = [
  ["type", "mcq, numeric, short, vsaq, saq or laq"],
  ["title", "Short label for Studio lists"],
  ["topic", "Topic code from the curriculum, e.g. venn-diagrams"],
  ["marks / difficulty", "Whole numbers; difficulty 1 (easy) to 5 (hard)"],
  ["tags", "Separated by ; or ,"],
  ["question_ne / question_en", "The question; blank line between paragraphs; $$…$$ alone for display maths"],
  ["option_a_ne … option_d_en", "MCQ options (up to option_h)"],
  ["correct", "MCQ: letter · numeric: the number · short: answers separated by |"],
  ["tolerance / unit", "Numeric only: allowed margin and unit"],
  ["model_answer_ne / _en", "Written questions: the full worked answer"],
  ["scheme_ne / scheme_en", "Written questions: one step per line ending in [marks]"],
  ["explanation_ne / _en", "Shown to students after they answer"],
];

function ColumnGuide() {
  return (
    <table className="table" style={{ marginTop: "var(--space-2)", fontSize: "var(--text-sm)" }}>
      <tbody>
        {GUIDE.map(([col, text]) => (
          <tr key={col}>
            <td className="mono nowrap">{col}</td>
            <td>{text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
