import type { Curriculum, MockPaperDetail, MockPaperItemInput, NodeTree } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  FileCheck2,
  Globe,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { type FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { CurriculumPicker, useSelectedCurriculum } from "../components/CurriculumPicker.js";
import { useConfirm, useToast } from "../components/feedback.js";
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

const SECTIONS = ["Group A", "Group B", "Group C", "Group D"];

/**
 * Curated mock papers (C-07): assemble published questions into exam sections and check live
 * compliance against the exam's SEE specification grid before publishing.
 */
export function MocksPage() {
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
  const selectedExam = exams.data?.find((e) => e.id === examId) ?? exams.data?.[0] ?? null;
  const tree = useQuery({
    queryKey: ["tree", curriculumId],
    queryFn: () => api.tree(curriculumId as string),
    enabled: curriculumId !== null,
  });
  const mocks = useQuery({
    queryKey: ["mocks", selectedExam?.id ?? null],
    queryFn: () => api.mocks(selectedExam?.id),
    enabled: selectedExam !== null,
  });
  const [mockId, setMockId] = useState<string | null>(null);
  const selectedMock = mocks.data?.find((m) => m.id === mockId) ?? mocks.data?.[0] ?? null;
  const editable = can.editCurriculum(me);

  return (
    <div className="page">
      <PageHeader
        title="Mock papers"
        subtitle="Assemble timed model papers and verify every section against the exam specification grid before publishing."
        actions={<CurriculumPicker curriculumId={curriculumId} onChange={onPick} />}
      />
      {!programId ? (
        <EmptyState icon={FileCheck2} title="Choose a program">
          Select a program and curriculum first.
        </EmptyState>
      ) : exams.isPending ? (
        <Loading rows={4} />
      ) : !selectedExam ? (
        <EmptyState icon={FileCheck2} title="No exams yet">
          Create an exam and specification grid on the Exam formats page first.
        </EmptyState>
      ) : (
        <div className="split" style={{ gridTemplateColumns: "300px minmax(0, 1fr)" }}>
          <div className="stack">
            <Field label="Exam format">
              <select value={selectedExam.id} onChange={(e) => setExamId(e.target.value)}>
                {exams.data?.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name} ({e.body})
                  </option>
                ))}
              </select>
            </Field>
            <Card title="Mock papers" bodyClassName="">
              {mocks.isPending ? (
                <div className="card__body">
                  <Loading rows={3} />
                </div>
              ) : mocks.data?.length === 0 ? (
                <p className="card__body subtle">No mock papers for this exam yet.</p>
              ) : (
                <div>
                  {mocks.data?.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="list-link"
                      style={{
                        width: "100%",
                        border: 0,
                        background: selectedMock?.id === m.id ? "var(--color-primary-soft)" : "transparent",
                        textAlign: "left",
                      }}
                      onClick={() => setMockId(m.id)}
                    >
                      <span className="grow">
                        <span style={{ display: "block", fontWeight: 500 }}>{m.titleEn}</span>
                        <span className="subtle">
                          {m.state} · {m.durationMin} min · {m.totalMarks} marks ({m.itemCount} Q)
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </Card>
            {editable ? (
              <NewMockPaper
                examId={selectedExam.id}
                subjects={tree.data ?? []}
                onCreated={(created) => setMockId(created.id)}
              />
            ) : null}
          </div>
          {selectedMock ? (
            <MockPaperEditor
              key={selectedMock.id}
              mockId={selectedMock.id}
              nodes={tree.data ?? []}
              editable={editable}
            />
          ) : (
            <EmptyState icon={FileCheck2} title="No mock paper selected">
              Create a mock paper to add published questions and validate it against the specification grid.
            </EmptyState>
          )}
        </div>
      )}
    </div>
  );
}

function NewMockPaper({
  examId,
  subjects,
  onCreated,
}: {
  examId: string;
  subjects: NodeTree[];
  onCreated: (created: MockPaperDetail) => void;
}) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [form, setForm] = useState({
    subjectNodeId: subjects[0]?.id ?? "",
    titleNe: "",
    titleEn: "",
    durationMin: 180,
  });
  useEffect(() => {
    if (!form.subjectNodeId && subjects[0]) {
      setForm((f) => ({ ...f, subjectNodeId: subjects[0]?.id ?? "" }));
    }
  }, [form.subjectNodeId, subjects]);

  const create = useMutation({
    mutationFn: () =>
      api.createMock({
        examId,
        subjectNodeId: form.subjectNodeId,
        titleNe: form.titleNe.trim(),
        titleEn: form.titleEn.trim(),
        durationMin: Number(form.durationMin) || 180,
      }),
    onSuccess: async (created) => {
      await queryClient.invalidateQueries({ queryKey: ["mocks", examId] });
      setForm((f) => ({ ...f, titleNe: "", titleEn: "" }));
      toast("Mock paper created");
      onCreated(created);
    },
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    create.mutate();
  };

  return (
    <form onSubmit={onSubmit}>
      <Card
        title="New mock paper"
        footer={
          <Button
            type="submit"
            variant="primary"
            icon={Plus}
            loading={create.isPending}
            disabled={!form.subjectNodeId || !form.titleNe.trim() || !form.titleEn.trim()}
          >
            Create draft
          </Button>
        }
      >
        <div className="stack stack--sm">
          <Field label="Subject">
            <select
              value={form.subjectNodeId}
              onChange={(e) => setForm({ ...form, subjectNodeId: e.target.value })}
              required
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.titleEn}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Title (Nepali)">
            <input
              lang="ne"
              value={form.titleNe}
              placeholder="नमुना सेट १"
              onChange={(e) => setForm({ ...form, titleNe: e.target.value })}
              required
            />
          </Field>
          <Field label="Title (English)">
            <input
              value={form.titleEn}
              placeholder="Model Set 1"
              onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
              required
            />
          </Field>
          <Field label="Duration (minutes)">
            <input
              type="number"
              min={10}
              max={300}
              value={form.durationMin}
              onChange={(e) => setForm({ ...form, durationMin: Number(e.target.value) || 180 })}
            />
          </Field>
          <ErrorNote error={create.error} />
        </div>
      </Card>
    </form>
  );
}

type DraftPaperItem = {
  itemId: string;
  section: string;
  title: string | null;
  questionType: MockPaperDetail["items"][number]["questionType"];
  marks: number | null;
  published: boolean;
};

function MockPaperEditor({
  mockId,
  nodes,
  editable,
}: {
  mockId: string;
  nodes: NodeTree[];
  editable: boolean;
}) {
  const toast = useToast();
  const confirm = useConfirm();
  const queryClient = useQueryClient();
  const mock = useQuery({ queryKey: ["mock", mockId], queryFn: () => api.mock(mockId) });
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<DraftPaperItem[] | null>(null);
  const [dirty, setDirty] = useState(false);

  const bank = useQuery({
    queryKey: ["mock-bank", search],
    queryFn: () =>
      api.items({
        kind: "question",
        state: "published",
        ...(search.trim() ? { q: search.trim() } : {}),
        limit: 30,
      }),
    enabled: editable,
  });

  useEffect(() => {
    if (mock.data && items === null) {
      setItems(
        mock.data.items.map((it) => ({
          itemId: it.itemId,
          section: it.section,
          title: it.title,
          questionType: it.questionType,
          marks: it.marks,
          published: it.published,
        })),
      );
    }
  }, [mock.data, items]);

  const nodeTitle = useMemo(() => {
    const map = new Map<string, string>();
    const walk = (list: NodeTree[]) => {
      for (const n of list) {
        map.set(n.id, n.titleEn);
        walk(n.children);
      }
    };
    walk(nodes);
    return map;
  }, [nodes]);

  const syncMock = (updated: MockPaperDetail) => {
    queryClient.setQueryData(["mock", mockId], updated);
    void queryClient.invalidateQueries({ queryKey: ["mocks", updated.examId] });
    setItems(
      updated.items.map((it) => ({
        itemId: it.itemId,
        section: it.section,
        title: it.title,
        questionType: it.questionType,
        marks: it.marks,
        published: it.published,
      })),
    );
    setDirty(false);
  };

  const saveItems = useMutation({
    mutationFn: () => {
      const payload: MockPaperItemInput[] = (items ?? []).map((it, position) => ({
        itemId: it.itemId,
        section: it.section,
        position,
      }));
      return api.replaceMockItems(mockId, payload);
    },
    onSuccess: (updated) => {
      syncMock(updated);
      toast("Paper questions saved");
    },
  });

  const publish = useMutation({
    mutationFn: () => api.publishMock(mockId),
    onSuccess: (updated) => {
      syncMock(updated);
      toast("Mock paper published");
    },
  });

  const archive = useMutation({
    mutationFn: () => api.archiveMock(mockId),
    onSuccess: (updated) => {
      syncMock(updated);
      toast("Mock paper archived");
    },
  });

  if (mock.error) return <ErrorNote error={mock.error} />;
  if (mock.isPending || items === null) return <Loading rows={6} />;

  const data = mock.data;
  const isDraft = data.state === "draft";
  const canEdit = editable && isDraft;
  const usedIds = new Set(items.map((i) => i.itemId));

  const move = (index: number, to: number) => {
    const next = [...items];
    const [picked] = next.splice(index, 1);
    if (!picked) return;
    next.splice(to, 0, picked);
    setItems(next);
    setDirty(true);
  };

  return (
    <div className="stack">
      <Card
        title={`${data.titleEn} · ${data.titleNe}`}
        description={`${data.examName} · ${data.durationMin} min · ${data.state}`}
        actions={
          editable ? (
            <div className="row">
              {isDraft ? (
                <>
                  <Button
                    icon={Save}
                    disabled={!dirty}
                    loading={saveItems.isPending}
                    onClick={() => saveItems.mutate()}
                  >
                    {dirty ? "Save paper" : "Saved"}
                  </Button>
                  <Button
                    variant="primary"
                    icon={Globe}
                    disabled={dirty || !data.specCheck.valid}
                    loading={publish.isPending}
                    onClick={async () => {
                      if (
                        await confirm({
                          title: "Publish this mock paper?",
                          message: "Students will see this paper under Mock exams.",
                          confirmLabel: "Publish",
                        })
                      ) {
                        publish.mutate();
                      }
                    }}
                  >
                    Publish
                  </Button>
                </>
              ) : data.state === "published" ? (
                <Button
                  variant="danger-ghost"
                  icon={Archive}
                  loading={archive.isPending}
                  onClick={() => archive.mutate()}
                >
                  Archive
                </Button>
              ) : null}
            </div>
          ) : null
        }
      >
        <div className="stack stack--sm">
          <ErrorNote error={saveItems.error ?? publish.error ?? archive.error} />
          <Alert tone={data.specCheck.valid ? "success" : "warning"}>
            <strong>
              {data.specCheck.valid ? "Matches specification grid" : "Specification grid check"} ·{" "}
              {data.specCheck.totalMarks} / {data.specCheck.specTotalMarks} marks
            </strong>
            {data.specCheck.problems.length > 0 ? (
              <ul>
                {data.specCheck.problems.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : null}
          </Alert>
          {data.specCheck.rows.length > 0 ? (
            <div style={{ overflowX: "auto" }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Type</th>
                    <th className="num">Marks</th>
                    <th className="num">Required</th>
                    <th className="num">Added</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.specCheck.rows.map((r, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: spec check rows mirror exam spec order.
                    <tr key={i}>
                      <td>
                        {r.areaNodeId ? (nodeTitle.get(r.areaNodeId) ?? "Topic/Area") : "Whole subject"}
                      </td>
                      <td>{QUESTION_LABELS[r.itemType]}</td>
                      <td className="num">{r.marksEach}</td>
                      <td className="num">{r.required}</td>
                      <td className="num">{r.actual}</td>
                      <td>
                        {r.ok ? (
                          <span
                            style={{ color: "var(--color-success-text)", display: "inline-flex", gap: 4 }}
                          >
                            <CheckCircle2 size={15} aria-hidden /> OK
                          </span>
                        ) : (
                          <span style={{ color: "var(--color-warning-text)" }}>
                            Needs {r.required - r.actual}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </Card>

      <Card title={`Paper questions (${items.length})`} bodyClassName="">
        {items.length === 0 ? (
          <p className="card__body subtle">No questions added yet. Pick published questions below.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Section</th>
                <th>Question</th>
                <th>Type</th>
                <th className="num">Marks</th>
                {canEdit ? <th aria-label="Actions" /> : null}
              </tr>
            </thead>
            <tbody>
              {items.map((it, i) => (
                <tr key={it.itemId}>
                  <td>{i + 1}</td>
                  <td style={{ width: 130 }}>
                    {canEdit ? (
                      <select
                        aria-label={`Section for question ${i + 1}`}
                        value={it.section}
                        onChange={(e) => {
                          setItems(items.map((x, j) => (j === i ? { ...x, section: e.target.value } : x)));
                          setDirty(true);
                        }}
                      >
                        {SECTIONS.map((sec) => (
                          <option key={sec} value={sec}>
                            {sec}
                          </option>
                        ))}
                      </select>
                    ) : (
                      it.section
                    )}
                  </td>
                  <td>{it.title ?? it.itemId.slice(0, 8)}</td>
                  <td>{it.questionType ? QUESTION_LABELS[it.questionType] : "–"}</td>
                  <td className="num">{it.marks ?? "–"}</td>
                  {canEdit ? (
                    <td>
                      <div className="row" style={{ justifyContent: "flex-end" }}>
                        <Button
                          size="sm"
                          variant="ghost"
                          icon={ArrowUp}
                          disabled={i === 0}
                          aria-label="Move up"
                          onClick={() => move(i, i - 1)}
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          icon={ArrowDown}
                          disabled={i === items.length - 1}
                          aria-label="Move down"
                          onClick={() => move(i, i + 1)}
                        />
                        <Button
                          size="sm"
                          variant="danger-ghost"
                          icon={Trash2}
                          aria-label="Remove question"
                          onClick={() => {
                            setItems(items.filter((_, j) => j !== i));
                            setDirty(true);
                          }}
                        />
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {canEdit ? (
        <Card title="Add published questions">
          <div className="stack stack--sm">
            <Field label="Search published questions">
              <input
                value={search}
                placeholder="Search by title or tag…"
                onChange={(e) => setSearch(e.target.value)}
              />
            </Field>
            {bank.isPending ? (
              <Loading rows={3} />
            ) : (
              <div className="stack stack--sm">
                {(bank.data?.items ?? [])
                  .filter((q) => !usedIds.has(q.id))
                  .map((q) => (
                    <div
                      key={q.id}
                      className="row"
                      style={{
                        justifyContent: "space-between",
                        padding: "var(--space-2) var(--space-3)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-md)",
                      }}
                    >
                      <div>
                        <strong>{q.latest.title ?? "Untitled question"}</strong>
                        <div className="subtle">
                          {q.questionType ? QUESTION_LABELS[q.questionType] : "Question"}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        icon={Plus}
                        onClick={() => {
                          setItems([
                            ...items,
                            {
                              itemId: q.id,
                              section: SECTIONS[0] ?? "Group A",
                              title: q.latest.title,
                              questionType: q.questionType,
                              marks: null,
                              published: true,
                            },
                          ]);
                          setDirty(true);
                        }}
                      >
                        Add
                      </Button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </Card>
      ) : null}
    </div>
  );
}
