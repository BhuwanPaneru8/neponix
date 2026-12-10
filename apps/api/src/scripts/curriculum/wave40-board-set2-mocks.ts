import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import type { SeeSyllabusResult } from "./see-syllabus.js";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "./wave34-entrance-hard-bank.js";
import { WAVE35_NEB11_STEM_QUESTIONS, WAVE35_NEB12_STEM_QUESTIONS } from "./wave35-neb-stem-hard-bank.js";
import { fromBank, seedMockList, type Wave36MockSpec } from "./wave36-full-mocks.js";
import { WAVE39_IOE_CEE_SET2_QUESTIONS } from "./wave39-entrance-set2-bank.js";
import {
  WAVE40_NEB11_BOARD_SET2_QUESTIONS,
  WAVE40_NEB12_BOARD_SET2_QUESTIONS,
  WAVE40_SEE_BOARD_SET2_QUESTIONS,
} from "./wave40-see-neb-deep-100-bank.js";

/** SEE Grade 10 STEM & Electives Set 2 timed board mock (40Q / 60m). */
export const WAVE40_SEE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "SEE STEM & Electives Set 2 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE अनिवार्य गणित, विज्ञान, ऐच्छिक गणित, CS, लेखा र अर्थशास्त्र — सेट २ (४० प्रश्न)",
    titleEn: "SEE STEM & Electives Board Model Mock Set 2 (40 Questions)",
    subjectCode: "compulsory-mathematics",
    durationMin: 60,
    sections: [
      {
        section: "Section A: Comp. Maths",
        items: fromBank(
          WAVE40_SEE_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("compulsory-mathematics-") || q.nodeCode.startsWith("math-"),
          ),
        ),
      },
      {
        section: "Section B: Science & Tech",
        items: fromBank(
          WAVE40_SEE_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("sci-") || q.nodeCode === "science-technology-force",
          ),
        ),
      },
      {
        section: "Section C: Opt. Maths",
        items: fromBank(WAVE40_SEE_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("optm-"))),
      },
      {
        section: "Section D: Computer Science",
        items: fromBank(WAVE40_SEE_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("comp-"))),
      },
      {
        section: "Section E: Account & Econ",
        items: fromBank(
          WAVE40_SEE_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("acc-") || q.nodeCode.startsWith("econ-"),
          ),
        ),
      },
    ],
  },
];

/** NEB Class 11 Hum/Mgmt Set 2 (32Q / 45m) + STEM Hard Set 2 (24Q / 35m). */
export const WAVE40_NEB11_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 11 Hum & Mgmt Set 2 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ व्यवसाय, सामाजिक, अङ्ग्रेजी र नेपाली — सेट २ (३२ प्रश्न)",
    titleEn: "NEB Class 11 Business, Social, English & Nepali Set 2 (32 Questions)",
    subjectCode: "c11-english",
    durationMin: 45,
    sections: [
      {
        section: "Section A: Business Studies",
        items: fromBank(WAVE40_NEB11_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-bus-"))),
      },
      {
        section: "Section B: Social Studies",
        items: fromBank(WAVE40_NEB11_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-soc-"))),
      },
      {
        section: "Section C: English",
        items: fromBank(WAVE40_NEB11_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-eng-"))),
      },
      {
        section: "Section D: Nepali",
        items: fromBank(WAVE40_NEB11_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-nep-"))),
      },
    ],
  },
  {
    examName: "NEB Class 11 STEM Hard Set 2 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ भौतिक, रसायन र गणित उच्चस्तरीय — सेट २ (२४ प्रश्न)",
    titleEn: "NEB Class 11 Physics, Chemistry & Maths Hard Set 2 (24 Questions)",
    subjectCode: "c11-physics",
    durationMin: 35,
    sections: [
      {
        section: "Section A: Grade 11 Physics",
        items: fromBank(WAVE35_NEB11_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-phy-"))),
      },
      {
        section: "Section B: Grade 11 Chemistry",
        items: fromBank(WAVE35_NEB11_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-che-"))),
      },
      {
        section: "Section C: Grade 11 Maths",
        items: fromBank(WAVE35_NEB11_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-mat-"))),
      },
    ],
  },
];

/** NEB Class 12 Hum/Mgmt Board Set 2 (28Q / 40m) + STEM Hard Board Set 2 (24Q / 35m). */
export const WAVE40_NEB12_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 12 Hum & Mgmt Set 2 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ व्यवसाय, सामाजिक, अङ्ग्रेजी र नेपाली — सेट २ (२८ प्रश्न)",
    titleEn: "NEB Class 12 Business, Social, English & Nepali Board Set 2 (28 Questions)",
    subjectCode: "c12-english",
    durationMin: 40,
    sections: [
      {
        section: "Section A: Business Studies",
        items: fromBank(WAVE40_NEB12_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-bus-"))),
      },
      {
        section: "Section B: Social Studies",
        items: fromBank(WAVE40_NEB12_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-soc-"))),
      },
      {
        section: "Section C: English",
        items: fromBank(WAVE40_NEB12_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-eng-"))),
      },
      {
        section: "Section D: Nepali",
        items: fromBank(WAVE40_NEB12_BOARD_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-nep-"))),
      },
    ],
  },
  {
    examName: "NEB Class 12 STEM Hard Set 2 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ भौतिक, रसायन र गणित उच्चस्तरीय — सेट २ (२४ प्रश्न)",
    titleEn: "NEB Class 12 Physics, Chemistry & Maths Hard Board Set 2 (24 Questions)",
    subjectCode: "c12-physics",
    durationMin: 35,
    sections: [
      {
        section: "Section A: Grade 12 Physics",
        items: fromBank(WAVE35_NEB12_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-phy-"))),
      },
      {
        section: "Section B: Grade 12 Chemistry",
        items: fromBank(WAVE35_NEB12_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-che-"))),
      },
      {
        section: "Section C: Grade 12 Maths",
        items: fromBank(WAVE35_NEB12_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-mat-"))),
      },
    ],
  },
];

/** Entrance Grand Marathon Mock (96Q / 120m): 48 Wave 39 IOE/CEE Set 2 + 48 Wave 34 Hard Challenge. */
export const WAVE40_ENTRANCE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "Entrance Grand Marathon 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "IOE, CEE, लोकसेवा र CMAT बृहत् प्रवेश म्याराथन परीक्षा (९६ प्रश्न)",
    titleEn: "IOE, CEE, Loksewa & CMAT Grand Marathon Mock (96 Questions)",
    subjectCode: "ent-ioe-cee",
    durationMin: 120,
    sections: [
      {
        section: "Section A: IOE Engg. (Wave 39)",
        items: fromBank(WAVE39_IOE_CEE_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-ioe-"))),
      },
      {
        section: "Section B: CEE Med. (Wave 39)",
        items: fromBank(WAVE39_IOE_CEE_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cee-"))),
      },
      {
        section: "Section C: IOE Hard (Wave 34)",
        items: fromBank(WAVE34_ENTRANCE_HARD_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-ioe-"))),
      },
      {
        section: "Section D: CEE Hard (Wave 34)",
        items: fromBank(WAVE34_ENTRANCE_HARD_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cee-"))),
      },
      {
        section: "Section E: Loksewa & CMAT Hard",
        items: fromBank(
          WAVE34_ENTRANCE_HARD_QUESTIONS.filter(
            (q) => !q.nodeCode.startsWith("ent-ioe-") && !q.nodeCode.startsWith("ent-cee-"),
          ),
        ),
      },
    ],
  },
];

/** Publishes 6 Wave 40 board Set 2 and Entrance Grand Marathon timed mocks (bringing total to 90 live mocks). */
export async function seedWave40BoardSet2Mocks(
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
    WAVE40_SEE_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    WAVE40_NEB11_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    WAVE40_NEB12_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    WAVE40_ENTRANCE_MOCKS,
    stats,
    existingTitles,
  );
}
