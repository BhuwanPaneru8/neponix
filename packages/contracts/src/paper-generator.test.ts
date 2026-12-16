import { describe, expect, it } from "vitest";
import {
  GeneratePaperRequest,
  PaperPoolRequest,
  SwapPaperQuestionRequest,
  tierOfQuestionType,
} from "./paper-generator.js";

describe("paper-generator contracts", () => {
  it("maps every QuestionType to the expected PaperTier", () => {
    expect(tierOfQuestionType("mcq")).toBe("mcq");
    expect(tierOfQuestionType("written_vsaq")).toBe("very_short");
    expect(tierOfQuestionType("numeric")).toBe("very_short");
    expect(tierOfQuestionType("short_exact")).toBe("very_short");
    expect(tierOfQuestionType("written_saq")).toBe("short");
    expect(tierOfQuestionType("written_laq")).toBe("long");
  });

  it("validates pool, generate, and swap requests with defaults", () => {
    const id = "00000000-0000-4000-8000-000000000001";
    expect(PaperPoolRequest.parse({ nodes: [id] })).toEqual({ nodes: [id] });

    const gen = GeneratePaperRequest.parse({
      nodes: [id],
      sections: [{ id: "a", title: "Group A", tier: "very_short", count: 5, marksPerQuestion: 1.5 }],
    });
    expect(gen.difficulty).toEqual([]);
    expect(gen.excludeItemIds).toEqual([]);

    const swap = SwapPaperQuestionRequest.parse({
      nodes: [id],
      tier: "short",
    });
    expect(swap.difficulty).toEqual([]);
    expect(swap.excludeItemIds).toEqual([]);
  });

  it("rejects non-half-mark steps", () => {
    const id = "00000000-0000-4000-8000-000000000001";
    expect(() =>
      GeneratePaperRequest.parse({
        nodes: [id],
        sections: [{ id: "a", title: "Group A", tier: "short", count: 2, marksPerQuestion: 1.3 }],
      }),
    ).toThrow();
  });
});
