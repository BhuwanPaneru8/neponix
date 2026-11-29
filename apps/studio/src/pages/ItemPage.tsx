import {
  hasContent,
  type ItemBody,
  type ItemDetail,
  type ItemKind,
  type ItemMeta,
  type ItemVersion,
  type Locale,
  type QuestionAnswer,
  submitProblems,
  type VersionState,
} from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  Check,
  ChevronRight,
  GitBranchPlus,
  History,
  MessageSquare,
  Monitor,
  Plus,
  Rocket,
  Save,
  Send,
  Smartphone,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useBlocker, useNavigate, useParams } from "react-router";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useConfirm, useToast } from "../components/feedback.js";
import {
  Alert,
  Avatar,
  Button,
  Card,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  Segmented,
  StateBadge,
  TimeAgo,
  typeLabel,
} from "../components/ui.js";
import { AnswerEditor } from "../editor/AnswerEditor.js";
import { BlockEditor } from "../editor/BlockEditor.js";
import { DocumentEditor } from "../editor/DocumentEditor.js";
import { MetaEditor } from "../editor/MetaEditor.js";
import { PlacementsPanel } from "../editor/PlacementsPanel.js";
import { Preview } from "../editor/Preview.js";
import { can } from "../lib/permissions.js";

interface Draft {
  body: ItemBody;
  answer: QuestionAnswer | null;
  meta: ItemMeta;
}

const draftOf = (v: ItemVersion): Draft => ({ body: v.body, answer: v.answer, meta: v.meta });
const LANGS = [
  { value: "ne" as const, label: "नेपाली" },
  { value: "en" as const, label: "English" },
];

interface LocalBackup {
  savedAt: string;
  draft: Draft;
}

const backupKey = (versionId: string) => `studio.draft.${versionId}`;

function loadLocalBackup(versionId: string): LocalBackup | null {
  try {
    const raw = localStorage.getItem(backupKey(versionId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LocalBackup | null;
    return parsed?.draft && parsed?.savedAt ? parsed : null;
  } catch {
    return null;
  }
}

function saveLocalBackup(versionId: string, draft: Draft): void {
  try {
    const payload: LocalBackup = { savedAt: new Date().toISOString(), draft };
    localStorage.setItem(backupKey(versionId), JSON.stringify(payload));
  } catch {
    // Storage full or unavailable in restricted browsing modes.
  }
}

function clearLocalBackup(versionId: string): void {
  try {
    localStorage.removeItem(backupKey(versionId));
  } catch {
    // Ignore storage failures.
  }
}

/** One item: edit its latest version, review it, publish it, correct it, and place it in the syllabus. */
export function ItemPage() {
  const { id = "" } = useParams();
  const detail = useQuery({ queryKey: ["item", id], queryFn: () => api.item(id) });
  const latestId = detail.data?.item.latest.id;
  const version = useQuery({
    queryKey: ["version", latestId],
    queryFn: () => api.version(latestId as string),
    enabled: latestId !== undefined,
  });

  if (detail.isPending || (latestId && version.isPending))
    return (
      <div className="page">
        <Loading rows={8} />
      </div>
    );
  if (detail.error || version.error)
    return (
      <div className="page">
        <ErrorNote error={detail.error ?? version.error} />
      </div>
    );
  if (!detail.data || !version.data) return null;
  return <ItemView key={version.data.id} detail={detail.data} version={version.data} />;
}

function ItemView({ detail, version }: { detail: ItemDetail; version: ItemVersion }) {
  const me = useMe();
  const toast = useToast();
  const confirm = useConfirm();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { item } = detail;
  const skipLeaveConfirm = useRef(false);
  const [draft, setDraft] = useState<Draft>(() => draftOf(version));
  const [dirty, setDirty] = useState(false);
  const [backup, setBackup] = useState<LocalBackup | null>(() =>
    can.edit(me, version) ? loadLocalBackup(version.id) : null,
  );
  const [editorRev, setEditorRev] = useState(0);
  const [lang, setLang] = useState<Locale>(() => (version.body.ne || !version.body.en ? "ne" : "en"));
  const [previewLang, setPreviewLang] = useState<Locale>(lang);
  const [device, setDevice] = useState<"phone" | "wide">("phone");
  const editable = can.edit(me, version);
  const otherLang: Locale = lang === "ne" ? "en" : "ne";
  const otherHasBody = hasContent({ [otherLang]: draft.body[otherLang] });

  const change = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setDirty(true);
  };
  useEffect(() => {
    if (editable && dirty) saveLocalBackup(version.id, draft);
  }, [editable, dirty, draft, version.id]);
  const refresh = async () => {
    for (const key of ["item", "version", "items", "review-queue", "reviews", "counts"]) {
      await queryClient.invalidateQueries({ queryKey: [key] });
    }
  };

  const save = useMutation({
    mutationFn: () => api.updateVersion(version.id, draft),
    onSuccess: (v) => {
      queryClient.setQueryData(["version", v.id], v);
      setDirty(false);
      clearLocalBackup(version.id);
      setBackup(null);
      toast("Draft saved");
    },
  });
  const submit = useMutation({
    mutationFn: async () => {
      if (dirty) await api.updateVersion(version.id, draft);
      return api.submit(version.id);
    },
    onSuccess: async () => {
      setDirty(false);
      clearLocalBackup(version.id);
      setBackup(null);
      toast("Submitted for review");
      await refresh();
    },
  });
  const publish = useMutation({
    mutationFn: () => api.publish(version.id),
    onSuccess: async () => {
      toast("Published. Students can see it now.");
      await refresh();
    },
  });
  const archive = useMutation({
    mutationFn: () => api.archive(item.id),
    onSuccess: async () => {
      toast("Archived. Students no longer see it.", "info");
      await refresh();
    },
  });
  const correct = useMutation({
    mutationFn: () => api.newVersion(item.id),
    onSuccess: async () => {
      toast("New draft started from the published version", "info");
      await refresh();
    },
  });
  const saveAndNew = useMutation({
    mutationFn: async () => {
      if (dirty) await api.updateVersion(version.id, draft);
      return api.createItem({
        kind: item.kind,
        questionType: item.questionType,
      });
    },
    onSuccess: async (created) => {
      clearLocalBackup(version.id);
      setBackup(null);
      skipLeaveConfirm.current = true;
      setDirty(false);
      await queryClient.invalidateQueries({ queryKey: ["items"] });
      await queryClient.invalidateQueries({ queryKey: ["counts"] });
      toast("Created next draft");
      navigate(`/items/${created.itemId}`);
    },
  });

  // Save with Ctrl/Cmd+S while editing.
  useEffect(() => {
    if (!editable) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !save.isPending) save.mutate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editable, dirty, save]);

  // Warn before leaving with unsaved edits (both browser reload and in-app navigation).
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const blocker = useBlocker(() => dirty && !skipLeaveConfirm.current);
  useEffect(() => {
    if (blocker.state !== "blocked") return;
    let active = true;
    void confirm({
      title: "Discard unsaved changes?",
      message: "You have unsaved edits on this version.",
      confirmLabel: "Discard",
      danger: true,
    }).then((ok) => {
      if (!active) return;
      if (ok) blocker.proceed();
      else blocker.reset();
    });
    return () => {
      active = false;
    };
  }, [blocker, confirm]);

  const problems = useMemo(
    () => submitProblems(item.kind, item.questionType, draft.body, draft.answer, draft.meta),
    [item.kind, item.questionType, draft],
  );
  const actionError =
    save.error ?? saveAndNew.error ?? submit.error ?? publish.error ?? archive.error ?? correct.error;

  return (
    <div className="page">
      <PageHeader
        crumbs={
          <>
            <Link to="/content">Content</Link>
            <ChevronRight size={14} aria-hidden />
            <span>{typeLabel(item)}</span>
          </>
        }
        title={draft.meta.title || "Untitled"}
        subtitle={
          <span className="row row--wrap" style={{ gap: "var(--space-3)" }}>
            <StateBadge state={version.state} />
            <span className="subtle">Version {version.versionNo}</span>
            {dirty ? <span className="badge badge--amber">Unsaved changes</span> : null}
          </span>
        }
        actions={
          <>
            {editable ? (
              <>
                <Button
                  icon={Save}
                  disabled={!dirty}
                  loading={save.isPending}
                  onClick={() => save.mutate()}
                  title="Save (Ctrl+S)"
                >
                  {dirty ? "Save draft" : "Saved"}
                </Button>
                {can.createContent(me) ? (
                  <Button icon={Plus} loading={saveAndNew.isPending} onClick={() => saveAndNew.mutate()}>
                    Save &amp; new
                  </Button>
                ) : null}
                <Button
                  variant="primary"
                  icon={Send}
                  disabled={problems.length > 0}
                  loading={submit.isPending}
                  onClick={() => submit.mutate()}
                  title={problems.length > 0 ? "Fix the items under “Before submitting” first" : undefined}
                >
                  Submit for review
                </Button>
              </>
            ) : null}
            {can.publish(me, version) ? (
              <Button
                variant="primary"
                icon={Rocket}
                loading={publish.isPending}
                onClick={() => publish.mutate()}
              >
                Publish
              </Button>
            ) : null}
            {can.correct(me, version) ? (
              <Button icon={GitBranchPlus} loading={correct.isPending} onClick={() => correct.mutate()}>
                Start a correction
              </Button>
            ) : null}
            {can.archive(me, version) ? (
              <Button
                variant="danger-ghost"
                icon={Archive}
                loading={archive.isPending}
                onClick={async () => {
                  const ok = await confirm({
                    title: "Archive this item?",
                    message: "Students will stop seeing it immediately. You can publish a correction later.",
                    confirmLabel: "Archive",
                    danger: true,
                  });
                  if (ok) archive.mutate();
                }}
              >
                Archive
              </Button>
            ) : null}
          </>
        }
      />

      <div
        className="card card--pad"
        style={{ marginBottom: "var(--space-6)", paddingBlock: "var(--space-3)" }}
      >
        <WorkflowStepper state={version.state} />
      </div>
      {actionError ? (
        <div style={{ marginBottom: "var(--space-4)" }}>
          <ErrorNote error={actionError} />
        </div>
      ) : null}

      <div className="split">
        <div className="stack stack--lg">
          {editable && backup ? (
            <Alert tone="warning" title="Recovered unsaved browser draft">
              <div
                className="row row--wrap"
                style={{ justifyContent: "space-between", gap: "var(--space-2)" }}
              >
                <span>A newer unsaved edit exists in this browser.</span>
                <span className="row" style={{ gap: "var(--space-2)" }}>
                  <Button
                    size="sm"
                    onClick={() => {
                      setDraft(backup.draft);
                      setDirty(true);
                      setEditorRev((r) => r + 1);
                      setBackup(null);
                      toast("Restored unsaved draft", "info");
                    }}
                  >
                    Restore backup
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      clearLocalBackup(version.id);
                      setBackup(null);
                    }}
                  >
                    Discard
                  </Button>
                </span>
              </div>
            </Alert>
          ) : null}
          {editable ? (
            <>
              {item.kind === "document" ? (
                <Card title="File" description="The PDF students open or download, and what it is.">
                  <DocumentEditor
                    value={draft.body.document}
                    onChange={(document) => change({ body: { ...draft.body, document } })}
                  />
                </Card>
              ) : null}
              <Card
                title={
                  item.kind === "question"
                    ? "Question"
                    : item.kind === "document"
                      ? "Description (optional)"
                      : "Content"
                }
                description={
                  item.kind === "document"
                    ? "One or two lines on what the file covers, shown above the download."
                    : "Write in Nepali, English or both. Put maths between dollar signs: $x^2$."
                }
                actions={
                  <div className="row row--wrap" style={{ gap: "var(--space-2)" }}>
                    {otherHasBody ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={async () => {
                          const currentNonEmpty = hasContent({ [lang]: draft.body[lang] });
                          if (currentNonEmpty) {
                            const ok = await confirm({
                              title: `Overwrite ${lang === "ne" ? "Nepali" : "English"} blocks?`,
                              message: `Replace current ${lang === "ne" ? "नेपाली" : "English"} blocks with a copy of ${otherLang === "ne" ? "नेपाली" : "English"}?`,
                              confirmLabel: "Copy blocks",
                            });
                            if (!ok) return;
                          }
                          change({
                            body: { ...draft.body, [lang]: structuredClone(draft.body[otherLang]) },
                          });
                          setEditorRev((r) => r + 1);
                          toast(`Copied blocks from ${otherLang === "ne" ? "नेपाली" : "English"}`, "info");
                        }}
                      >
                        Copy from {otherLang === "ne" ? "नेपाली" : "English"}
                      </Button>
                    ) : null}
                    <Segmented label="Editing language" value={lang} onChange={setLang} options={LANGS} />
                  </div>
                }
              >
                <BlockEditor
                  key={`body-${lang}-${editorRev}`}
                  lang={lang}
                  blocks={draft.body[lang] ?? []}
                  onChange={(blocks) => change({ body: { ...draft.body, [lang]: blocks } })}
                />
              </Card>
              {item.questionType ? (
                <Card
                  title="Answer and marking"
                  description="Students never see this until they answer."
                  actions={
                    <Segmented label="Answer language" value={lang} onChange={setLang} options={LANGS} />
                  }
                >
                  <AnswerEditor
                    key={`answer-${lang}`}
                    questionType={item.questionType}
                    answer={draft.answer}
                    body={draft.body}
                    lang={lang}
                    onAnswer={(answer) => change({ answer })}
                    onBody={(body) => change({ body })}
                  />
                </Card>
              ) : null}
              <Card title="Details">
                <MetaEditor
                  meta={draft.meta}
                  isQuestion={item.kind === "question"}
                  {...(item.kind === "document"
                    ? { titleHint: "Students see this name, e.g. “Sets: formula sheet”" }
                    : {})}
                  onChange={(meta) => change({ meta })}
                />
              </Card>
              {problems.length > 0 ? (
                <Alert tone="warning" title="Before submitting">
                  <ul>
                    {problems.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Alert>
              ) : (
                <Alert tone="success" title="Ready for review">
                  Everything required is filled in. Submit when you are happy with it.
                </Alert>
              )}
            </>
          ) : (
            <ReadOnlyNote state={version.state} isAuthor={version.authorId === me.id} />
          )}
          {can.review(me, version) ? (
            <ReviewPanel
              itemId={item.id}
              versionId={version.id}
              kind={item.kind}
              isBilingual={hasContent({ ne: version.body.ne }) && hasContent({ en: version.body.en })}
              onDone={refresh}
            />
          ) : null}
          <ReviewHistory versionId={version.id} />
          <Card
            title="Where it appears"
            description="One item can be used in many places and is edited once."
          >
            <PlacementsPanel itemId={item.id} itemKind={item.kind} canEdit={can.createContent(me)} />
          </Card>
          <VersionList detail={detail} />
        </div>

        <aside className="sticky stack stack--sm">
          <div className="row row--between">
            <Segmented
              label="Preview language"
              value={previewLang}
              onChange={setPreviewLang}
              options={LANGS}
            />
            <Segmented
              label="Preview size"
              value={device}
              onChange={setDevice}
              options={[
                { value: "phone", label: <Smartphone size={14} aria-label="Phone" /> },
                { value: "wide", label: <Monitor size={14} aria-label="Wide" /> },
              ]}
            />
          </div>
          <div className={`preview-frame${device === "phone" ? " preview-frame--phone" : ""}`}>
            <div className="preview-frame__bar">
              <span>Student view</span>
              <span>{previewLang === "ne" ? "नेपाली" : "English"}</span>
            </div>
            <div className="preview-frame__body">
              <Preview body={draft.body} answer={draft.answer} meta={draft.meta} locale={previewLang} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

const FLOW: { state: VersionState; label: string }[] = [
  { state: "draft", label: "Draft" },
  { state: "in_review", label: "In review" },
  { state: "approved", label: "Approved" },
  { state: "published", label: "Published" },
];

/** Where this version is in the editorial workflow (product architecture §3). */
function WorkflowStepper({ state }: { state: VersionState }) {
  const position =
    state === "changes_requested" ? 0 : state === "archived" ? 4 : FLOW.findIndex((f) => f.state === state);
  return (
    <ol className="stepper" aria-label="Workflow">
      {FLOW.map((step, i) => {
        const done = i < position || (state === "archived" && i <= 3);
        const current = i === position;
        const warn = current && state === "changes_requested";
        return (
          <li key={step.state} className="row" style={{ gap: "var(--space-2)" }}>
            {i > 0 ? (
              <span className={`stepper__line${done || current ? " stepper__line--done" : ""}`} />
            ) : null}
            <span
              className={`stepper__step${done ? " stepper__step--done" : ""}${current ? " stepper__step--current" : ""}${warn ? " stepper__step--warn" : ""}`}
              aria-current={current ? "step" : undefined}
            >
              <span className="stepper__dot">
                {done ? <Check size={12} strokeWidth={3} aria-hidden /> : null}
              </span>
              {warn ? "Changes requested" : step.label}
            </span>
          </li>
        );
      })}
      {state === "archived" ? <li className="badge">Archived</li> : null}
    </ol>
  );
}

function ReadOnlyNote({ state, isAuthor }: { state: VersionState; isAuthor: boolean }) {
  const text: Partial<Record<VersionState, string>> = {
    in_review: isAuthor
      ? "Submitted. A reviewer will approve it or ask for changes; you will see their comments here."
      : "Waiting for review. Reviewers check accuracy, syllabus alignment and language.",
    approved: "Approved by a reviewer. An academic admin publishes it to students.",
    published: "Live for students. To fix something, start a correction; it goes through review again.",
    archived: "Archived: students do not see it. Start a correction to bring it back.",
    draft: "Only the author or an academic admin can edit this draft.",
    changes_requested: "Only the author or an academic admin can make the requested changes.",
  };
  return <Alert title="Read-only">{text[state]}</Alert>;
}

const CHECKLIST: {
  key: string;
  label: string;
  questionOnly?: boolean;
  bilingualOnly?: boolean;
  documentOnly?: boolean;
}[] = [
  { key: "accurate", label: "Content and answer are accurate" },
  {
    key: "fileReadable",
    label: "File opens, every page is readable and nothing is cut off",
    documentOnly: true,
  },
  { key: "aligned", label: "Matches the official syllabus" },
  { key: "clear", label: "Clear language, suitable for Grade 10" },
  { key: "solutionVerified", label: "Solution and marking scheme verified", questionOnly: true },
  { key: "bilingual", label: "Nepali and English versions match", bilingualOnly: true },
];

function ReviewPanel({
  itemId,
  versionId,
  kind,
  isBilingual,
  onDone,
}: {
  itemId: string;
  versionId: string;
  kind: ItemKind;
  isBilingual: boolean;
  onDone: () => Promise<void>;
}) {
  const toast = useToast();
  const navigate = useNavigate();
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [comment, setComment] = useState("");
  // "Next" stays with the same kind, so reviewing a batch of documents moves to the next document.
  const queue = useQuery({
    queryKey: ["review-queue", kind],
    queryFn: () => api.reviewQueue(kind),
    staleTime: 30_000,
  });
  const nextInQueue = queue.data?.find((q) => q.id !== itemId);
  const visibleChecklist = CHECKLIST.filter(
    (c) =>
      (!c.questionOnly || kind === "question") &&
      (!c.bilingualOnly || isBilingual) &&
      (!c.documentOnly || kind === "document"),
  );
  const review = useMutation({
    mutationFn: ({ decision }: { decision: "approve" | "changes_requested"; goNext?: boolean }) =>
      api.review(versionId, {
        decision,
        checklist: checks,
        ...(comment.trim() ? { comment: comment.trim() } : {}),
      }),
    onSuccess: async (_v, { decision, goNext }) => {
      toast(
        decision === "approve" ? "Approved" : "Changes requested",
        decision === "approve" ? "success" : "info",
      );
      await onDone();
      if (decision === "approve" && goNext && nextInQueue) {
        navigate(`/items/${nextInQueue.id}`);
      }
    },
  });
  const allChecked = visibleChecklist.every((c) => checks[c.key]);
  return (
    <Card
      title="Your review"
      description="Approve only when every check is true. Explain any change you ask for."
      footer={
        <>
          <Button
            icon={MessageSquare}
            disabled={!comment.trim()}
            loading={review.isPending && review.variables?.decision === "changes_requested"}
            onClick={() => review.mutate({ decision: "changes_requested" })}
          >
            Request changes
          </Button>
          <Button
            variant={nextInQueue ? "ghost" : "primary"}
            icon={ThumbsUp}
            disabled={!allChecked}
            loading={
              review.isPending && review.variables?.decision === "approve" && !review.variables?.goNext
            }
            onClick={() => review.mutate({ decision: "approve", goNext: false })}
          >
            Approve
          </Button>
          {nextInQueue ? (
            <Button
              variant="primary"
              icon={ThumbsUp}
              disabled={!allChecked}
              loading={review.isPending && Boolean(review.variables?.goNext)}
              onClick={() => review.mutate({ decision: "approve", goNext: true })}
            >
              Approve &amp; next
            </Button>
          ) : null}
        </>
      }
    >
      <div className="stack">
        <div className="stack stack--sm">
          {visibleChecklist.map((c) => (
            <label key={c.key} className="check">
              <input
                type="checkbox"
                checked={checks[c.key] ?? false}
                onChange={(e) => setChecks({ ...checks, [c.key]: e.target.checked })}
              />
              {c.label}
            </label>
          ))}
        </div>
        <Field label="Comment" hint="Required when requesting changes">
          <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
        </Field>
        <ErrorNote error={review.error} />
      </div>
    </Card>
  );
}

function ReviewHistory({ versionId }: { versionId: string }) {
  const reviews = useQuery({ queryKey: ["reviews", versionId], queryFn: () => api.reviews(versionId) });
  const staff = useQuery({ queryKey: ["staff"], queryFn: api.staff, staleTime: 5 * 60_000 });
  if (!reviews.data || reviews.data.length === 0) return null;
  const nameOf = (id: string) => staff.data?.find((s) => s.id === id)?.name ?? "Reviewer";
  return (
    <Card title="Reviews of this version">
      <div className="stack">
        {reviews.data.map((r) => (
          <div key={r.id} className="review row" style={{ alignItems: "flex-start", gap: "var(--space-3)" }}>
            <Avatar name={nameOf(r.reviewerId)} />
            <div className="grow">
              <div className="row row--wrap">
                <strong>{nameOf(r.reviewerId)}</strong>
                <span className={`badge ${r.decision === "approve" ? "badge--green" : "badge--red"}`}>
                  {r.decision === "approve" ? "Approved" : "Changes requested"}
                </span>
                <span className="subtle">
                  <TimeAgo iso={r.createdAt} />
                </span>
              </div>
              {r.comment ? (
                <p style={{ marginTop: "var(--space-1)", whiteSpace: "pre-wrap" }}>{r.comment}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function VersionList({ detail }: { detail: ItemDetail }) {
  if (detail.versions.length < 2) return null;
  return (
    <Card
      title={
        <span className="row">
          <History size={16} aria-hidden /> History
        </span>
      }
    >
      <ul className="plain">
        {detail.versions.map((v) => (
          <li key={v.id} className="row">
            <span className="mono" style={{ width: "2.5rem" }}>
              v{v.versionNo}
            </span>
            <StateBadge state={v.state} />
            <span className="subtle">
              <TimeAgo iso={v.createdAt} />
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
