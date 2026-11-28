import { describe, expect, it } from "vitest";
import { IMPORT_EXAMPLES, parseQuestionRow, toAsciiDigits, unknownColumns } from "./import.js";

const ok = (values: Record<string, string>) => {
  const result = parseQuestionRow(values);
  if (!result.ok) throw new Error(result.errors.join("; "));
  return result;
};

describe("question import rows", () => {
  it("maps every example row in the template without errors", () => {
    for (const example of IMPORT_EXAMPLES) ok(example);
  });

  it("maps an MCQ with bilingual options, maths and the correct letter", () => {
    const { question, incomplete } = ok(IMPORT_EXAMPLES[0] ?? {});
    expect(question.questionType).toBe("mcq");
    expect(question.body.options?.map((o) => o.id)).toEqual(["a", "b", "c", "d"]);
    expect(question.answer).toMatchObject({ type: "mcq", correct: "b" });
    expect(question.body.en?.[0]).toMatchObject({ type: "paragraph" });
    expect(question.meta).toMatchObject({ marks: 1, difficulty: 2, tags: ["sets", "venn"] });
    expect(question.topicCode).toBe("venn-diagrams");
    expect(incomplete).toEqual([]);
  });

  it("accepts Nepali digits in numbers", () => {
    expect(toAsciiDigits("१२.५")).toBe("12.5");
    const { question } = ok({ type: "numeric", marks: "२", question_ne: "?", correct: "१००" });
    expect(question.meta.marks).toBe(2);
    expect(question.answer).toMatchObject({ type: "numeric", value: 100, tolerance: 0 });
  });

  it("parses a marking scheme and checks it against the marks", () => {
    const { question, incomplete } = ok({
      type: "saq",
      marks: "3",
      question_en: "Q",
      model_answer_en: "A",
      scheme_en: "Formula [1]\nAnswer [1]",
    });
    expect(question.answer).toMatchObject({ type: "written_saq", scheme: [{ marks: 1 }, { marks: 1 }] });
    expect(incomplete).toEqual(["Marking scheme adds up to 2, but the question is worth 3"]);

    const half = ok({
      type: "saq",
      marks: "2",
      question_en: "Q",
      model_answer_en: "A",
      scheme_ne: "पहिलो [०.५]\nदोस्रो [१.५]",
      scheme_en: "Formula [0.5]\nCalculation [1.5]",
    });
    expect(half.incomplete).toEqual([]);
    expect(half.question.answer).toMatchObject({ scheme: [{ marks: 0.5 }, { marks: 1.5 }] });
  });

  it("reports clear errors for rows that cannot import", () => {
    const bad = parseQuestionRow({ type: "essay", marks: "x" });
    expect(bad.ok).toBe(false);
    if (!bad.ok) {
      expect(bad.errors).toContain('type "essay" is not one of mcq, numeric, short, vsaq, saq, laq');
      expect(bad.errors).toContain("marks must be a whole number from 1 to 50");
    }
    const noCorrect = parseQuestionRow({ type: "mcq", option_a_en: "1", option_b_en: "2", correct: "c" });
    expect(noCorrect.ok).toBe(false);
    if (!noCorrect.ok) expect(noCorrect.errors[0]).toMatch(/no option C/);
    const scheme = parseQuestionRow({ type: "laq", scheme_ne: "पहिलो [1]\nदोस्रो", scheme_en: "one [1]" });
    expect(scheme.ok).toBe(false);
    if (!scheme.ok) {
      expect(scheme.errors.some((e) => e.includes("scheme_ne line 2"))).toBe(true);
      expect(scheme.errors.some((e) => e.includes("2 steps but scheme_en has 1"))).toBe(true);
    }
  });

  it("imports incomplete questions as drafts, listing what is missing", () => {
    const { incomplete } = ok({ type: "short", question_en: "Name it" });
    expect(incomplete).toEqual(["Set the marks", "Add at least one accepted answer"]);
  });

  it("flags unknown columns", () => {
    expect(unknownColumns(["type", "question_ne", "questoin_en", ""])).toEqual(["questoin_en"]);
  });
});
