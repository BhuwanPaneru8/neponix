import { describe, expect, it } from "vitest";
import type { AuthUser } from "../src/lib/auth.js";
import { decide } from "../src/modules/content/workflow.js";

const author: AuthUser = { id: "author", roles: ["author"] };
const reviewer: AuthUser = { id: "reviewer", roles: ["reviewer"] };
const admin: AuthUser = { id: "admin", roles: ["academic_admin"] };
const authorReviewer: AuthUser = { id: "author", roles: ["author", "reviewer"] };
const v = (state: Parameters<typeof decide>[1]["state"], authorId = "author") => ({ state, authorId });

describe("content workflow", () => {
  it("walks the happy path draft → in_review → approved → published → archived", () => {
    expect(decide("submit", v("draft"), author)).toEqual({ ok: true, next: "in_review" });
    expect(decide("approve", v("in_review"), reviewer)).toEqual({ ok: true, next: "approved" });
    expect(decide("publish", v("approved"), admin)).toEqual({ ok: true, next: "published" });
    expect(decide("archive", v("published"), admin)).toEqual({ ok: true, next: "archived" });
  });

  it("sends a version back for changes and lets the author resubmit", () => {
    expect(decide("request_changes", v("in_review"), reviewer)).toEqual({
      ok: true,
      next: "changes_requested",
    });
    expect(decide("edit", v("changes_requested"), author).ok).toBe(true);
    expect(decide("submit", v("changes_requested"), author)).toEqual({ ok: true, next: "in_review" });
  });

  it("never lets anyone review their own work, whatever their roles", () => {
    expect(decide("approve", v("in_review"), authorReviewer)).toMatchObject({
      ok: false,
      code: "self_review",
    });
    const ownerAuthor: AuthUser = { id: "author", roles: ["owner"] };
    expect(decide("approve", v("in_review"), ownerAuthor)).toMatchObject({ ok: false, code: "self_review" });
    expect(
      decide("approve", { state: "in_review", authorId: "author", lastEditedBy: "admin" }, admin),
    ).toMatchObject({ ok: false, code: "self_review" });
  });

  it("keeps submitted versions immutable", () => {
    for (const state of ["in_review", "approved", "published", "archived"] as const) {
      expect(decide("edit", v(state), author)).toMatchObject({ ok: false, code: "invalid_transition" });
    }
  });

  it("enforces roles", () => {
    expect(decide("submit", v("draft"), reviewer)).toMatchObject({ ok: false, code: "forbidden" });
    expect(decide("approve", v("in_review"), { id: "x", roles: ["author"] })).toMatchObject({
      code: "forbidden",
    });
    expect(decide("publish", v("approved"), reviewer)).toMatchObject({ ok: false, code: "forbidden" });
    expect(decide("submit", v("draft"), admin).ok).toBe(true);
  });

  it("rejects out-of-order transitions", () => {
    expect(decide("publish", v("in_review"), admin)).toMatchObject({ code: "invalid_transition" });
    expect(decide("approve", v("draft"), reviewer)).toMatchObject({ code: "invalid_transition" });
  });
});
