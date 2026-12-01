import type { NodeTree } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Archive, Check, Copy, GraduationCap, Plus, School, Trash2, UserMinus } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useConfirm, useToast } from "../components/feedback.js";
import {
  Alert,
  Button,
  Card,
  Empty,
  EmptyState,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  TimeAgo,
} from "../components/ui.js";
import { can } from "../lib/permissions.js";

function formatWindow(opensAt: string | null, dueAt: string | null): string {
  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  if (opensAt && dueAt) return `${fmt(opensAt)} → ${fmt(dueAt)}`;
  if (opensAt) return `Opens ${fmt(opensAt)}`;
  if (dueAt) return `Due ${fmt(dueAt)}`;
  return "Anytime";
}

function flattenChapters(nodes: NodeTree[], prefix = ""): { id: string; label: string }[] {
  const out: { id: string; label: string }[] = [];
  for (const n of nodes) {
    const label = prefix ? `${prefix} › ${n.titleEn}` : n.titleEn;
    if (n.kind === "chapter") out.push({ id: n.id, label });
    if (n.children.length > 0)
      out.push(...flattenChapters(n.children, n.kind === "subject" ? n.titleEn : prefix));
  }
  return out;
}

export function ClassroomsPage() {
  const me = useMe();
  const queryClient = useQueryClient();
  const toast = useToast();
  const confirm = useConfirm();

  const [programId, setProgramId] = useState("");
  const [className, setClassName] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Assignment form
  const [assignTitle, setAssignTitle] = useState("");
  const [targetType, setTargetType] = useState<"chapter" | "mock">("chapter");
  const [targetNodeId, setTargetNodeId] = useState("");
  const [targetMockId, setTargetMockId] = useState("");
  const [assignOpensAt, setAssignOpensAt] = useState("");
  const [assignDueAt, setAssignDueAt] = useState("");

  const allowed = can.manageClassrooms(me);

  const programsQuery = useQuery({ queryKey: ["programs"], queryFn: api.programs, enabled: allowed });
  const classroomsQuery = useQuery({
    queryKey: ["classrooms"],
    queryFn: api.classrooms,
    enabled: allowed,
  });

  useEffect(() => {
    if (!programId && programsQuery.data && programsQuery.data.length > 0) {
      setProgramId(programsQuery.data[0]?.id ?? "");
    }
  }, [programId, programsQuery.data]);

  useEffect(() => {
    const firstActive = (classroomsQuery.data ?? []).find((c) => !c.archivedAt) ?? classroomsQuery.data?.[0];
    if (!selectedId && firstActive) setSelectedId(firstActive.id);
  }, [selectedId, classroomsQuery.data]);

  const detailQuery = useQuery({
    queryKey: ["classroom", selectedId],
    queryFn: () => api.classroom(selectedId as string),
    enabled: allowed && !!selectedId,
  });

  const selectedProgramId = detailQuery.data?.programId ?? programId;

  const curriculaQuery = useQuery({
    queryKey: ["curricula", selectedProgramId],
    queryFn: () => api.curricula(selectedProgramId),
    enabled: allowed && !!selectedProgramId,
  });
  const activeCurriculumId = curriculaQuery.data?.find((c) => c.status === "active")?.id ?? "";

  const treeQuery = useQuery({
    queryKey: ["tree", activeCurriculumId],
    queryFn: () => api.tree(activeCurriculumId),
    enabled: allowed && !!activeCurriculumId,
  });
  const mocksQuery = useQuery({ queryKey: ["mocks"], queryFn: () => api.mocks(), enabled: allowed });

  const chapters = flattenChapters(treeQuery.data ?? []);
  const publishedMocks = (mocksQuery.data ?? []).filter((m) => m.state === "published");

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["classrooms"] });
    if (selectedId) queryClient.invalidateQueries({ queryKey: ["classroom", selectedId] });
  };

  const createMutation = useMutation({
    mutationFn: () => api.createClassroom({ programId, name: className.trim() }),
    onSuccess: (cls) => {
      invalidate();
      setClassName("");
      setSelectedId(cls.id);
      toast(`Classroom "${cls.name}" created (code: ${cls.joinCode})`);
    },
  });

  const invalidWindow = Boolean(
    assignOpensAt && assignDueAt && Date.parse(assignOpensAt) >= Date.parse(assignDueAt),
  );

  const assignMutation = useMutation({
    mutationFn: () =>
      api.createClassroomAssignment(selectedId as string, {
        title: assignTitle.trim(),
        ...(targetType === "chapter" ? { nodeId: targetNodeId } : { mockPaperId: targetMockId }),
        ...(assignOpensAt ? { opensAt: new Date(assignOpensAt).toISOString() } : {}),
        ...(assignDueAt ? { dueAt: new Date(assignDueAt).toISOString() } : {}),
      }),
    onSuccess: () => {
      invalidate();
      setAssignTitle("");
      setAssignOpensAt("");
      setAssignDueAt("");
      toast("Assignment posted to classroom");
    },
  });

  const deleteAssignMutation = useMutation({
    mutationFn: (assignmentId: string) => api.deleteClassroomAssignment(selectedId as string, assignmentId),
    onSuccess: () => {
      invalidate();
      toast("Assignment removed");
    },
  });

  const removeMemberMutation = useMutation({
    mutationFn: (studentId: string) => api.removeClassroomMember(selectedId as string, studentId),
    onSuccess: () => {
      invalidate();
      toast("Student removed from class");
    },
  });

  const archiveMutation = useMutation({
    mutationFn: (id: string) => api.archiveClassroom(id),
    onSuccess: () => {
      invalidate();
      toast("Classroom archived");
    },
  });

  if (!allowed) {
    return (
      <div className="page">
        <PageHeader
          title="Classrooms & Assignments"
          subtitle="Available to Teachers, Admins, and Super Admins."
        />
        <Alert tone="warning" title="Teacher or Admin access required">
          Your role cannot create or manage classrooms.
        </Alert>
      </div>
    );
  }

  const classrooms = classroomsQuery.data ?? [];
  const detail = detailQuery.data;
  const copyJoinCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      toast(`Join code: ${code}`, "info");
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Classrooms & Assignments"
        subtitle="Create school cohorts, share 6-character join codes with students, assign chapters or mock papers, and track completion."
      />

      <ErrorNote
        error={
          classroomsQuery.error ||
          detailQuery.error ||
          createMutation.error ||
          assignMutation.error ||
          deleteAssignMutation.error ||
          removeMemberMutation.error ||
          archiveMutation.error
        }
      />

      <div style={{ marginBottom: "var(--space-5)" }}>
        <Card
          title="Create classroom"
          description="Teachers see their own cohorts; Admins and Super Admins see all."
        >
          <div className="row row--wrap" style={{ alignItems: "flex-end" }}>
            <Field label="Program / Grade">
              <select value={programId} onChange={(e) => setProgramId(e.target.value)}>
                {(programsQuery.data ?? []).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nameEn}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Classroom name">
              <input
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="e.g. Grade 10 Section A — Morning"
              />
            </Field>
            <Button
              variant="primary"
              icon={Plus}
              loading={createMutation.isPending}
              disabled={!programId || className.trim().length < 2}
              onClick={() => createMutation.mutate()}
            >
              Create class
            </Button>
          </div>
        </Card>
      </div>

      {classroomsQuery.isPending ? (
        <Loading />
      ) : classrooms.length === 0 ? (
        <EmptyState icon={School} title="No classrooms yet">
          Create your first classroom above to generate a student join code.
        </EmptyState>
      ) : (
        <div className="split">
          <div className="stack">
            <Card title="Your classrooms" bodyClassName="">
              <div>
                {classrooms.map((c) => {
                  const active = selectedId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className="list-link"
                      style={{
                        width: "100%",
                        textAlign: "left",
                        borderLeft: active ? "3px solid var(--color-primary)" : "3px solid transparent",
                        background: active ? "var(--color-surface-hover)" : undefined,
                      }}
                      onClick={() => setSelectedId(c.id)}
                    >
                      <span className="grow">
                        <span style={{ display: "block", fontWeight: 600 }}>
                          {c.name} {c.archivedAt ? <span className="tag">Archived</span> : null}
                        </span>
                        <span className="subtle">
                          {c.programNameEn} · {c.teacherName} · Code:{" "}
                          <strong className="mono">{c.joinCode}</strong>
                        </span>
                      </span>
                      <span className="badge badge--blue">{c.memberCount} students</span>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          <div className="stack">
            {detailQuery.isPending ? (
              <Loading />
            ) : detail ? (
              <>
                <Card
                  title={detail.name}
                  description={`${detail.programNameEn} · Teacher: ${detail.teacherName}`}
                  actions={
                    <div className="row">
                      <Button
                        size="sm"
                        icon={copiedCode ? Check : Copy}
                        onClick={() => copyJoinCode(detail.joinCode)}
                      >
                        Code: {detail.joinCode}
                      </Button>
                      {!detail.archivedAt ? (
                        <Button
                          size="sm"
                          variant="danger-ghost"
                          icon={Archive}
                          onClick={async () => {
                            const ok = await confirm({
                              title: `Archive "${detail.name}"?`,
                              message: "New students will no longer be able to join with this code.",
                              confirmLabel: "Archive",
                              danger: true,
                            });
                            if (ok) archiveMutation.mutate(detail.id);
                          }}
                        >
                          Archive
                        </Button>
                      ) : null}
                    </div>
                  }
                >
                  {!detail.archivedAt ? (
                    <div className="stack">
                      <div className="row row--wrap" style={{ alignItems: "flex-end" }}>
                        <Field label="Assign to class">
                          <input
                            value={assignTitle}
                            onChange={(e) => setAssignTitle(e.target.value)}
                            placeholder="e.g. Week 1 — Sets Chapter Practice"
                          />
                        </Field>
                        <Field label="Type" inline>
                          <select
                            value={targetType}
                            onChange={(e) => setTargetType(e.target.value as "chapter" | "mock")}
                          >
                            <option value="chapter">Chapter practice</option>
                            <option value="mock">Mock exam</option>
                          </select>
                        </Field>
                      </div>
                      <div className="row row--wrap" style={{ alignItems: "flex-end" }}>
                        <Field label="Opens at (optional)">
                          <input
                            type="datetime-local"
                            value={assignOpensAt}
                            onChange={(e) => setAssignOpensAt(e.target.value)}
                          />
                        </Field>
                        <Field label="Due at (optional)">
                          <input
                            type="datetime-local"
                            value={assignDueAt}
                            onChange={(e) => setAssignDueAt(e.target.value)}
                          />
                        </Field>
                      </div>
                      {invalidWindow ? (
                        <Alert tone="danger" title="Invalid schedule window">
                          Opening time must be earlier than the due date.
                        </Alert>
                      ) : null}
                      <div className="row row--wrap" style={{ alignItems: "flex-end" }}>
                        {targetType === "chapter" ? (
                          <Field label="Target chapter">
                            <select value={targetNodeId} onChange={(e) => setTargetNodeId(e.target.value)}>
                              <option value="">Choose a chapter...</option>
                              {chapters.map((ch) => (
                                <option key={ch.id} value={ch.id}>
                                  {ch.label}
                                </option>
                              ))}
                            </select>
                          </Field>
                        ) : (
                          <Field label="Target mock paper">
                            <select value={targetMockId} onChange={(e) => setTargetMockId(e.target.value)}>
                              <option value="">Choose a mock paper...</option>
                              {publishedMocks.map((m) => (
                                <option key={m.id} value={m.id}>
                                  {m.titleEn}
                                </option>
                              ))}
                            </select>
                          </Field>
                        )}
                        <Button
                          variant="primary"
                          icon={Plus}
                          loading={assignMutation.isPending}
                          disabled={
                            invalidWindow ||
                            assignTitle.trim().length < 2 ||
                            (targetType === "chapter" ? !targetNodeId : !targetMockId)
                          }
                          onClick={() => assignMutation.mutate()}
                        >
                          Post assignment
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Alert tone="warning" title="Classroom archived">
                      This class is read-only and hidden from student join codes.
                    </Alert>
                  )}
                </Card>

                <Card title={`Assignments (${detail.assignments.length})`} bodyClassName="">
                  {detail.assignments.length === 0 ? (
                    <div className="card__body">
                      <Empty>No assignments posted yet. Assign a chapter or mock above.</Empty>
                    </div>
                  ) : (
                    <div className="table-wrap" style={{ border: 0, boxShadow: "none" }}>
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Assignment</th>
                            <th>Target</th>
                            <th>Schedule</th>
                            <th className="num">Completed</th>
                            <th style={{ textAlign: "right" }}>Remove</th>
                          </tr>
                        </thead>
                        <tbody>
                          {detail.assignments.map((a) => (
                            <tr key={a.id}>
                              <td style={{ fontWeight: 500 }}>{a.title}</td>
                              <td className="subtle">
                                {a.nodeTitleEn ?? a.mockTitleEn ?? "Curriculum task"}
                              </td>
                              <td className="subtle">{formatWindow(a.opensAt, a.dueAt)}</td>
                              <td className="num">
                                <span className="badge badge--green">
                                  {a.completedCount} / {a.totalMembers}
                                </span>
                              </td>
                              <td style={{ textAlign: "right" }}>
                                <Button
                                  size="sm"
                                  variant="danger-ghost"
                                  icon={Trash2}
                                  aria-label={`Delete ${a.title}`}
                                  onClick={() => deleteAssignMutation.mutate(a.id)}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card>

                <Card title={`Student roster (${detail.members.length})`} bodyClassName="">
                  {detail.members.length === 0 ? (
                    <div className="card__body">
                      <Empty>
                        <GraduationCap size={16} aria-hidden /> Share code{" "}
                        <strong className="mono">{detail.joinCode}</strong> so students can join from their
                        account page.
                      </Empty>
                    </div>
                  ) : (
                    <div className="table-wrap" style={{ border: 0, boxShadow: "none" }}>
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Student</th>
                            <th className="num">Sessions</th>
                            <th className="num">Accuracy</th>
                            <th>Last active</th>
                            <th style={{ textAlign: "right" }}>Remove</th>
                          </tr>
                        </thead>
                        <tbody>
                          {detail.members.map((m) => (
                            <tr key={m.studentId}>
                              <td>
                                <div style={{ fontWeight: 500 }}>{m.name}</div>
                              </td>
                              <td className="num">{m.sessionCount}</td>
                              <td className="num">{m.accuracyPct !== null ? `${m.accuracyPct}%` : "–"}</td>
                              <td className="subtle">
                                {m.lastActiveAt ? <TimeAgo iso={m.lastActiveAt} /> : "No activity"}
                              </td>
                              <td style={{ textAlign: "right" }}>
                                <Button
                                  size="sm"
                                  variant="danger-ghost"
                                  icon={UserMinus}
                                  aria-label={`Remove ${m.name}`}
                                  onClick={() => removeMemberMutation.mutate(m.studentId)}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
