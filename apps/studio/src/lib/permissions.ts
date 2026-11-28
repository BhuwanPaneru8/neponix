import type { StaffMe, StaffRole, VersionState } from "@elearning/contracts";

// Mirrors the server's RBAC & workflow rules so the UI shows only allowed actions.
// The API enforces every rule independently on the server.

export type Role = StaffRole;
const has = (me: StaffMe, ...roles: Role[]) => me.roles.some((r) => roles.includes(r));
const isAdmin = (me: StaffMe) => has(me, "academic_admin", "owner");
type V = { state: VersionState; authorId: string };

export const ROLE_LABELS: Record<Role, string> = {
  owner: "Super Admin",
  academic_admin: "Admin",
  teacher: "Teacher",
  reviewer: "Reviewer",
  author: "Author",
  support: "Support",
};

export const ROLE_TONES: Record<Role, "red" | "blue" | "violet" | "amber" | "green" | "gray"> = {
  owner: "red",
  academic_admin: "blue",
  teacher: "violet",
  reviewer: "amber",
  author: "green",
  support: "gray",
};

export const can = {
  isSuperAdmin: (me: StaffMe) => has(me, "owner"),
  manageStaff: (me: StaffMe) => isAdmin(me),
  manageAdmins: (me: StaffMe) => has(me, "owner"),
  viewLearners: (me: StaffMe) => has(me, "owner", "academic_admin", "support"),
  viewCompanyOverview: (me: StaffMe) => has(me, "owner", "academic_admin", "support"),
  viewAuditLog: (me: StaffMe) => isAdmin(me),
  viewSystemOps: (me: StaffMe) => has(me, "owner", "academic_admin", "support"),
  manageNotices: (me: StaffMe) => isAdmin(me),
  manageClassrooms: (me: StaffMe) => has(me, "teacher", "academic_admin", "owner"),
  createContent: (me: StaffMe) => has(me, "author", "teacher", "academic_admin", "owner"),
  editCurriculum: (me: StaffMe) => isAdmin(me),
  viewReports: (me: StaffMe) => isAdmin(me),
  triageReports: (me: StaffMe) => has(me, "reviewer", "teacher", "academic_admin", "support", "owner"),
  reviewAny: (me: StaffMe) => has(me, "reviewer", "teacher", "academic_admin", "owner"),
  edit: (me: StaffMe, v: V) =>
    (v.state === "draft" || v.state === "changes_requested") &&
    ((v.authorId === me.id && has(me, "author", "teacher")) || isAdmin(me)),
  review: (me: StaffMe, v: V) =>
    v.state === "in_review" &&
    v.authorId !== me.id &&
    has(me, "reviewer", "teacher", "academic_admin", "owner"),
  publish: (me: StaffMe, v: V) => v.state === "approved" && isAdmin(me),
  archive: (me: StaffMe, v: V) => v.state === "published" && isAdmin(me),
  correct: (me: StaffMe, v: V) =>
    (v.state === "published" || v.state === "archived") &&
    has(me, "author", "teacher", "academic_admin", "owner"),
};
