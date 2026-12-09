import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import type { SeeSyllabusResult } from "./see-syllabus.js";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "./wave34-entrance-hard-bank.js";
import { fromBank, seedMockList, type Wave36MockSpec } from "./wave36-full-mocks.js";
import {
  WAVE38_NEB11_HUM_MGMT_QUESTIONS,
  WAVE38_NEB12_HUM_MGMT_QUESTIONS,
  WAVE38_SEE_HUMANITIES_QUESTIONS,
} from "./wave38-see-neb-humanities-mgmt-bank.js";

/** SEE Core Languages, Social Studies, Economics & Accountancy timed model exam (32Q / 45m). */
export const WAVE38_SEE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "SEE Languages Social Econ Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE अङ्ग्रेजी, नेपाली, सामाजिक, अर्थशास्त्र र लेखा नमुना परीक्षा — ३२ प्रश्न",
    titleEn: "SEE English, Nepali, Social, Econ & Account Model Mock 1 (32 Questions)",
    subjectCode: "compulsory-english",
    durationMin: 45,
    sections: [
      {
        section: "Section A: English",
        items: fromBank(WAVE38_SEE_HUMANITIES_QUESTIONS.filter((q) => q.nodeCode.startsWith("eng-"))),
      },
      {
        section: "Section B: Nepali",
        items: fromBank(WAVE38_SEE_HUMANITIES_QUESTIONS.filter((q) => q.nodeCode.startsWith("nep-"))),
      },
      {
        section: "Section C: Social Studies",
        items: fromBank(WAVE38_SEE_HUMANITIES_QUESTIONS.filter((q) => q.nodeCode.startsWith("soc-"))),
      },
      {
        section: "Section D: Econ & Account",
        items: fromBank(
          WAVE38_SEE_HUMANITIES_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("econ-") || q.nodeCode.startsWith("acc-"),
          ),
        ),
      },
    ],
  },
];

/** NEB Class 11 Business Studies, Social Studies, English & Nepali timed mock (24Q / 35m). */
export const WAVE38_NEB11_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 11 Hum & Mgmt Model 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ व्यवसाय, सामाजिक, अङ्ग्रेजी र नेपाली नमुना — २४ प्रश्न",
    titleEn: "NEB Class 11 Business, Social, English & Nepali Mock 1 (24 Questions)",
    subjectCode: "c11-english",
    durationMin: 35,
    sections: [
      {
        section: "Section A: Business Studies",
        items: fromBank(WAVE38_NEB11_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-bus-"))),
      },
      {
        section: "Section B: Social Studies",
        items: fromBank(WAVE38_NEB11_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-soc-"))),
      },
      {
        section: "Section C: English",
        items: fromBank(WAVE38_NEB11_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-eng-"))),
      },
      {
        section: "Section D: Nepali",
        items: fromBank(WAVE38_NEB11_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-nep-"))),
      },
    ],
  },
];

/** NEB Class 12 Business Studies, Social Studies, English & Nepali timed board mock (24Q / 35m). */
export const WAVE38_NEB12_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 12 Hum & Mgmt Board 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ व्यवसाय, सामाजिक, अङ्ग्रेजी र नेपाली बोर्ड नमुना — २४ प्रश्न",
    titleEn: "NEB Class 12 Business, Social, English & Nepali Board Mock 1 (24 Questions)",
    subjectCode: "c12-english",
    durationMin: 35,
    sections: [
      {
        section: "Section A: Business Studies",
        items: fromBank(WAVE38_NEB12_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-bus-"))),
      },
      {
        section: "Section B: Social Studies",
        items: fromBank(WAVE38_NEB12_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-soc-"))),
      },
      {
        section: "Section C: English",
        items: fromBank(WAVE38_NEB12_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-eng-"))),
      },
      {
        section: "Section D: Nepali",
        items: fromBank(WAVE38_NEB12_HUM_MGMT_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-nep-"))),
      },
    ],
  },
];

/** IOE / CEE / Loksewa / CMAT Hard Challenge Mock Set 2 (48Q / 60m). */
export const WAVE38_ENTRANCE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "Entrance Hard Challenge Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "IOE, CEE, लोकसेवा र CMAT उच्चस्तरीय चुनौती नमुना — सेट २ (४८ प्रश्न)",
    titleEn: "IOE, CEE, Loksewa & CMAT Hard Challenge Mock Set 2 (48 Questions)",
    subjectCode: "ent-ioe-cee",
    durationMin: 60,
    sections: [
      {
        section: "Section A: IOE Engineering",
        items: fromBank(WAVE34_ENTRANCE_HARD_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-ioe-"))),
      },
      {
        section: "Section B: CEE Medical",
        items: fromBank(WAVE34_ENTRANCE_HARD_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cee-"))),
      },
      {
        section: "Section C: Loksewa & IQ",
        items: fromBank(
          WAVE34_ENTRANCE_HARD_QUESTIONS.filter(
            (q) => q.nodeCode === "ent-lok-core" || q.nodeCode === "ent-iq-core",
          ),
        ),
      },
      {
        section: "Section D: CMAT & CSIT",
        items: fromBank(WAVE34_ENTRANCE_HARD_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cmat-"))),
      },
    ],
  },
];

/** Publishes 4 Wave 38 timed mocks (SEE Humanities/Languages, NEB 11/12 Hum & Mgmt, Entrance Challenge Set 2). */
export async function seedWave38HumEntranceMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedMockList(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    WAVE38_SEE_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    WAVE38_NEB11_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    WAVE38_NEB12_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    WAVE38_ENTRANCE_MOCKS,
    stats,
    existingTitles,
  );
}
