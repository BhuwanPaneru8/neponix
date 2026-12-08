import { describe, expect, it } from "vitest";
import { Blocks, hasContent } from "./blocks.js";
import { isSelfMarked, QuestionType, submitProblems } from "./content.js";

describe("QuestionType", () => {
  it("treats only written formats as self-marked", () => {
    expect(isSelfMarked("written_laq")).toBe(true);
    expect(isSelfMarked("mcq")).toBe(false);
  });

  it("rejects unknown formats", () => {
    expect(QuestionType.safeParse("essay").success).toBe(false);
  });
});

const p = (inlines: string) => [
  { type: "paragraph" as const, inlines: [{ t: "text" as const, v: inlines }] },
];

describe("submitProblems and hasContent", () => {
  it("treats whitespace-only or empty-inline blocks as empty", () => {
    expect(hasContent({ en: [{ type: "paragraph", inlines: [] }] })).toBe(false);
    expect(hasContent({ en: [{ type: "paragraph", inlines: [{ t: "text", v: "   " }] }] })).toBe(false);
    expect(hasContent({ en: [{ type: "callout", variant: "note", blocks: [] }] })).toBe(false);
    expect(hasContent({ en: [{ type: "table", headers: [[]], rows: [[[]]] }] })).toBe(false);
    expect(
      hasContent({
        en: [{ type: "table", headers: [[{ t: "text", v: "Class" }]], rows: [[[{ t: "text", v: "0-10" }]]] }],
      }),
    ).toBe(true);
  });

  it("accepts a complete lesson and rejects an empty one", () => {
    expect(submitProblems("lesson", null, { ne: p("नमस्ते") }, null, {})).toEqual([]);
    expect(submitProblems("lesson", null, {}, null, {})).toContain("Add content in Nepali or English");
    expect(submitProblems("lesson", null, { en: [{ type: "paragraph", inlines: [] }] }, null, {})).toContain(
      "Add content in Nepali or English",
    );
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

  it("refuses uppercase option ids, which the published shape cannot serve (D-133)", () => {
    const body = {
      en: p("2 + 2 = ?"),
      options: [
        { id: "A", en: [{ t: "text" as const, v: "4" }] },
        { id: "B", en: [{ t: "text" as const, v: "5" }] },
      ],
    };
    expect(submitProblems("question", "mcq", body, { type: "mcq", correct: "A" }, { marks: 1 })).toContain(
      "Option ids must be lowercase letters or digits (a, b, c, d)",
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
    const emptyStep = { ...answer, scheme: [{ step: {}, marks: 2 }] };
    expect(submitProblems("question", "written_saq", { en: p("Find x") }, emptyStep, { marks: 2 })).toContain(
      "Describe every marking scheme step",
    );

    const halfMark = {
      type: "written_saq" as const,
      modelAnswer: { en: p("…") },
      scheme: [
        { step: { en: p("Formula") }, marks: 0.5 },
        { step: { en: p("Substitution") }, marks: 0.5 },
        { step: { en: p("Result") }, marks: 1 },
      ],
    };
    expect(submitProblems("question", "written_saq", { en: p("Find x") }, halfMark, { marks: 2 })).toEqual(
      [],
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

describe("visual and interactive blocks (D-136)", () => {
  it("validates formulaCard, diagram, quickCheck, and explorer schemas and counts them as content", () => {
    const blocks = [
      {
        type: "formulaCard" as const,
        title: "Newton's Law of Gravitation",
        latex: "F = \\frac{G m_1 m_2}{d^2}",
        variables: [{ symbol: "G", meaning: "Universal gravitational constant" }],
        whenToUse: "Calculating attraction between two masses",
      },
      {
        type: "diagram" as const,
        title: "Venn Diagram",
        spec: {
          kind: "venn2" as const,
          aLabel: "Maths (A)",
          bLabel: "Science (B)",
          onlyA: "25",
          both: "15",
          onlyB: "20",
          outside: "5",
        },
      },
      {
        type: "quickCheck" as const,
        prompt: [{ t: "text" as const, v: "If distance doubles, force becomes:" }],
        options: [
          { id: "a", text: [{ t: "text" as const, v: "One-fourth" }] },
          { id: "b", text: [{ t: "text" as const, v: "Double" }] },
        ],
        correct: "a",
        explanation: [{ t: "text" as const, v: "Force is inversely proportional to d squared." }],
      },
      {
        type: "explorer" as const,
        kind: "ohmsLaw" as const,
        title: "Ohm's Law Lab",
        description: "Adjust voltage and resistance to observe current.",
      },
    ];
    expect(Blocks.safeParse(blocks).success).toBe(true);
    for (const block of blocks) {
      expect(hasContent({ en: [block] })).toBe(true);
    }
  });
});
