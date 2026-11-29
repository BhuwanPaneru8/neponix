import type { ItemKind, NodeTree, PlacementRole } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { api } from "../api/studio.js";
import { CurriculumPicker, useSelectedCurriculum } from "../components/CurriculumPicker.js";
import { ErrorNote } from "../components/ui.js";

function flatten(nodes: NodeTree[], depth = 0): { node: NodeTree; depth: number }[] {
  return nodes.flatMap((node) => [{ node, depth }, ...flatten(node.children, depth + 1)]);
}

function rolesFor(kind: ItemKind): PlacementRole[] {
  if (kind === "lesson") return ["lesson"];
  if (kind === "note") return ["note"];
  if (kind === "document") return ["resource"];
  return ["practice", "example"];
}

/** Where this item appears in the syllabus; one item can be placed in many places (C-05). */
export function PlacementsPanel({
  itemId,
  itemKind,
  canEdit,
}: {
  itemId: string;
  itemKind: ItemKind;
  canEdit: boolean;
}) {
  const queryClient = useQueryClient();
  const [curriculumId, setCurriculumId] = useSelectedCurriculum();
  const [nodeId, setNodeId] = useState("");
  const allowedRoles = rolesFor(itemKind);
  const [role, setRole] = useState<PlacementRole>(allowedRoles[0] ?? "practice");
  const onPick = useCallback(
    (c: { id: string } | null) => {
      setCurriculumId(c?.id ?? null);
      setNodeId("");
    },
    [setCurriculumId],
  );

  const placements = useQuery({
    queryKey: ["placements", itemId],
    queryFn: () => api.placementsOfItem(itemId),
  });
  const tree = useQuery({
    queryKey: ["tree", curriculumId],
    queryFn: () => api.tree(curriculumId as string),
    enabled: curriculumId !== null,
  });
  const flat = flatten(tree.data ?? []);
  const titleOf = (id: string) =>
    flat.find((f) => f.node.id === id)?.node.titleEn ?? "Node in another curriculum";

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["placements", itemId] });
  const place = useMutation({ mutationFn: () => api.place(itemId, { nodeId, role }), onSuccess: refresh });
  const unplace = useMutation({
    mutationFn: (p: { nodeId: string; role: PlacementRole }) => api.unplace(itemId, p.nodeId, p.role),
    onSuccess: refresh,
  });

  return (
    <div className="stack">
      {placements.data?.length === 0 ? <p className="muted">Not placed anywhere yet.</p> : null}
      <ul className="plain">
        {placements.data?.map((p) => (
          <li key={`${p.nodeId}-${p.role}`} className="row">
            <span>
              {p.nodeLabel ?? titleOf(p.nodeId)} <span className="muted">· {p.role}</span>
            </span>
            {canEdit ? (
              <button
                className="btn btn--sm btn--danger-ghost"
                type="button"
                onClick={() => unplace.mutate(p)}
              >
                Remove
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {canEdit ? (
        <>
          <CurriculumPicker curriculumId={curriculumId} onChange={onPick} />
          <div className="row">
            <select aria-label="Syllabus node" value={nodeId} onChange={(e) => setNodeId(e.target.value)}>
              <option value="">Choose where…</option>
              {flat.map(({ node, depth }) => (
                <option key={node.id} value={node.id}>
                  {"  ".repeat(depth)}
                  {node.titleEn} ({node.kind})
                </option>
              ))}
            </select>
            <select aria-label="Role" value={role} onChange={(e) => setRole(e.target.value as PlacementRole)}>
              {allowedRoles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <button
              className="btn btn--sm"
              type="button"
              disabled={!nodeId || place.isPending}
              onClick={() => place.mutate()}
            >
              Place
            </button>
          </div>
        </>
      ) : null}
      <ErrorNote error={placements.error ?? place.error ?? unplace.error} />
    </div>
  );
}
