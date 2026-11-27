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

import { submitProblems } from "./content.js";

const p = (inlines: string) => [
  { type: "paragraph" as const, inlines: [{ t: "text" as const, v: inlines }] },
];

describe("submitProblems", () => {
  it("accepts a complete lesson and rejects an empty one", () => {
    expect(submitProblems("lesson", null, { ne: p("नमस्ते") }, null, {})).toEqual([]);
    expect(submitProblems("lesson", null, {}, null, {})).toContain("Add content in Nepali or English");
  });

  it("checks MCQ options against the answer key", () => {
    const body = {
      en: p("2 + 2 = ?"),
      options: [
        { id: "a", en: [{ t: "text" as const, v: "4" }] },
        { id: "b", en: [{ t: "text" as const, v: "5" }] },
      ],
    };
    expect(submitProblems("question", "mcq", body, { type: "mcq", correct: "a" }, { marks: 1 })).toEqual([]);
    expect(submitProblems("question", "mcq", body, { type: "mcq", correct: "z" }, { marks: 1 })).toContain(
      "Mark one of the options as correct",
    );
  });

  it("requires the marking scheme to add up to the question's marks", () => {
    const answer = {
      type: "written_saq" as const,
      modelAnswer: { en: p("…") },
      scheme: [
        { step: { en: p("Formula") }, marks: 1 },
        { step: { en: p("Result") }, marks: 1 },
      ],
    };
    expect(submitProblems("question", "written_saq", { en: p("Find x") }, answer, { marks: 2 })).toEqual([]);
    expect(submitProblems("question", "written_saq", { en: p("Find x") }, answer, { marks: 3 })[0]).toMatch(
      /adds up to 2/,
    );
  });
});

describe("short answers", () => {
  it("can be saved empty but not submitted empty", () => {
    const empty = { type: "short_exact" as const, accepted: [], caseSensitive: false };
    expect(
      submitProblems("question", "short_exact", { en: p("Capital of Nepal?") }, empty, { marks: 1 }),
    ).toEqual(["Add at least one accepted answer"]);
  });
});
