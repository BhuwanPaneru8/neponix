import { describe, expect, it } from "vitest";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "../src/scripts/curriculum/wave34-entrance-hard-bank.js";
import {
  WAVE35_NEB11_STEM_QUESTIONS,
  WAVE35_NEB12_STEM_QUESTIONS,
} from "../src/scripts/curriculum/wave35-neb-stem-hard-bank.js";
import {
  WAVE36_ENTRANCE_MOCKS,
  WAVE36_NEB11_MOCKS,
  WAVE36_NEB12_MOCKS,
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
import { WAVE39_IOE_CEE_SET2_QUESTIONS } from "../src/scripts/curriculum/wave39-entrance-set2-bank.js";
import { WAVE39_ENTRANCE_SET2_MOCKS } from "../src/scripts/curriculum/wave39-entrance-set2-mocks.js";
import {
  WAVE40_ENTRANCE_MOCKS,
  WAVE40_NEB11_MOCKS,
  WAVE40_NEB12_MOCKS,
  WAVE40_SEE_MOCKS,
} from "../src/scripts/curriculum/wave40-board-set2-mocks.js";
import {
  WAVE40_NEB11_BOARD_SET2_QUESTIONS,
  WAVE40_NEB12_BOARD_SET2_QUESTIONS,
  WAVE40_SEE_BOARD_SET2_QUESTIONS,
} from "../src/scripts/curriculum/wave40-see-neb-deep-100-bank.js";

describe("Wave 40 Board Set 2 & Entrance Grand Marathon mocks (D-150)", () => {
  const knownItemTitles = new Set<string>([
    ...WAVE40_SEE_BOARD_SET2_QUESTIONS.map((q) => q.title),
    ...WAVE40_NEB11_BOARD_SET2_QUESTIONS.map((q) => q.title),
    ...WAVE40_NEB12_BOARD_SET2_QUESTIONS.map((q) => q.title),
    ...WAVE35_NEB11_STEM_QUESTIONS.map((q) => q.title),
    ...WAVE35_NEB12_STEM_QUESTIONS.map((q) => q.title),
    ...WAVE39_IOE_CEE_SET2_QUESTIONS.map((q) => q.title),
    ...WAVE34_ENTRANCE_HARD_QUESTIONS.map((q) => q.title),
  ]);

  const priorSpecs = [
    ...WAVE36_ENTRANCE_MOCKS,
    ...WAVE36_NEB11_MOCKS,
    ...WAVE36_NEB12_MOCKS,
    ...WAVE37_SEE_MOCKS,
    ...WAVE37_NEB11_MOCKS,
    ...WAVE37_NEB12_MOCKS,
    ...WAVE38_SEE_MOCKS,
    ...WAVE38_NEB11_MOCKS,
    ...WAVE38_NEB12_MOCKS,
    ...WAVE38_ENTRANCE_MOCKS,
    ...WAVE39_ENTRANCE_SET2_MOCKS,
  ];
  const priorExamNames = new Set(priorSpecs.map((m) => m.examName));
  const priorTitles = new Set(priorSpecs.map((m) => m.titleEn));

  const wave40All = [
    ...WAVE40_SEE_MOCKS,
    ...WAVE40_NEB11_MOCKS,
    ...WAVE40_NEB12_MOCKS,
    ...WAVE40_ENTRANCE_MOCKS,
  ];

  it("defines 6 valid Wave 40 mocks without examName/titleEn collision or duplicate items", () => {
    expect(wave40All).toHaveLength(6);
    const seenExams = new Set<string>();
    const seenTitles = new Set<string>();

    for (const spec of wave40All) {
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

  it("matches exact expected counts across all 6 Wave 40 mocks (40, 32, 24, 28, 24, 96)", () => {
    const countMap = new Map(
      wave40All.map((spec) => [spec.examName, spec.sections.reduce((acc, s) => acc + s.items.length, 0)]),
    );
    expect(countMap.get("SEE STEM & Electives Set 2 2026")).toBe(40);
    expect(countMap.get("NEB Class 11 Hum & Mgmt Set 2 2026")).toBe(32);
    expect(countMap.get("NEB Class 11 STEM Hard Set 2 2026")).toBe(24);
    expect(countMap.get("NEB Class 12 Hum & Mgmt Set 2 2026")).toBe(28);
    expect(countMap.get("NEB Class 12 STEM Hard Set 2 2026")).toBe(24);
    expect(countMap.get("Entrance Grand Marathon 2026")).toBe(96);
  });
});
