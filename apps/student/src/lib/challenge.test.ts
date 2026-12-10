import { describe, expect, it } from "vitest";
import { buildChallengeUrl, evaluateChallenge, parseChallenge } from "./challenge.js";

describe("Quiz challenge helpers", () => {
  it("parses valid beat score targets and rejects invalid formats", () => {
    expect(parseChallenge(new URLSearchParams("beat=16/20&title=Sets"))).toEqual({
      score: 16,
      max: 20,
      title: "Sets",
    });
    expect(parseChallenge(new URLSearchParams("beat=7.5/10"))).toEqual({ score: 7.5, max: 10 });
    expect(parseChallenge(new URLSearchParams("beat=21/20"))).toBeNull();
    expect(parseChallenge(new URLSearchParams("beat=5/0"))).toBeNull();
    expect(parseChallenge(new URLSearchParams("beat=abc"))).toBeNull();
    expect(parseChallenge(new URLSearchParams(""))).toBeNull();
  });

  it("builds challenge links for custom tests and syllabus nodes, skipping personal queues", () => {
    expect(buildChallengeUrl("https://neponix.com", { nodeId: "mistakes", score: 4, max: 5 })).toBeNull();
    expect(buildChallengeUrl("https://neponix.com", { nodeId: "revision" })).toBeNull();
    expect(buildChallengeUrl("https://neponix.com", { nodeId: "today" })).toBeNull();

    expect(
      buildChallengeUrl("https://neponix.com/", {
        nodeId: "node-1",
        score: 8,
        max: 10,
      }),
    ).toBe("https://neponix.com/practice/node-1?beat=8%2F10");

    const customUrl = buildChallengeUrl("https://neponix.com", {
      nodeId: "custom",
      searchParams: new URLSearchParams("nodes=c1,c2&count=20&minutes=30&focus=smart&difficulty=medium"),
      score: 17,
      max: 20,
      title: "Class 10 Maths",
    });
    expect(customUrl).not.toBeNull();
    const parsed = new URL(customUrl as string);
    expect(parsed.pathname).toBe("/practice/custom");
    expect(parsed.searchParams.get("nodes")).toBe("c1,c2");
    expect(parsed.searchParams.get("focus")).toBe("all");
    expect(parsed.searchParams.get("difficulty")).toBe("medium");
    expect(parsed.searchParams.get("beat")).toBe("17/20");
    expect(parsed.searchParams.get("title")).toBe("Class 10 Maths");
  });

  it("evaluates beat, tied, and behind outcomes accurately", () => {
    expect(evaluateChallenge({ score: 15, max: 20 }, 18, 20)).toBe("beat");
    expect(evaluateChallenge({ score: 15, max: 20 }, 3, 4)).toBe("tied");
    expect(evaluateChallenge({ score: 15, max: 20 }, 12, 20)).toBe("behind");
  });
});
