import type { StaffMe } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { can } from "./permissions.js";

const staff = (id: string, roles: StaffMe["roles"]): StaffMe => ({
  id,
  name: id,
  email: `${id}@x.test`,
  roles,
});
const author = staff("author", ["author"]);
const reviewer = staff("reviewer", ["reviewer"]);
const teacher = staff("teacher", ["teacher"]);
const support = staff("support", ["support"]);
const admin = staff("admin", ["academic_admin"]);
const owner = staff("owner", ["owner"]);

describe("Studio RBAC & editorial button rules", () => {
  it("lets authors, teachers, or admins edit drafts, and never allows self-review", () => {
    expect(can.edit(author, { state: "draft", authorId: "author" })).toBe(true);
    expect(can.edit(teacher, { state: "draft", authorId: "teacher" })).toBe(true);
    expect(can.edit(admin, { state: "changes_requested", authorId: "author" })).toBe(true);
    expect(can.edit(reviewer, { state: "draft", authorId: "author" })).toBe(false);
    expect(can.edit(author, { state: "in_review", authorId: "author" })).toBe(false);

    expect(can.review(reviewer, { state: "in_review", authorId: "author" })).toBe(true);
    expect(can.review(teacher, { state: "in_review", authorId: "author" })).toBe(true);
    expect(can.review(teacher, { state: "in_review", authorId: "teacher" })).toBe(false);
    const authorReviewer = staff("author", ["author", "reviewer"]);
    expect(can.review(authorReviewer, { state: "in_review", authorId: "author" })).toBe(false);
  });

  it("enforces admin publish rules and separates Super Admin from Admin, Teacher, and Support capabilities", () => {
    expect(can.publish(admin, { state: "approved", authorId: "author" })).toBe(true);
    expect(can.publish(owner, { state: "approved", authorId: "author" })).toBe(true);
    expect(can.publish(teacher, { state: "approved", authorId: "author" })).toBe(false);
    expect(can.publish(reviewer, { state: "approved", authorId: "author" })).toBe(false);

    expect(can.manageAdmins(owner)).toBe(true);
    expect(can.manageAdmins(admin)).toBe(false);
    expect(can.manageStaff(admin)).toBe(true);
    expect(can.manageStaff(teacher)).toBe(false);

    expect(can.viewLearners(teacher)).toBe(false); // teachers see only their own classrooms
    expect(can.viewLearners(support)).toBe(true);
    expect(can.viewLearners(author)).toBe(false);

    expect(can.viewAuditLog(admin)).toBe(true);
    expect(can.viewAuditLog(support)).toBe(false);
    expect(can.viewSystemOps(support)).toBe(true);
    expect(can.viewSystemOps(teacher)).toBe(false);
  });
});
