import { describe, expect, it } from "vitest";
import { calculateGpa, evaluateSubject, GPA_PRESETS } from "./gpa.js";

describe("CDC 2078 GPA calculator engine", () => {
  it("maps exact boundary percentages to official letter grades and grade points", () => {
    const cases: [number, string, number | null][] = [
      [90, "A+", 4.0],
      [89.9, "A", 3.6],
      [80, "A", 3.6],
      [70, "B+", 3.2],
      [60, "B", 2.8],
      [50, "C+", 2.4],
      [40, "C", 2.0],
      [35, "D", 1.6],
      [34.9, "NG", null],
    ];
    for (const [score, grade, gp] of cases) {
      const res = evaluateSubject({
        id: "t",
        name: "Test",
        creditHour: 5,
        theory: score,
        theoryFull: 100,
        practical: 0,
        practicalFull: 0,
      });
      expect(res.grade).toBe(grade);
      expect(res.gradePoint).toBe(gp);
    }
  });

  it("assigns NG if Theory is below 35% even when combined total exceeds 45%", () => {
    // 25/75 Theory = 33.33% (< 35%) + 25/25 Practical = 100% -> 50/100 overall, still NG!
    const res = evaluateSubject({
      id: "phy",
      name: "Physics",
      creditHour: 5,
      theory: 25,
      theoryFull: 75,
      practical: 25,
      practicalFull: 25,
    });
    expect(res.grade).toBe("NG");
    expect(res.gradePoint).toBeNull();
    expect(res.ngReason).toBe("theory");
    expect(res.total).toBe(50);
  });

  it("assigns NG if Practical is below 40% even when Theory is 90%+", () => {
    const res = evaluateSubject({
      id: "sci",
      name: "Science",
      creditHour: 5,
      theory: 70,
      theoryFull: 75,
      practical: 9,
      practicalFull: 25,
    });
    expect(res.grade).toBe("NG");
    expect(res.ngReason).toBe("practical");
  });

  it("computes credit-hour weighted GPA accurately and flags supplementary eligibility cleanly", () => {
    const passing = calculateGpa([
      { id: "1", name: "Math", creditHour: 5, theory: 70, theoryFull: 75, practical: 25, practicalFull: 25 }, // 95 -> 4.0
      { id: "2", name: "Soc", creditHour: 4, theory: 60, theoryFull: 75, practical: 22, practicalFull: 25 }, // 82 -> 3.6
    ]);
    // (5 * 4.0 + 4 * 3.6) / 9 = 34.4 / 9 = 3.8222 -> 3.82
    expect(passing.ngCount).toBe(0);
    expect(passing.gpa).toBe(3.82);
    expect(passing.supplementaryEligible).toBe(false);

    const oneNg = calculateGpa([
      { id: "1", name: "Math", creditHour: 5, theory: 24, theoryFull: 75, practical: 24, practicalFull: 25 },
      { id: "2", name: "Eng", creditHour: 5, theory: 60, theoryFull: 75, practical: 24, practicalFull: 25 },
    ]);
    expect(oneNg.gpa).toBeNull();
    expect(oneNg.overallGrade).toBe("NG");
    expect(oneNg.ngCount).toBe(1);
    expect(oneNg.supplementaryEligible).toBe(true);
  });

  it("provides valid default presets for SEE and NEB streams with zero NG by default", () => {
    for (const preset of Object.values(GPA_PRESETS)) {
      const summary = calculateGpa(preset.subjects);
      expect(summary.ngCount).toBe(0);
      expect(summary.gpa).toBeGreaterThan(3.0);
    }
  });
});
