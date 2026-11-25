import { describe, expect, it } from "vitest";
import { isSelfMarked, QuestionType } from "./content.js";

describe("QuestionType", () => {
  it("treats only written formats as self-marked", () => {
    expect(isSelfMarked("written_laq")).toBe(true);
    expect(isSelfMarked("mcq")).toBe(false);
  });

  it("rejects unknown formats", () => {
    expect(QuestionType.safeParse("essay").success).toBe(false);
  });
});
