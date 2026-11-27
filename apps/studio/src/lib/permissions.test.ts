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
const admin = staff("admin", ["academic_admin"]);

describe("Studio button rules (mirror the server workflow)", () => {
  it("lets the author or an admin edit drafts, but nobody edit submitted work", () => {
    expect(can.edit(author, { state: "draft", authorId: "author" })).toBe(true);
    expect(can.edit(admin, { state: "changes_requested", authorId: "author" })).toBe(true);
    expect(can.edit(reviewer, { state: "draft", authorId: "author" })).toBe(false);
    expect(can.edit(author, { state: "in_review", authorId: "author" })).toBe(false);
  });

  it("never offers review of your own work", () => {
    expect(can.review(reviewer, { state: "in_review", authorId: "author" })).toBe(true);
    const authorReviewer = staff("author", ["author", "reviewer"]);
    expect(can.review(authorReviewer, { state: "in_review", authorId: "author" })).toBe(false);
  });

  it("offers publish, archive and corrections only in the right states and roles", () => {
    expect(can.publish(admin, { state: "approved", authorId: "author" })).toBe(true);
    expect(can.publish(reviewer, { state: "approved", authorId: "author" })).toBe(false);
    expect(can.archive(admin, { state: "published", authorId: "author" })).toBe(true);
    expect(can.correct(author, { state: "published", authorId: "x" })).toBe(true);
    expect(can.correct(author, { state: "draft", authorId: "x" })).toBe(false);
  });
});
