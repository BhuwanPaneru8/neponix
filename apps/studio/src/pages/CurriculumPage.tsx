import type { CurriculumStatus, NodeKind, NodeTree } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Copy,
  FolderPlus,
  ListTree,
  Pencil,
  Plus,
  Settings2,
  Trash2,
  X,
} from "lucide-react";
import { type FormEvent, useCallback, useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { CurriculumPicker, useSelectedCurriculum } from "../components/CurriculumPicker.js";
import { useConfirm, useToast } from "../components/feedback.js";
import { Alert, Button, Card, EmptyState, ErrorNote, Field, Loading, PageHeader } from "../components/ui.js";
import { can } from "../lib/permissions.js";

const KINDS: NodeKind[] = ["subject", "unit", "chapter", "topic"];
const childKinds = (parent: NodeKind | null): NodeKind[] =>
  parent === null ? ["subject"] : KINDS.slice(KINDS.indexOf(parent) + 1);

/** Turns a title into a node code, e.g. "Venn Diagrams" → "venn-diagrams". */
export const toCode = (title: string) =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 64)
    .replace(/^-+|-+$/g, "");

/** Syllabus tree (C-01): programs, curriculum versions and Subject → Unit → Chapter → Topic. */
export function CurriculumPage() {
  const me = useMe();
  const editable = can.editCurriculum(me);
  const [curriculumId, setCurriculumId] = useSelectedCurriculum();
  const [status, setStatus] = useState<CurriculumStatus | null>(null);
  const [setupOpen, setSetupOpen] = useState(false);
  const onPick = useCallback(
    (c: { id: string; status?: CurriculumStatus } | null) => {
      setCurriculumId(c?.id ?? null);
      setStatus(c?.status ?? null);
    },
    [setCurriculumId],
  );

  return (
    <div className="page">
      <PageHeader
        title="Curriculum"
        subtitle="The official syllabus as a tree. Content is placed under topics; topic codes are used in spreadsheet import."
        actions={
          <>
            <CurriculumPicker curriculumId={curriculumId} onChange={onPick} />
            {editable ? (
              <Button icon={Settings2} onClick={() => setSetupOpen((v) => !v)} aria-expanded={setupOpen}>
                Programs and versions
              </Button>
            ) : null}
          </>
        }
      />
      <div className="stack stack--lg">
        {editable && setupOpen ? <SetupPanel onCreated={onPick} onClose={() => setSetupOpen(false)} /> : null}
        {editable && curriculumId && status === "draft" ? <ActivateBar curriculumId={curriculumId} /> : null}
        {curriculumId ? (
          <Tree curriculumId={curriculumId} editable={editable} />
        ) : (
          <EmptyState
            icon={ListTree}
            title="No curriculum yet"
            action={
              editable ? (
                <Button variant="primary" icon={Plus} onClick={() => setSetupOpen(true)}>
                  Create a program
                </Button>
              ) : undefined
            }
          >
            Start with a program such as “SEE Grade 10”, then add a curriculum version like “CDC-2078”.
          </EmptyState>
        )}
      </div>
    </div>
  );
}

function ActivateBar({ curriculumId }: { curriculumId: string }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const activate = useMutation({
    mutationFn: () => api.activateCurriculum(curriculumId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["curricula"] });
      toast("This version is now active");
    },
  });
  return (
    <Alert tone="warning" title="This version is a draft">
      <div className="row row--wrap row--between">
        <span>Students see the active version. Make this one active when the tree is complete.</span>
        <Button
          size="sm"
          variant="primary"
          icon={CheckCircle2}
          loading={activate.isPending}
          onClick={() => activate.mutate()}
        >
          Make this version active
        </Button>
      </div>
      <ErrorNote error={activate.error} />
    </Alert>
  );
}

function SetupPanel({
  onCreated,
  onClose,
}: {
  onCreated: (c: { id: string; status: CurriculumStatus }) => void;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [program, setProgram] = useState({ code: "", nameNe: "", nameEn: "" });
  const [version, setVersion] = useState("");
  const [programId, setProgramId] = useState("");
  const programs = useQuery({ queryKey: ["programs"], queryFn: api.programs });
  const chosenProgram = programId || programs.data?.[0]?.id || "";

  const createProgram = useMutation({
    mutationFn: () => api.createProgram(program),
    onSuccess: async (p) => {
      await queryClient.invalidateQueries({ queryKey: ["programs"] });
      setProgram({ code: "", nameNe: "", nameEn: "" });
      setProgramId(p.id);
      toast(`Program “${p.nameEn}” added`);
    },
  });
  const createCurriculum = useMutation({
    mutationFn: () => api.createCurriculum(chosenProgram, version),
    onSuccess: async (c) => {
      await queryClient.invalidateQueries({ queryKey: ["curricula"] });
      onCreated(c);
      setVersion("");
      toast(`Version ${c.versionLabel} added as a draft`);
    },
  });

  const submitProgram = (e: FormEvent) => {
    e.preventDefault();
    createProgram.mutate();
  };

  return (
    <Card
      title="Programs and versions"
      description="A program is a course of study (SEE Grade 10). Each program has curriculum versions; one is active."
      actions={<Button variant="ghost" icon={X} aria-label="Close" onClick={onClose} />}
    >
      <div className="grid-2">
        <form className="stack stack--sm" onSubmit={submitProgram}>
          <h3 className="card__title">New program</h3>
          <Field label="Code" hint="Lowercase with hyphens, e.g. see-grade-10">
            <input
              value={program.code}
              onChange={(e) => setProgram({ ...program, code: e.target.value })}
              required
            />
          </Field>
          <Field label="Name (Nepali)">
            <input
              lang="ne"
              value={program.nameNe}
              onChange={(e) => setProgram({ ...program, nameNe: e.target.value })}
              required
            />
          </Field>
          <Field label="Name (English)">
            <input
              value={program.nameEn}
              onChange={(e) => setProgram({ ...program, nameEn: e.target.value })}
              required
            />
          </Field>
          <div>
            <Button type="submit" icon={Plus} loading={createProgram.isPending}>
              Add program
            </Button>
          </div>
          <ErrorNote error={createProgram.error} />
        </form>
        <form
          className="stack stack--sm"
          onSubmit={(e) => {
            e.preventDefault();
            if (chosenProgram) createCurriculum.mutate();
          }}
        >
          <h3 className="card__title">New curriculum version</h3>
          <Field label="Program">
            <select value={chosenProgram} onChange={(e) => setProgramId(e.target.value)}>
              {programs.data?.length === 0 ? <option value="">Add a program first</option> : null}
              {programs.data?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nameEn}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Version label" hint="e.g. CDC-2078">
            <input value={version} onChange={(e) => setVersion(e.target.value)} required />
          </Field>
          <div>
            <Button type="submit" icon={Plus} disabled={!chosenProgram} loading={createCurriculum.isPending}>
              Add version
            </Button>
          </div>
          <ErrorNote error={createCurriculum.error} />
        </form>
      </div>
    </Card>
  );
}

function Tree({ curriculumId, editable }: { curriculumId: string; editable: boolean }) {
  const tree = useQuery({ queryKey: ["tree", curriculumId], queryFn: () => api.tree(curriculumId) });
  if (tree.isPending) return <Loading rows={6} />;
  if (tree.error) return <ErrorNote error={tree.error} />;
  return (
    <Card title="Syllabus tree" description="Nepali title · English title · code">
      <div className="tree">
        {tree.data.length === 0 ? <p className="subtle">No subjects yet. Add the first one below.</p> : null}
        <ul>
          {tree.data.map((node, i) => (
            <TreeRow
              key={node.id}
              node={node}
              index={i}
              siblings={tree.data.length}
              editable={editable}
              curriculumId={curriculumId}
            />
          ))}
        </ul>
        {editable ? <AddNode curriculumId={curriculumId} parent={null} /> : null}
      </div>
    </Card>
  );
}

function TreeRow({
  node,
  index,
  siblings,
  editable,
  curriculumId,
}: {
  node: NodeTree;
  index: number;
  siblings: number;
  editable: boolean;
  curriculumId: string;
}) {
  const queryClient = useQueryClient();
  const confirm = useConfirm();
  const toast = useToast();
  const [renaming, setRenaming] = useState(false);
  const [adding, setAdding] = useState(false);
  const [titles, setTitles] = useState({ ne: node.titleNe, en: node.titleEn });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["tree", curriculumId] });

  const move = useMutation({
    mutationFn: (to: number) => api.moveNode(node.id, node.parentId, to),
    onSuccess: refresh,
  });
  const rename = useMutation({
    mutationFn: () => api.renameNode(node.id, titles.ne, titles.en),
    onSuccess: async () => {
      await refresh();
      setRenaming(false);
    },
  });
  const remove = useMutation({
    mutationFn: () => api.deleteNode(node.id),
    onSuccess: async () => {
      await refresh();
      toast(`Deleted “${node.titleEn}”`, "info");
    },
  });

  return (
    <li>
      <div className="tree__row">
        <span className={`kind kind--${node.kind}`}>{node.kind}</span>
        {renaming ? (
          <form
            className="row grow"
            onSubmit={(e) => {
              e.preventDefault();
              rename.mutate();
            }}
          >
            <input
              lang="ne"
              aria-label="Nepali title"
              value={titles.ne}
              onChange={(e) => setTitles({ ...titles, ne: e.target.value })}
            />
            <input
              aria-label="English title"
              value={titles.en}
              onChange={(e) => setTitles({ ...titles, en: e.target.value })}
            />
            <Button size="sm" type="submit" variant="primary" loading={rename.isPending}>
              Save
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setRenaming(false)}>
              Cancel
            </Button>
          </form>
        ) : (
          <span className="tree__title">
            <span lang="ne">{node.titleNe}</span> <span className="muted">· {node.titleEn}</span>{" "}
            <button
              type="button"
              className="tag mono"
              style={{ border: 0, cursor: "copy" }}
              title="Copy code for spreadsheet import"
              onClick={() => {
                void navigator.clipboard?.writeText(node.code);
                toast(`Copied ${node.code}`, "info");
              }}
            >
              {node.code} <Copy size={10} aria-hidden style={{ display: "inline", marginLeft: 3 }} />
            </button>
          </span>
        )}
        {editable && !renaming ? (
          <span className="tree__actions">
            <Button
              size="sm"
              variant="ghost"
              icon={ArrowUp}
              disabled={index === 0}
              onClick={() => move.mutate(index - 1)}
              aria-label="Move up"
            />
            <Button
              size="sm"
              variant="ghost"
              icon={ArrowDown}
              disabled={index === siblings - 1}
              onClick={() => move.mutate(index + 1)}
              aria-label="Move down"
            />
            <Button
              size="sm"
              variant="ghost"
              icon={Pencil}
              onClick={() => setRenaming(true)}
              aria-label={`Rename ${node.titleEn}`}
            />
            {node.kind !== "topic" ? (
              <Button size="sm" variant="ghost" icon={FolderPlus} onClick={() => setAdding((v) => !v)}>
                Add inside
              </Button>
            ) : null}
            <Button
              size="sm"
              variant="danger-ghost"
              icon={Trash2}
              aria-label={`Delete ${node.titleEn}`}
              onClick={async () => {
                const ok = await confirm({
                  title: `Delete “${node.titleEn}”?`,
                  message:
                    "Everything inside it is deleted too. Nodes that have content placed under them cannot be deleted.",
                  confirmLabel: "Delete",
                  danger: true,
                });
                if (ok) remove.mutate();
              }}
            />
          </span>
        ) : null}
      </div>
      <ErrorNote error={move.error ?? rename.error ?? remove.error} />
      {adding ? <AddNode curriculumId={curriculumId} parent={node} onDone={() => setAdding(false)} /> : null}
      {node.children.length > 0 ? (
        <ul>
          {node.children.map((child, i) => (
            <TreeRow
              key={child.id}
              node={child}
              index={i}
              siblings={node.children.length}
              editable={editable}
              curriculumId={curriculumId}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function AddNode({
  curriculumId,
  parent,
  onDone,
}: {
  curriculumId: string;
  parent: NodeTree | null;
  onDone?: () => void;
}) {
  const queryClient = useQueryClient();
  const kinds = childKinds(parent?.kind ?? null);
  const [kind, setKind] = useState<NodeKind>(kinds[kinds.length > 1 ? 1 : 0] ?? "subject");
  const [titleNe, setTitleNe] = useState("");
  const [titleEn, setTitleEn] = useState("");
  // Codes are unique per curriculum, so nested nodes are prefixed with their parent's code.
  const code = parent ? toCode(`${parent.code} ${titleEn}`) : toCode(titleEn);
  const create = useMutation({
    mutationFn: () =>
      api.createNode(curriculumId, { parentId: parent?.id ?? null, kind, code, titleNe, titleEn }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["tree", curriculumId] });
      setTitleNe("");
      setTitleEn("");
      onDone?.();
    },
  });
  return (
    <form
      className="tree__add stack stack--sm"
      onSubmit={(e) => {
        e.preventDefault();
        create.mutate();
      }}
    >
      <div className="row row--wrap">
        <select aria-label="Kind" value={kind} onChange={(e) => setKind(e.target.value as NodeKind)}>
          {kinds.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
        <input
          lang="ne"
          aria-label="Nepali title"
          placeholder="Title (Nepali)"
          value={titleNe}
          onChange={(e) => setTitleNe(e.target.value)}
          required
        />
        <input
          aria-label="English title"
          placeholder="Title (English)"
          value={titleEn}
          onChange={(e) => setTitleEn(e.target.value)}
          required
        />
        <Button size="sm" type="submit" icon={Plus} disabled={!toCode(titleEn)} loading={create.isPending}>
          Add {kind}
        </Button>
        {code ? <span className="subtle mono">code: {code}</span> : null}
      </div>
      <ErrorNote error={create.error} />
    </form>
  );
}
