import { describe, expect, it } from "vitest";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "../src/scripts/curriculum/wave34-entrance-hard-bank.js";
import {
  WAVE36_ENTRANCE_MOCKS,
  WAVE36_NEB11_MOCKS,
  WAVE36_NEB12_MOCKS,
  type Wave36MockSpec,
} from "../src/scripts/curriculum/wave36-full-mocks.js";
import {
  WAVE37_NEB11_MOCKS,
  WAVE37_NEB12_MOCKS,
  WAVE37_SEE_MOCKS,
} from "../src/scripts/curriculum/wave37-see-neb-full-mocks.js";
import {
  WAVE38_ENTRANCE_MOCKS,
  WAVE38_NEB11_MOCKS,
  WAVE38_NEB12_MOCKS,
  WAVE38_SEE_MOCKS,
} from "../src/scripts/curriculum/wave38-humanities-entrance-mocks.js";
import {
  WAVE38_NEB11_HUM_MGMT_QUESTIONS,
  WAVE38_NEB12_HUM_MGMT_QUESTIONS,
  WAVE38_SEE_HUMANITIES_QUESTIONS,
} from "../src/scripts/curriculum/wave38-see-neb-humanities-mgmt-bank.js";

describe("Wave 38 SEE/NEB Humanities & Entrance Challenge mocks (D-148)", () => {
  const knownItemTitles = new Set<string>([
    ...WAVE34_ENTRANCE_HARD_QUESTIONS.map((q) => q.title),
    ...WAVE38_SEE_HUMANITIES_QUESTIONS.map((q) => q.title),
    ...WAVE38_NEB11_HUM_MGMT_QUESTIONS.map((q) => q.title),
    ...WAVE38_NEB12_HUM_MGMT_QUESTIONS.map((q) => q.title),
  ]);

  const priorSpecs = [
    ...WAVE36_ENTRANCE_MOCKS,
    ...WAVE36_NEB11_MOCKS,
    ...WAVE36_NEB12_MOCKS,
    ...WAVE37_SEE_MOCKS,
    ...WAVE37_NEB11_MOCKS,
    ...WAVE37_NEB12_MOCKS,
  ];
  const priorExamNames = new Set(priorSpecs.map((m) => m.examName));
  const priorTitles = new Set(priorSpecs.map((m) => m.titleEn));

  const allWave38: Wave36MockSpec[] = [
    ...WAVE38_SEE_MOCKS,
    ...WAVE38_NEB11_MOCKS,
    ...WAVE38_NEB12_MOCKS,
    ...WAVE38_ENTRANCE_MOCKS,
  ];

  it("defines 4 distinct timed exams with zero collisions against prior waves and valid sections", () => {
    expect(allWave38).toHaveLength(4);
    const seenExams = new Set<string>();
    const seenTitles = new Set<string>();

    for (const spec of allWave38) {
      expect(priorExamNames.has(spec.examName), `Collides with prior examName: ${spec.examName}`).toBe(false);
      expect(priorTitles.has(spec.titleEn), `Collides with prior titleEn: ${spec.titleEn}`).toBe(false);

      expect(seenExams.has(spec.examName), `Duplicate examName: ${spec.examName}`).toBe(false);
      seenExams.add(spec.examName);

      expect(seenTitles.has(spec.titleEn), `Duplicate titleEn: ${spec.titleEn}`).toBe(false);
      seenTitles.add(spec.titleEn);

      expect(spec.durationMin).toBeGreaterThanOrEqual(10);
      expect(spec.durationMin).toBeLessThanOrEqual(300);

      const paperItemTitles = new Set<string>();
      for (const sec of spec.sections) {
        expect(sec.section.length, `${spec.titleEn}:${sec.section}`).toBeGreaterThan(0);
        expect(sec.section.length, `${spec.titleEn}:${sec.section}`).toBeLessThanOrEqual(32);
        expect(sec.items.length, `${spec.titleEn}:${sec.section}`).toBeGreaterThan(0);
        for (const item of sec.items) {
          expect(knownItemTitles.has(item.title), `Unknown item "${item.title}"`).toBe(true);
          expect(paperItemTitles.has(item.title), `Duplicate item "${item.title}"`).toBe(false);
          paperItemTitles.add(item.title);
          expect(item.marks).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("matches exact expected counts across Wave 38 mocks (32, 24, 24, 48)", () => {
    const countMap = new Map(
      allWave38.map((spec) => [spec.examName, spec.sections.reduce((acc, s) => acc + s.items.length, 0)]),
    );
    expect(countMap.get("SEE Languages Social Econ Model 2026")).toBe(32);
    expect(countMap.get("NEB Class 11 Hum & Mgmt Model 2026")).toBe(24);
    expect(countMap.get("NEB Class 12 Hum & Mgmt Board 2026")).toBe(24);
    expect(countMap.get("Entrance Hard Challenge Set 2 2026")).toBe(48);
  });
});
