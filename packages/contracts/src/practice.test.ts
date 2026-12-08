import { describe, expect, it } from "vitest";
import type { QuestionAnswer } from "./content.js";
import { answerFits, markAnswer, normaliseShort, readNumber } from "./practice.js";

describe("readNumber", () => {
  it("reads Nepali digits, separators, signs, currency prefixes, fractions, sci notation and trailing units", () => {
    expect(readNumber("२००")).toBe(200);
    expect(readNumber("1,000")).toBe(1000);
    expect(readNumber("-3.5")).toBe(-3.5);
    expect(readNumber("−3.5")).toBe(-3.5);
    expect(readNumber(".5")).toBe(0.5);
    expect(readNumber("200 Rs")).toBe(200);
    expect(readNumber("Rs 200")).toBe(200);
    expect(readNumber("Rs. 500")).toBe(500);
    expect(readNumber("रु ५००")).toBe(500);
    expect(readNumber("२५ जना")).toBe(25);
    expect(readNumber("1/2")).toBe(0.5);
    expect(readNumber("१/२")).toBe(0.5);
    expect(readNumber("6.67e-11")).toBe(6.67e-11);
    expect(readNumber("1e5")).toBe(100000);
  });
  it("refuses text that is not a number", () => {
    expect(readNumber("")).toBeNull();
    expect(readNumber("abc")).toBeNull();
    expect(readNumber("1/0")).toBeNull();
    expect(readNumber("4.5.6")).toBeNull();
    expect(readNumber("2+2")).toBeNull();
    expect(readNumber("2 3")).toBeNull();
  });
});

describe("markAnswer", () => {
  const mcq: QuestionAnswer = { type: "mcq", correct: "b" };
  const numeric: QuestionAnswer = { type: "numeric", value: 7.5, tolerance: 0.1 };
  const short: QuestionAnswer = {
    type: "short_exact",
    accepted: ["Kathmandu", "काठमाडौं"],
    caseSensitive: false,
  };

  it("marks MCQs all-or-nothing, worth the item's marks", () => {
    expect(markAnswer(mcq, { type: "mcq", choice: "b" }, 2)).toEqual({
      correct: true,
      score: 2,
      maxScore: 2,
    });
    expect(markAnswer(mcq, { type: "mcq", choice: "a" }, undefined)).toEqual({
      correct: false,
      score: 0,
      maxScore: 1,
    });
  });

  it("marks numbers within the tolerance, including floating-point edges", () => {
    expect(markAnswer(numeric, { type: "numeric", value: "7.6" }, 1).correct).toBe(true);
    expect(markAnswer(numeric, { type: "numeric", value: "७.४" }, 1).correct).toBe(true);
    expect(markAnswer(numeric, { type: "numeric", value: "7.7" }, 1).correct).toBe(false);
    const exact: QuestionAnswer = { type: "numeric", value: 0.3, tolerance: 0 };
    expect(markAnswer(exact, { type: "numeric", value: String(0.1 + 0.2) }, 1).correct).toBe(true);
    const tiny: QuestionAnswer = { type: "numeric", value: 6.67e-11, tolerance: 0 };
    expect(markAnswer(tiny, { type: "numeric", value: "0" }, 1).correct).toBe(false);
    expect(markAnswer(tiny, { type: "numeric", value: "6.67e-11" }, 1).correct).toBe(true);
  });

  it("accepts any listed short answer, ignoring case, spacing and a final full stop", () => {
    expect(markAnswer(short, { type: "short_exact", text: "  kathmandu . " }, 1).correct).toBe(true);
    expect(markAnswer(short, { type: "short_exact", text: "काठमाडौं।" }, 1).correct).toBe(true);
    expect(markAnswer(short, { type: "short_exact", text: "" }, 1).correct).toBe(false);
    expect(normaliseShort("Hello   World", true)).toBe("Hello World");
  });

  it("leaves written items to self-marking, worth the scheme total", () => {
    const written: QuestionAnswer = {
      type: "written_saq",
      modelAnswer: {},
      scheme: [
        { step: {}, marks: 1 },
        { step: {}, marks: 2 },
      ],
    };
    expect(markAnswer(written, { type: "written", reveal: true }, 3)).toEqual({
      correct: null,
      score: 0,
      maxScore: 3,
    });
  });

  it("checks that an answer fits the question type", () => {
    expect(answerFits("written_laq", { type: "written", reveal: true })).toBe(true);
    expect(answerFits("mcq", { type: "numeric", value: "1" })).toBe(false);
  });
});
