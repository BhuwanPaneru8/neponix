import { describe, expect, it } from "vitest";
import { SEE_OPTMATH_TOPICS } from "../src/scripts/curriculum/see-optmath-topics.js";
import { WAVE24_SEE_QUESTIONS } from "../src/scripts/curriculum/wave24-see-question-bank.js";
import {
  WAVE26_NEB11_QUESTIONS,
  WAVE26_NEB12_QUESTIONS,
} from "../src/scripts/curriculum/wave26-neb-question-bank.js";
import { WAVE27_SEE_ELECTIVES_QUESTIONS } from "../src/scripts/curriculum/wave27-see-electives-question-bank.js";
import {
  WAVE29_NEB11_DEEP_QUESTIONS,
  WAVE29_NEB12_DEEP_QUESTIONS,
} from "../src/scripts/curriculum/wave29-neb-deep-bank.js";
import { WAVE30_SEE_CORE_DEEP_QUESTIONS } from "../src/scripts/curriculum/wave30-see-core-deep-bank.js";
import {
  WAVE32_NEB11_CAPSTONE_QUESTIONS,
  WAVE32_NEB12_CAPSTONE_QUESTIONS,
  WAVE32_SEE_CAPSTONE_QUESTIONS,
} from "../src/scripts/curriculum/wave32-master-capstone-bank.js";
import {
  WAVE33_NEB11_THIN_QUESTIONS,
  WAVE33_NEB12_THIN_QUESTIONS,
  WAVE33_SEE_THIN_QUESTIONS,
} from "../src/scripts/curriculum/wave33-medium-hard-core-bank.js";
import {
  WAVE35_NEB11_STEM_QUESTIONS,
  WAVE35_NEB12_STEM_QUESTIONS,
} from "../src/scripts/curriculum/wave35-neb-stem-hard-bank.js";
import {
  WAVE36_ENTRANCE_MOCKS,
  WAVE36_NEB11_MOCKS,
  WAVE36_NEB12_MOCKS,
  type Wave36MockSpec,
} from "../src/scripts/curriculum/wave36-full-mocks.js";
import {
  WAVE37_NEB11_QUESTIONS,
  WAVE37_NEB12_QUESTIONS,
} from "../src/scripts/curriculum/wave37-neb-management-bio-cs-bank.js";
import {
  WAVE37_NEB11_MOCKS,
  WAVE37_NEB12_MOCKS,
  WAVE37_SEE_MOCKS,
} from "../src/scripts/curriculum/wave37-see-neb-full-mocks.js";

describe("Wave 37 full-length SEE & NEB board mocks (D-147)", () => {
  const knownItemTitles = new Set<string>([
    ...WAVE24_SEE_QUESTIONS.map((q) => q.title),
    ...WAVE26_NEB11_QUESTIONS.map((q) => q.title),
    ...WAVE26_NEB12_QUESTIONS.map((q) => q.title),
    ...WAVE27_SEE_ELECTIVES_QUESTIONS.map((q) => q.title),
    ...WAVE29_NEB11_DEEP_QUESTIONS.map((q) => q.title),
    ...WAVE29_NEB12_DEEP_QUESTIONS.map((q) => q.title),
    ...WAVE30_SEE_CORE_DEEP_QUESTIONS.map((q) => q.title),
    ...WAVE32_SEE_CAPSTONE_QUESTIONS.map((q) => q.title),
    ...WAVE32_NEB11_CAPSTONE_QUESTIONS.map((q) => q.title),
    ...WAVE32_NEB12_CAPSTONE_QUESTIONS.map((q) => q.title),
    ...WAVE33_SEE_THIN_QUESTIONS.map((q) => q.title),
    ...WAVE33_NEB11_THIN_QUESTIONS.map((q) => q.title),
    ...WAVE33_NEB12_THIN_QUESTIONS.map((q) => q.title),
    ...WAVE35_NEB11_STEM_QUESTIONS.map((q) => q.title),
    ...WAVE35_NEB12_STEM_QUESTIONS.map((q) => q.title),
    ...WAVE37_NEB11_QUESTIONS.map((q) => q.title),
    ...WAVE37_NEB12_QUESTIONS.map((q) => q.title),
    ...SEE_OPTMATH_TOPICS.map((t) => `${t.prefix} — Practice`),
  ]);

  const wave36ExamNames = new Set(
    [...WAVE36_ENTRANCE_MOCKS, ...WAVE36_NEB11_MOCKS, ...WAVE36_NEB12_MOCKS].map((m) => m.examName),
  );
  const wave36Titles = new Set(
    [...WAVE36_ENTRANCE_MOCKS, ...WAVE36_NEB11_MOCKS, ...WAVE36_NEB12_MOCKS].map((m) => m.titleEn),
  );

  const allWave37: Wave36MockSpec[] = [...WAVE37_SEE_MOCKS, ...WAVE37_NEB11_MOCKS, ...WAVE37_NEB12_MOCKS];

  it("defines 8 standalone SEE & NEB mocks with no exam/title collisions, valid sections, and resolved unique items", () => {
    expect(allWave37).toHaveLength(8);
    const seenExams = new Set<string>();
    const seenTitles = new Set<string>();

    for (const spec of allWave37) {
      expect(wave36ExamNames.has(spec.examName), `Collides with Wave 36 examName: ${spec.examName}`).toBe(
        false,
      );
      expect(wave36Titles.has(spec.titleEn), `Collides with Wave 36 titleEn: ${spec.titleEn}`).toBe(false);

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
          expect(paperItemTitles.has(item.title), `Duplicate item "${item.title}" in ${spec.titleEn}`).toBe(
            false,
          );
          paperItemTitles.add(item.title);
          expect(item.marks).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("matches exact expected counts across SEE (50, 50, 24, 22) and NEB 11/12 (45, 32, 45, 32) mocks", () => {
    const countMap = new Map(
      allWave37.map((spec) => [spec.examName, spec.sections.reduce((acc, s) => acc + s.items.length, 0)]),
    );
    expect(countMap.get("SEE Compulsory Maths Full Model 2026")).toBe(50);
    expect(countMap.get("SEE Science & Tech Full Model 2026")).toBe(50);
    expect(countMap.get("SEE Optional Maths Full Model 2026")).toBe(24);
    expect(countMap.get("SEE CS & Accountancy Mastery Model 2026")).toBe(22);
    expect(countMap.get("NEB Class 11 Science PCM Full Model 2026")).toBe(45);
    expect(countMap.get("NEB Class 11 Bio CS Acc Eco Model 2026")).toBe(32);
    expect(countMap.get("NEB Class 12 Science PCM Board Model 2026")).toBe(45);
    expect(countMap.get("NEB Class 12 Bio CS Acc Eco Board 2026")).toBe(32);
  });
});
