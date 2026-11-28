import { describe, expect, it } from "vitest";
import type { SpecRow } from "./academics.js";
import { type SpecItemInput, validateMockAgainstSpec } from "./mocks.js";

const subject = "00000000-0000-4000-8000-000000000010";
const otherSubject = "00000000-0000-4000-8000-000000000099";
const areaSets = "00000000-0000-4000-8000-000000000011";
const topicVenn = "00000000-0000-4000-8000-000000000012";

const spec: SpecRow[] = [
  { subjectNodeId: subject, areaNodeId: areaSets, itemType: "written_saq", itemCount: 1, marksEach: 4 },
  { subjectNodeId: subject, areaNodeId: null, itemType: "mcq", itemCount: 2, marksEach: 1 },
  { subjectNodeId: otherSubject, areaNodeId: null, itemType: "mcq", itemCount: 5, marksEach: 1 },
];

const descendants = new Map<string, Set<string>>([[areaSets, new Set([areaSets, topicVenn])]]);

const item = (
  n: number,
  questionType: SpecItemInput["questionType"],
  marks: number | null,
  nodeIds: string[] = [topicVenn],
  published = true,
): SpecItemInput => ({
  itemId: `00000000-0000-4000-8000-00000000010${n}`,
  questionType,
  marks,
  published,
  nodeIds,
});

describe("validateMockAgainstSpec", () => {
  it("validates a paper matching area-descendant and whole-subject rows", () => {
    const res = validateMockAgainstSpec(
      spec,
      subject,
      [item(1, "mcq", 1), item(2, "mcq", 1, []), item(3, "written_saq", 4, [topicVenn])],
      descendants,
    );
    expect(res.valid).toBe(true);
    expect(res.problems).toEqual([]);
    expect(res.totalMarks).toBe(6);
    expect(res.specTotalMarks).toBe(6);
    expect(res.rows.every((r) => r.ok)).toBe(true);
  });

  it("allocates area-specific items before whole-subject rows", () => {
    const greedySpec: SpecRow[] = [
      { subjectNodeId: subject, areaNodeId: null, itemType: "mcq", itemCount: 1, marksEach: 1 },
      { subjectNodeId: subject, areaNodeId: areaSets, itemType: "mcq", itemCount: 1, marksEach: 1 },
    ];
    const res = validateMockAgainstSpec(
      greedySpec,
      subject,
      [item(1, "mcq", 1, [topicVenn]), item(2, "mcq", 1, [otherSubject])],
      descendants,
    );
    expect(res.valid).toBe(true);
  });

  it("reports shortages, extras, duplicates, unpublished items, and missing spec grid", () => {
    const bad = validateMockAgainstSpec(
      spec,
      subject,
      [item(1, "mcq", 1), item(1, "mcq", 1), item(2, "written_saq", 4, [otherSubject], false)],
      descendants,
    );
    expect(bad.valid).toBe(false);
    expect(bad.problems.some((p) => p.includes("duplicate"))).toBe(true);
    expect(bad.problems.some((p) => p.includes("not published"))).toBe(true);
    expect(bad.problems.some((p) => p.includes("extra"))).toBe(true);

    const noSpec = validateMockAgainstSpec([], subject, [item(1, "mcq", 1)], descendants);
    expect(noSpec.valid).toBe(false);
    expect(noSpec.problems).toContain("Define a specification grid for this subject before publishing");
  });
});
