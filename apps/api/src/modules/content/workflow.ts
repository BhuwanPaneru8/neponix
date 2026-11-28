import type { VersionState } from "@elearning/contracts";
import type { AuthUser, StaffRole } from "../../lib/auth.js";

/**
 * Editorial workflow (product architecture §3, PRD C-04):
 *
 *   draft ──submit──► in_review ──approve──► approved ──publish──► published ──archive──► archived
 *     ▲                   │
 *     └─request_changes◄──┘   (changes_requested behaves like draft for editing and submitting)
 *
 * Nobody approves or requests changes on a version they authored (two-person verification).
 */
export type WorkflowAction = "edit" | "submit" | "approve" | "request_changes" | "publish" | "archive";

export interface VersionFacts {
  state: VersionState;
  authorId: string;
  lastEditedBy?: string | null;
}

export type WorkflowDecision =
  | { ok: true; next: VersionState }
  | { ok: false; code: "invalid_transition" | "forbidden" | "self_review"; reason: string };

const ADMINS: readonly StaffRole[] = ["academic_admin", "owner"];
const CREATORS: readonly StaffRole[] = ["author", "teacher", ...ADMINS];
const REVIEWERS: readonly StaffRole[] = ["reviewer", "teacher", ...ADMINS];
const EDITABLE: readonly VersionState[] = ["draft", "changes_requested"];

const RULES: Record<
  WorkflowAction,
  { from: readonly VersionState[]; next: (s: VersionState) => VersionState }
> = {
  edit: { from: EDITABLE, next: (s) => s },
  submit: { from: EDITABLE, next: () => "in_review" },
  approve: { from: ["in_review"], next: () => "approved" },
  request_changes: { from: ["in_review"], next: () => "changes_requested" },
  publish: { from: ["approved"], next: () => "published" },
  archive: { from: ["published"], next: () => "archived" },
};

const hasAny = (actor: AuthUser, roles: readonly StaffRole[]) => actor.roles.some((r) => roles.includes(r));

/** Decides whether `actor` may perform `action` on a version, and what state it moves to. */
export function decide(action: WorkflowAction, version: VersionFacts, actor: AuthUser): WorkflowDecision {
  const rule = RULES[action];
  if (!rule.from.includes(version.state)) {
    return {
      ok: false,
      code: "invalid_transition",
      reason: `Cannot ${action} a version that is ${version.state}`,
    };
  }
  const isAuthor = version.authorId === actor.id;

  switch (action) {
    case "edit":
    case "submit":
      if (!((isAuthor && hasAny(actor, CREATORS)) || hasAny(actor, ADMINS))) {
        return { ok: false, code: "forbidden", reason: "Only the author or an academic admin can do this" };
      }
      break;
    case "approve":
    case "request_changes":
      if (!hasAny(actor, REVIEWERS))
        return { ok: false, code: "forbidden", reason: "Reviewer role required" };
      if (isAuthor || (version.lastEditedBy !== null && version.lastEditedBy === actor.id)) {
        return { ok: false, code: "self_review", reason: "You cannot review work you authored or edited" };
      }
      break;
    case "publish":
    case "archive":
      if (!hasAny(actor, ADMINS))
        return { ok: false, code: "forbidden", reason: "Academic admin role required" };
      break;
  }
  return { ok: true, next: rule.next(version.state) };
}
