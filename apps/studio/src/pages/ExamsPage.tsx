import { type Curriculum, type Exam, type NodeTree, QuestionType, type SpecRow } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Save, Table2, Trash2 } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { CurriculumPicker, useSelectedCurriculum } from "../components/CurriculumPicker.js";
import { useToast } from "../components/feedback.js";
import {
  Alert,
  Button,
  Card,
  EmptyState,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  QUESTION_LABELS,
} from "../components/ui.js";
import { can } from "../lib/permissions.js";

/**
 * Exam formats (C-01, D-007): each exam body's specification grid says how many items of each type
 * and how many marks each subject area carries. The mock builder (M4) checks papers against it.
 */
export function ExamsPage() {
  const me = useMe();
  const [curriculumId, setCurriculumId] = useSelectedCurriculum();
  const [curriculum, setCurriculum] = useState<Curriculum | null>(null);
  const onPick = useCallback(
    (c: Curriculum | null) => {
      setCurriculum(c);
      setCurriculumId(c?.id ?? null);
    },
    [setCurriculumId],
  );
  const programId = curriculum?.programId ?? null;
  const exams = useQuery({
    queryKey: ["exams", programId],
    queryFn: () => api.exams(programId as string),
    enabled: programId !== null,
  });
  const [examId, setExamId] = useState<string | null>(null);
  const selected = exams.data?.find((e) => e.id === examId) ?? exams.data?.[0] ?? null;
  const editable = can.editCurriculum(me);

  return (
    <div className="page">
      <PageHeader
        title="Exam formats"
        subtitle="The specification grid of each exam: item types, counts and marks per subject area. Kept separate from the syllabus, because exam formats change on their own schedule."
        actions={<CurriculumPicker curriculumId={curriculumId} onChange={onPick} />}
      />
      {!programId ? (
        <EmptyState icon={Table2} title="Choose a program">
          Create a program and curriculum on the Curriculum page first.
        </EmptyState>
      ) : (
        <div className="split" style={{ gridTemplateColumns: "280px minmax(0, 1fr)" }}>
          <div className="stack">
            <Card title="Exams" bodyClassName="">
              {exams.isPending ? (
                <div className="card__body">
                  <Loading />
                </div>
              ) : exams.data?.length === 0 ? (
                <p className="card__body subtle">No exams defined yet.</p>
              ) : (
                <div>
                  {exams.data?.map((exam) => (
                    <button
                      key={exam.id}
                      type="button"
                      className="list-link"
                      style={{
                        width: "100%",
                        border: 0,
                        background: selected?.id === exam.id ? "var(--color-primary-soft)" : "transparent",
                        textAlign: "left",
                      }}
                      onClick={() => setExamId(exam.id)}
                    >
                      <span className="grow">
                        <span style={{ display: "block", fontWeight: 500 }}>{exam.name}</span>
                        <span className="subtle">
                          {exam.body} · from {exam.validFrom}
                          {exam.validTo ? ` to ${exam.validTo}` : ""}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </Card>
            {editable ? <NewExam programId={programId} onCreated={(e) => setExamId(e.id)} /> : null}
          </div>
          {selected && curriculumId ? (
            <SpecGridEditor
              key={selected.id}
              exam={selected}
              curriculumId={curriculumId}
              editable={editable}
            />
          ) : (
            <EmptyState icon={Table2} title="No exam selected">
              Define an exam to describe its specification grid.
            </EmptyState>
          )}
        </div>
      )}
    </div>
  );
}

function NewExam({ programId, onCreated }: { programId: string; onCreated: (exam: Exam) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [form, setForm] = useState({ body: "NEB", name: "", validFrom: "", validTo: "" });
  const create = useMutation({
    mutationFn: () =>
      api.createExam(programId, {
        body: form.body.trim(),
        name: form.name.trim(),
        validFrom: form.validFrom,
        validTo: form.validTo || null,
      }),
    onSuccess: async (exam) => {
      await queryClient.invalidateQueries({ queryKey: ["exams", programId] });
      setForm({ body: form.body, name: "", validFrom: "", validTo: "" });
      toast("Exam added");
      onCreated(exam);
    },
  });
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    create.mutate();
  };
  return (
    <form onSubmit={onSubmit}>
      <Card
        title="Add an exam"
        footer={
          <Button
            type="submit"
            variant="primary"
            icon={Plus}
            loading={create.isPending}
            disabled={!form.name.trim() || !form.validFrom}
          >
            Add exam
          </Button>
        }
      >
        <div className="stack stack--sm">
          <Field label="Exam body" hint="e.g. NEB, or a province">
            <input value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} required />
          </Field>
          <Field label="Name" hint="e.g. SEE Compulsory Mathematics">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </Field>
          <div className="row">
            <Field label="Valid from">
              <input
                type="date"
                value={form.validFrom}
                onChange={(e) => setForm({ ...form, validFrom: e.target.value })}
                required
              />
            </Field>
            <Field label="Valid to">
              <input
                type="date"
                value={form.validTo}
                onChange={(e) => setForm({ ...form, validTo: e.target.value })}
              />
            </Field>
          </div>
          <ErrorNote error={create.error} />
        </div>
      </Card>
    </form>
  );
}

type DraftRow = SpecRow & { key: number };
let rowKey = 0;

function SpecGridEditor({
  exam,
  curriculumId,
  editable,
}: {
  exam: Exam;
  curriculumId: string;
  editable: boolean;
}) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const grid = useQuery({ queryKey: ["spec-grid", exam.id], queryFn: () => api.specGrid(exam.id) });
  const tree = useQuery({ queryKey: ["tree", curriculumId], queryFn: () => api.tree(curriculumId) });
  const [rows, setRows] = useState<DraftRow[] | null>(null);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (grid.data && rows === null) setRows(grid.data.map((r) => ({ ...r, key: ++rowKey })));
  }, [grid.data, rows]);

  const subjects = tree.data ?? [];
  const nodeTitle = useMemo(() => {
    const map = new Map<string, string>();
    const walk = (nodes: NodeTree[]) => {
      for (const n of nodes) {
        map.set(n.id, n.titleEn);
        walk(n.children);
      }
    };
    walk(subjects);
    return map;
  }, [subjects]);
  const areasOf = (subjectId: string) => subjects.find((s) => s.id === subjectId)?.children ?? [];

  const save = useMutation({
    mutationFn: () =>
      api.saveSpecGrid(
        exam.id,
        (rows ?? []).map(({ key: _key, ...r }) => r),
      ),
    onSuccess: async (saved) => {
      queryClient.setQueryData(["spec-grid", exam.id], saved);
      setDirty(false);
      toast("Specification grid saved");
    },
  });

  if (grid.error || tree.error) return <ErrorNote error={grid.error ?? tree.error} />;
  if (grid.isPending || tree.isPending || rows === null) return <Loading rows={6} />;

  const update = (key: number, patch: Partial<SpecRow>) => {
    setRows(rows.map((r) => (r.key === key ? { ...r, ...patch } : r)));
    setDirty(true);
  };
  const addRow = () => {
    const subject = subjects[0];
    if (!subject) return;
    setRows([
      ...rows,
      {
        key: ++rowKey,
        subjectNodeId: subject.id,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: 1,
        marksEach: 1,
      },
    ]);
    setDirty(true);
  };
  const bySubject = new Map<string, { items: number; marks: number }>();
  for (const r of rows) {
    const t = bySubject.get(r.subjectNodeId) ?? { items: 0, marks: 0 };
    t.items += r.itemCount;
    t.marks += r.itemCount * r.marksEach;
    bySubject.set(r.subjectNodeId, t);
  }
  const total = [...bySubject.values()].reduce((s, t) => s + t.marks, 0);

  return (
    <Card
      title={exam.name}
      description={`${exam.body} · valid from ${exam.validFrom}${exam.validTo ? ` to ${exam.validTo}` : ""}`}
      actions={
        editable ? (
          <Button
            variant="primary"
            icon={Save}
            disabled={!dirty}
            loading={save.isPending}
            onClick={() => save.mutate()}
          >
            {dirty ? "Save grid" : "Saved"}
          </Button>
        ) : null
      }
      bodyClassName=""
    >
      {subjects.length === 0 ? (
        <div className="card__body">
          <Alert tone="warning">Add subjects to this curriculum first; grid rows refer to them.</Alert>
        </div>
      ) : null}
      <div style={{ overflowX: "auto" }}>
        <table className="table spec-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Area</th>
              <th>Item type</th>
              <th className="num">Items</th>
              <th className="num">Marks each</th>
              <th className="num">Marks</th>
              {editable ? <th aria-label="Actions" /> : null}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="subtle" style={{ textAlign: "center", padding: "var(--space-8)" }}>
                  No rows yet.
                </td>
              </tr>
            ) : null}
            {rows.map((r) =>
              editable ? (
                <tr key={r.key}>
                  <td style={{ minWidth: 160 }}>
                    <select
                      aria-label="Subject"
                      value={r.subjectNodeId}
                      onChange={(e) => update(r.key, { subjectNodeId: e.target.value, areaNodeId: null })}
                    >
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.titleEn}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ minWidth: 160 }}>
                    <select
                      aria-label="Area"
                      value={r.areaNodeId ?? ""}
                      onChange={(e) => update(r.key, { areaNodeId: e.target.value || null })}
                    >
                      <option value="">Whole subject</option>
                      {areasOf(r.subjectNodeId).map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.titleEn}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ minWidth: 170 }}>
                    <select
                      aria-label="Item type"
                      value={r.itemType}
                      onChange={(e) => update(r.key, { itemType: e.target.value as SpecRow["itemType"] })}
                    >
                      {QuestionType.options.map((q) => (
                        <option key={q} value={q}>
                          {QUESTION_LABELS[q]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ width: 90 }}>
                    <input
                      aria-label="Items"
                      type="number"
                      min={1}
                      value={r.itemCount}
                      onChange={(e) => update(r.key, { itemCount: Math.max(1, Number(e.target.value) || 1) })}
                    />
                  </td>
                  <td style={{ width: 90 }}>
                    <input
                      aria-label="Marks each"
                      type="number"
                      min={1}
                      value={r.marksEach}
                      onChange={(e) => update(r.key, { marksEach: Math.max(1, Number(e.target.value) || 1) })}
                    />
                  </td>
                  <td className="num">
                    <strong>{r.itemCount * r.marksEach}</strong>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="danger-ghost"
                      icon={Trash2}
                      aria-label="Remove row"
                      onClick={() => {
                        setRows(rows.filter((x) => x.key !== r.key));
                        setDirty(true);
                      }}
                    />
                  </td>
                </tr>
              ) : (
                <tr key={r.key}>
                  <td>{nodeTitle.get(r.subjectNodeId) ?? "–"}</td>
                  <td>{r.areaNodeId ? nodeTitle.get(r.areaNodeId) : "Whole subject"}</td>
                  <td>{QUESTION_LABELS[r.itemType]}</td>
                  <td className="num">{r.itemCount}</td>
                  <td className="num">{r.marksEach}</td>
                  <td className="num">
                    <strong>{r.itemCount * r.marksEach}</strong>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
      <div className="card__body stack">
        {editable ? (
          <div>
            <Button icon={Plus} onClick={addRow} disabled={subjects.length === 0}>
              Add row
            </Button>
          </div>
        ) : null}
        <div className="total-bar">
          {[...bySubject.entries()].map(([id, t]) => (
            <span key={id}>
              {nodeTitle.get(id) ?? "Subject"}: <strong>{t.marks}</strong> marks · {t.items} items
            </span>
          ))}
          <span>
            Total: <strong>{total}</strong> marks
          </span>
        </div>
        <ErrorNote error={save.error} />
      </div>
    </Card>
  );
}
