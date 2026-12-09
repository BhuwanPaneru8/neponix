import { describe, expect, it } from "vitest";
import { OPEN_ENTRANCE_BANK_TOPICS } from "../src/scripts/curriculum/open-entrance-banks-lessons.js";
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
import {
  WAVE39_IOE_CEE_SET2_QUESTIONS,
  WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS,
} from "../src/scripts/curriculum/wave39-entrance-set2-bank.js";
import { WAVE39_ENTRANCE_SET2_MOCKS } from "../src/scripts/curriculum/wave39-entrance-set2-mocks.js";

describe("Wave 39 zero-overlap Entrance Set 2 mocks (D-149)", () => {
  const knownItemTitles = new Set<string>([
    ...WAVE39_IOE_CEE_SET2_QUESTIONS.map((q) => q.title),
    ...WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS.map((q) => q.title),
    ...OPEN_ENTRANCE_BANK_TOPICS.map((t) => `${t.prefix} — Practice`),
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
  ];
  const priorExamNames = new Set(priorSpecs.map((m) => m.examName));
  const priorTitles = new Set(priorSpecs.map((m) => m.titleEn));

  const wave36EntranceItemTitles = new Set(
    WAVE36_ENTRANCE_MOCKS.flatMap((m) => m.sections.flatMap((s) => s.items.map((i) => i.title))),
  );

  it("defines 4 unseen Entrance Set 2 mocks with zero overlap against Wave 36 Entrance Set 1 mocks", () => {
    expect(WAVE39_ENTRANCE_SET2_MOCKS).toHaveLength(4);
    const seenExams = new Set<string>();
    const seenTitles = new Set<string>();

    for (const spec of WAVE39_ENTRANCE_SET2_MOCKS) {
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
          expect(
            wave36EntranceItemTitles.has(item.title),
            `Overlaps Wave 36 Set 1 item "${item.title}"`,
          ).toBe(false);
          expect(paperItemTitles.has(item.title), `Duplicate item "${item.title}"`).toBe(false);
          paperItemTitles.add(item.title);
          expect(item.marks).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("matches exact expected counts across Set 2 Entrance mocks (28, 29, 16, 16)", () => {
    const countMap = new Map(
      WAVE39_ENTRANCE_SET2_MOCKS.map((spec) => [
        spec.examName,
        spec.sections.reduce((acc, s) => acc + s.items.length, 0),
      ]),
    );
    expect(countMap.get("IOE BE Model Mock Set 2 2026")).toBe(28);
    expect(countMap.get("CEE Medical Model Mock Set 2 2026")).toBe(29);
    expect(countMap.get("Loksewa First Paper Set 2 2026")).toBe(16);
    expect(countMap.get("CMAT & BSc CSIT Set 2 2026")).toBe(16);
  });
});
