import { describe, expect, it } from "vitest";
import { NEB11_BUSINESS_TOPICS } from "../src/scripts/curriculum/neb11-business-topics.js";
import { NEB11_SOCIAL_TOPICS } from "../src/scripts/curriculum/neb11-social-topics.js";
import { NEB12_BUSINESS_TOPICS } from "../src/scripts/curriculum/neb12-business-topics.js";
import { NEB12_SOCIAL_TOPICS } from "../src/scripts/curriculum/neb12-social-topics.js";
import { OPEN_ENTRANCE_BANK_TOPICS } from "../src/scripts/curriculum/open-entrance-banks-lessons.js";
import { OPEN_ENTRANCE_TOPICS } from "../src/scripts/curriculum/open-entrance-topics.js";
import { WAVE7_ENTRANCE_LIFE_TOPICS } from "../src/scripts/curriculum/open-wave7-expansion.js";
import { WAVE8_LOKSEWA_IQ_TOPICS } from "../src/scripts/curriculum/open-wave8-expansion.js";
import { OPEN_ENTRANCE_WAVE14_TOPICS } from "../src/scripts/curriculum/wave14-complete-coverage.js";
import { OPEN_IQ_WAVE16_TOPICS } from "../src/scripts/curriculum/wave16-see-iq-csit.js";
import { ENTRANCE_WAVE20_TOPICS } from "../src/scripts/curriculum/wave20-milestone-550.js";
import { ENTRANCE_WAVE23_TOPICS } from "../src/scripts/curriculum/wave23-launch-600.js";
import { WAVE25_ENTRANCE_QUESTIONS } from "../src/scripts/curriculum/wave25-entrance-question-bank.js";
import { WAVE28_ENTRANCE_DEEP_QUESTIONS } from "../src/scripts/curriculum/wave28-entrance-deep-bank.js";
import { WAVE31_ENTRANCE_MASTERY_QUESTIONS } from "../src/scripts/curriculum/wave31-entrance-mastery-bank.js";
import { WAVE32_ENTRANCE_CAPSTONE_QUESTIONS } from "../src/scripts/curriculum/wave32-master-capstone-bank.js";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "../src/scripts/curriculum/wave34-entrance-hard-bank.js";
import {
  WAVE36_ENTRANCE_MOCKS,
  WAVE36_NEB11_MOCKS,
  WAVE36_NEB12_MOCKS,
  type Wave36MockSpec,
} from "../src/scripts/curriculum/wave36-full-mocks.js";

describe("Wave 36 full-length Entrance & NEB mocks (D-146)", () => {
  const knownItemTitles = new Set<string>([
    ...WAVE25_ENTRANCE_QUESTIONS.map((q) => q.title),
    ...WAVE28_ENTRANCE_DEEP_QUESTIONS.map((q) => q.title),
    ...WAVE31_ENTRANCE_MASTERY_QUESTIONS.map((q) => q.title),
    ...WAVE32_ENTRANCE_CAPSTONE_QUESTIONS.map((q) => q.title),
    ...WAVE34_ENTRANCE_HARD_QUESTIONS.map((q) => q.title),
    ...[
      ...OPEN_ENTRANCE_TOPICS,
      ...WAVE7_ENTRANCE_LIFE_TOPICS,
      ...WAVE8_LOKSEWA_IQ_TOPICS,
      ...OPEN_ENTRANCE_WAVE14_TOPICS,
      ...OPEN_IQ_WAVE16_TOPICS,
      ...ENTRANCE_WAVE20_TOPICS,
      ...ENTRANCE_WAVE23_TOPICS,
      ...OPEN_ENTRANCE_BANK_TOPICS,
      ...NEB11_BUSINESS_TOPICS,
      ...NEB11_SOCIAL_TOPICS,
      ...NEB12_BUSINESS_TOPICS,
      ...NEB12_SOCIAL_TOPICS,
    ].map((t) => `${t.prefix} — Practice`),
  ]);

  const allSpecs: Wave36MockSpec[] = [...WAVE36_ENTRANCE_MOCKS, ...WAVE36_NEB11_MOCKS, ...WAVE36_NEB12_MOCKS];

  it("defines 8 distinct standalone timed exams with valid durations, section names, and unique resolved items", () => {
    expect(allSpecs).toHaveLength(8);
    const seenExams = new Set<string>();
    const seenTitles = new Set<string>();

    for (const spec of allSpecs) {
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

  it("matches expected item counts across IOE (70), CEE (70), Loksewa (50), CMAT/CSIT (37), and NEB Business/Social mocks", () => {
    const countMap = new Map(
      allSpecs.map((spec) => [spec.examName, spec.sections.reduce((acc, s) => acc + s.items.length, 0)]),
    );
    expect(countMap.get("IOE BE Full-Length Model Exam 2026")).toBe(70);
    expect(countMap.get("CEE Medical Full-Length Model Exam 2026")).toBe(70);
    expect(countMap.get("Loksewa First Paper Full Model Exam 2026")).toBe(50);
    expect(countMap.get("CMAT & BSc CSIT Full Model Exam 2026")).toBe(37);
    expect(countMap.get("NEB Class 11 Business Studies Model 2026")).toBe(12);
    expect(countMap.get("NEB Class 11 Social Studies Model 2026")).toBe(13);
    expect(countMap.get("NEB Class 12 Business Studies Board 2026")).toBe(13);
    expect(countMap.get("NEB Class 12 Social Studies Board 2026")).toBe(12);
  });
});
