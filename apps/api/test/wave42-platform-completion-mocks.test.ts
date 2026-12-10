import { describe, expect, it } from "vitest";
import { SEE_HPE_POP_TOPICS } from "../src/scripts/curriculum/see-hpe-pop-topics.js";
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
import { WAVE39_ENTRANCE_SET2_MOCKS } from "../src/scripts/curriculum/wave39-entrance-set2-mocks.js";
import {
  WAVE40_ENTRANCE_MOCKS,
  WAVE40_NEB11_MOCKS,
  WAVE40_NEB12_MOCKS,
  WAVE40_SEE_MOCKS,
} from "../src/scripts/curriculum/wave40-board-set2-mocks.js";
import {
  WAVE41_ENTRANCE_MOCKS,
  WAVE41_NEB11_MOCKS,
  WAVE41_NEB12_MOCKS,
  WAVE41_SEE_MOCKS,
} from "../src/scripts/curriculum/wave41-milestone-100-mocks.js";
import {
  WAVE42_BACHELOR_QUESTIONS,
  WAVE42_ENGLISH_QUESTIONS,
  WAVE42_FOUNDATIONS_QUESTIONS,
  WAVE42_PRIMARY_QUESTIONS,
  WAVE42_PROGRAMMING_QUESTIONS,
  WAVE42_SEE_HPE_POP_QUESTIONS,
} from "../src/scripts/curriculum/wave42-platform-completion-bank.js";
import {
  WAVE42_BACHELOR_MOCKS,
  WAVE42_ENGLISH_MOCKS,
  WAVE42_FOUNDATIONS_MOCKS,
  WAVE42_PRIMARY_MOCKS,
  WAVE42_PROGRAMMING_MOCKS,
  WAVE42_SEE_HPE_POP_MOCKS,
} from "../src/scripts/curriculum/wave42-platform-completion-mocks.js";

describe("Wave 42 Platform Completion Timed Mock Exams (D-152)", () => {
  const knownItemTitles = new Set<string>([
    ...SEE_HPE_POP_TOPICS.map((t) => `${t.prefix} — Practice`),
    ...WAVE42_SEE_HPE_POP_QUESTIONS.map((q) => q.title),
    ...WAVE42_PRIMARY_QUESTIONS.map((q) => q.title),
    ...WAVE42_FOUNDATIONS_QUESTIONS.map((q) => q.title),
    ...WAVE42_ENGLISH_QUESTIONS.map((q) => q.title),
    ...WAVE42_PROGRAMMING_QUESTIONS.map((q) => q.title),
    ...WAVE42_BACHELOR_QUESTIONS.map((q) => q.title),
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
    ...WAVE40_SEE_MOCKS,
    ...WAVE40_NEB11_MOCKS,
    ...WAVE40_NEB12_MOCKS,
    ...WAVE40_ENTRANCE_MOCKS,
    ...WAVE41_SEE_MOCKS,
    ...WAVE41_NEB11_MOCKS,
    ...WAVE41_NEB12_MOCKS,
    ...WAVE41_ENTRANCE_MOCKS,
  ];
  const priorExamNames = new Set(priorSpecs.map((m) => m.examName));
  const priorTitles = new Set(priorSpecs.map((m) => m.titleEn));

  const wave42All = [
    ...WAVE42_SEE_HPE_POP_MOCKS,
    ...WAVE42_PRIMARY_MOCKS,
    ...WAVE42_FOUNDATIONS_MOCKS,
    ...WAVE42_ENGLISH_MOCKS,
    ...WAVE42_PROGRAMMING_MOCKS,
    ...WAVE42_BACHELOR_MOCKS,
  ];

  it("defines 8 valid Wave 42 mocks without collision or duplicate items", () => {
    expect(wave42All).toHaveLength(8);
    const seenExams = new Set<string>();
    const seenTitles = new Set<string>();

    for (const spec of wave42All) {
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

  it("matches exact expected counts across all 8 Wave 42 mocks (14, 14, 28, 16, 16, 16, 16, 16)", () => {
    const countMap = new Map(
      wave42All.map((spec) => [spec.examName, spec.sections.reduce((acc, s) => acc + s.items.length, 0)]),
    );
    expect(countMap.get("SEE Health & Physical Ed Model 2026")).toBe(14);
    expect(countMap.get("SEE Population Education Model 2026")).toBe(14);
    expect(countMap.get("SEE HPE & Population Combined 2026")).toBe(28);
    expect(countMap.get("Primary Basic All-Subjects Set 2 2026")).toBe(16);
    expect(countMap.get("Foundations & BLE Mastery Set 2 2026")).toBe(16);
    expect(countMap.get("English Communication Pro Set 2 2026")).toBe(16);
    expect(countMap.get("Programming & Digital Pro Set 2 2026")).toBe(16);
    expect(countMap.get("Bachelor & Career Pro Set 2 2026")).toBe(16);
  });
});
