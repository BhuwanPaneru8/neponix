import type { StaffMe, VersionState } from "@elearning/contracts";

// Mirrors the server's workflow rules (apps/api/src/modules/content/workflow.ts) to decide which
// buttons to show. The server remains the authority and re-checks every action.

type Role = StaffMe["roles"][number];
const has = (me: StaffMe, ...roles: Role[]) => me.roles.some((r) => roles.includes(r));
const isAdmin = (me: StaffMe) => has(me, "academic_admin", "owner");
type V = { state: VersionState; authorId: string };

export const can = {
  createContent: (me: StaffMe) => has(me, "author", "academic_admin", "owner"),
  editCurriculum: (me: StaffMe) => isAdmin(me),
  viewReports: (me: StaffMe) => isAdmin(me),
  reviewAny: (me: StaffMe) => has(me, "reviewer", "academic_admin", "owner"),
  edit: (me: StaffMe, v: V) =>
    (v.state === "draft" || v.state === "changes_requested") && (v.authorId === me.id || isAdmin(me)),
  review: (me: StaffMe, v: V) =>
    v.state === "in_review" && v.authorId !== me.id && has(me, "reviewer", "academic_admin", "owner"),
  publish: (me: StaffMe, v: V) => v.state === "approved" && isAdmin(me),
  archive: (me: StaffMe, v: V) => v.state === "published" && isAdmin(me),
  correct: (me: StaffMe, v: V) =>
    (v.state === "published" || v.state === "archived") && has(me, "author", "academic_admin", "owner"),
};
