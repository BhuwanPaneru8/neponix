import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import type { SeeSyllabusResult } from "./see-syllabus.js";
import { WAVE35_NEB11_STEM_QUESTIONS, WAVE35_NEB12_STEM_QUESTIONS } from "./wave35-neb-stem-hard-bank.js";
import { fromBank, seedMockList, type Wave36MockSpec } from "./wave36-full-mocks.js";
import {
  WAVE39_IOE_CEE_SET2_QUESTIONS,
  WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS,
} from "./wave39-entrance-set2-bank.js";
import {
  WAVE40_NEB11_BOARD_SET2_QUESTIONS,
  WAVE40_NEB12_BOARD_SET2_QUESTIONS,
  WAVE40_SEE_BOARD_SET2_QUESTIONS,
} from "./wave40-see-neb-deep-100-bank.js";
import {
  WAVE41_ENTRANCE_SET3_QUESTIONS,
  WAVE41_NEB11_SET3_QUESTIONS,
  WAVE41_NEB12_SET3_QUESTIONS,
  WAVE41_SEE_SET3_QUESTIONS,
} from "./wave41-milestone-1000-bank.js";

/** SEE Grade 10 Languages/Social Set 2 (24Q / 35m) + Complete Board Grand Mock (64Q / 90m). */
export const WAVE41_SEE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "SEE Languages & Social Set 2 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE अङ्ग्रेजी, नेपाली र सामाजिक अध्ययन — सेट २ (२४ प्रश्न)",
    titleEn: "SEE English, Nepali & Social Studies Model Mock Set 2 (24 Questions)",
    subjectCode: "compulsory-english",
    durationMin: 35,
    sections: [
      {
        section: "Section A: SEE English",
        items: fromBank(WAVE41_SEE_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("eng-"))),
      },
      {
        section: "Section B: SEE Nepali",
        items: fromBank(WAVE41_SEE_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("nep-"))),
      },
      {
        section: "Section C: SEE Social Studies",
        items: fromBank(WAVE41_SEE_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("soc-"))),
      },
    ],
  },
  {
    examName: "SEE Complete Board Grand Mock 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE सम्पूर्ण ९–विषय बृहत् बोर्ड म्याराथन नमुना परीक्षा (६४ प्रश्न)",
    titleEn: "SEE Complete 9-Subject Grand Board Mock (64 Questions)",
    subjectCode: "compulsory-mathematics",
    durationMin: 90,
    sections: [
      {
        section: "Section A: SEE Maths & Opt.",
        items: fromBank(
          WAVE40_SEE_BOARD_SET2_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("compulsory-mathematics-") ||
              q.nodeCode.startsWith("math-") ||
              q.nodeCode.startsWith("optm-"),
          ),
        ),
      },
      {
        section: "Section B: SEE Science & CS",
        items: fromBank(
          WAVE40_SEE_BOARD_SET2_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("sci-") ||
              q.nodeCode === "science-technology-force" ||
              q.nodeCode.startsWith("comp-"),
          ),
        ),
      },
      {
        section: "Section C: Account & Economics",
        items: fromBank(
          WAVE40_SEE_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("acc-") || q.nodeCode.startsWith("econ-"),
          ),
        ),
      },
      {
        section: "Section D: SEE Languages & Soc",
        items: fromBank(WAVE41_SEE_SET3_QUESTIONS),
      },
    ],
  },
];

/** NEB Class 11: Multi-Subject Set 3 (24Q), All-Streams Grand (56Q), STEM Extended (48Q). */
export const WAVE41_NEB11_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 11 Multi-Subject Set 3 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ भौतिक, रसायन, गणित, जीवविज्ञान, CS र लेखा/अर्थशास्त्र — सेट ३ (२४ प्रश्न)",
    titleEn: "NEB Class 11 PCM, Bio, CS, Account & Economics Set 3 (24 Questions)",
    subjectCode: "c11-physics",
    durationMin: 35,
    sections: [
      {
        section: "Section A: Physics & Chem.",
        items: fromBank(
          WAVE41_NEB11_SET3_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c11-phy-") || q.nodeCode.startsWith("c11-che-"),
          ),
        ),
      },
      {
        section: "Section B: Maths & Biology",
        items: fromBank(
          WAVE41_NEB11_SET3_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c11-mat-") || q.nodeCode.startsWith("c11-bio-"),
          ),
        ),
      },
      {
        section: "Section C: CS, Acc & Economics",
        items: fromBank(
          WAVE41_NEB11_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c11-comp-") ||
              q.nodeCode.startsWith("c11-acc-") ||
              q.nodeCode.startsWith("c11-eco-"),
          ),
        ),
      },
    ],
  },
  {
    examName: "NEB Class 11 All-Streams Grand 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ सर्व–संकाय बृहत् नमुना परीक्षा (५६ प्रश्न)",
    titleEn: "NEB Class 11 All-Streams Grand Mock (56 Questions)",
    subjectCode: "c11-english",
    durationMin: 80,
    sections: [
      {
        section: "Section A: Grade 11 Bus & Soc",
        items: fromBank(
          WAVE40_NEB11_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c11-bus-") || q.nodeCode.startsWith("c11-soc-"),
          ),
        ),
      },
      {
        section: "Section B: Grade 11 Eng & Nep",
        items: fromBank(
          WAVE40_NEB11_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c11-eng-") || q.nodeCode.startsWith("c11-nep-"),
          ),
        ),
      },
      {
        section: "Section C: Grade 11 STEM & Bio",
        items: fromBank(
          WAVE41_NEB11_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c11-phy-") ||
              q.nodeCode.startsWith("c11-che-") ||
              q.nodeCode.startsWith("c11-mat-") ||
              q.nodeCode.startsWith("c11-bio-"),
          ),
        ),
      },
      {
        section: "Section D: CS, Acc & Economics",
        items: fromBank(
          WAVE41_NEB11_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c11-comp-") ||
              q.nodeCode.startsWith("c11-acc-") ||
              q.nodeCode.startsWith("c11-eco-"),
          ),
        ),
      },
    ],
  },
  {
    examName: "NEB Class 11 STEM Extended 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ विज्ञान, कम्प्युटर र व्यवस्थापन विस्तारित नमुना (४८ प्रश्न)",
    titleEn: "NEB Class 11 Extended STEM, CS & Mgmt Mock (48 Questions)",
    subjectCode: "c11-mathematics",
    durationMin: 70,
    sections: [
      {
        section: "Section A: Physics Hard",
        items: fromBank([
          ...WAVE35_NEB11_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-phy-")),
          ...WAVE41_NEB11_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-phy-")),
        ]),
      },
      {
        section: "Section B: Chemistry Hard",
        items: fromBank([
          ...WAVE35_NEB11_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-che-")),
          ...WAVE41_NEB11_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-che-")),
        ]),
      },
      {
        section: "Section C: Maths Hard",
        items: fromBank([
          ...WAVE35_NEB11_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-mat-")),
          ...WAVE41_NEB11_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-mat-")),
        ]),
      },
      {
        section: "Section D: Bio, CS & Mgmt",
        items: fromBank(
          WAVE41_NEB11_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c11-bio-") ||
              q.nodeCode.startsWith("c11-comp-") ||
              q.nodeCode.startsWith("c11-acc-") ||
              q.nodeCode.startsWith("c11-eco-"),
          ),
        ),
      },
    ],
  },
];

/** NEB Class 12: Multi-Subject Set 3 (24Q), All-Streams Grand (52Q), STEM Extended (48Q). */
export const WAVE41_NEB12_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 12 Multi-Subject Set 3 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ भौतिक, रसायन, गणित, जीवविज्ञान, CS र लेखा/अर्थशास्त्र — सेट ३ (२४ प्रश्न)",
    titleEn: "NEB Class 12 PCM, Bio, CS, Account & Economics Set 3 (24 Questions)",
    subjectCode: "c12-physics",
    durationMin: 35,
    sections: [
      {
        section: "Section A: Physics & Chem.",
        items: fromBank(
          WAVE41_NEB12_SET3_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c12-phy-") || q.nodeCode.startsWith("c12-che-"),
          ),
        ),
      },
      {
        section: "Section B: Maths & Biology",
        items: fromBank(
          WAVE41_NEB12_SET3_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c12-mat-") || q.nodeCode.startsWith("c12-bio-"),
          ),
        ),
      },
      {
        section: "Section C: CS, Acc & Economics",
        items: fromBank(
          WAVE41_NEB12_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c12-comp-") ||
              q.nodeCode.startsWith("c12-acc-") ||
              q.nodeCode.startsWith("c12-eco-"),
          ),
        ),
      },
    ],
  },
  {
    examName: "NEB Class 12 All-Streams Grand 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ सर्व–संकाय बृहत् बोर्ड नमुना परीक्षा (५२ प्रश्न)",
    titleEn: "NEB Class 12 All-Streams Grand Board Mock (52 Questions)",
    subjectCode: "c12-english",
    durationMin: 75,
    sections: [
      {
        section: "Section A: Grade 12 Bus & Soc",
        items: fromBank(
          WAVE40_NEB12_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c12-bus-") || q.nodeCode.startsWith("c12-soc-"),
          ),
        ),
      },
      {
        section: "Section B: Grade 12 Eng & Nep",
        items: fromBank(
          WAVE40_NEB12_BOARD_SET2_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("c12-eng-") || q.nodeCode.startsWith("c12-nep-"),
          ),
        ),
      },
      {
        section: "Section C: Grade 12 STEM & Bio",
        items: fromBank(
          WAVE41_NEB12_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c12-phy-") ||
              q.nodeCode.startsWith("c12-che-") ||
              q.nodeCode.startsWith("c12-mat-") ||
              q.nodeCode.startsWith("c12-bio-"),
          ),
        ),
      },
      {
        section: "Section D: CS, Acc & Economics",
        items: fromBank(
          WAVE41_NEB12_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c12-comp-") ||
              q.nodeCode.startsWith("c12-acc-") ||
              q.nodeCode.startsWith("c12-eco-"),
          ),
        ),
      },
    ],
  },
  {
    examName: "NEB Class 12 STEM Extended 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ विज्ञान, कम्प्युटर र व्यवस्थापन विस्तारित बोर्ड नमुना (४८ प्रश्न)",
    titleEn: "NEB Class 12 Extended STEM, CS & Mgmt Board Mock (48 Questions)",
    subjectCode: "c12-mathematics",
    durationMin: 70,
    sections: [
      {
        section: "Section A: Physics Hard",
        items: fromBank([
          ...WAVE35_NEB12_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-phy-")),
          ...WAVE41_NEB12_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-phy-")),
        ]),
      },
      {
        section: "Section B: Chemistry Hard",
        items: fromBank([
          ...WAVE35_NEB12_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-che-")),
          ...WAVE41_NEB12_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-che-")),
        ]),
      },
      {
        section: "Section C: Maths Hard",
        items: fromBank([
          ...WAVE35_NEB12_STEM_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-mat-")),
          ...WAVE41_NEB12_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-mat-")),
        ]),
      },
      {
        section: "Section D: Bio, CS & Mgmt",
        items: fromBank(
          WAVE41_NEB12_SET3_QUESTIONS.filter(
            (q) =>
              q.nodeCode.startsWith("c12-bio-") ||
              q.nodeCode.startsWith("c12-comp-") ||
              q.nodeCode.startsWith("c12-acc-") ||
              q.nodeCode.startsWith("c12-eco-"),
          ),
        ),
      },
    ],
  },
];

/** Entrance: Set 3 Sprint (28Q / 40m) + Entrance Centenary 100 Mock (100Q / 120m). */
export const WAVE41_ENTRANCE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "IOE, CEE & Loksewa Set 3 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "IOE, CEE, लोकसेवा र CMAT नमुना प्रवेश परीक्षा — सेट ३ (२८ प्रश्न)",
    titleEn: "IOE, CEE, Loksewa & CMAT Model Mock Set 3 (28 Questions)",
    subjectCode: "ent-ioe-cee",
    durationMin: 40,
    sections: [
      {
        section: "Section A: IOE Engineering",
        items: fromBank(WAVE41_ENTRANCE_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-ioe-"))),
      },
      {
        section: "Section B: CEE Medical",
        items: fromBank(WAVE41_ENTRANCE_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cee-"))),
      },
      {
        section: "Section C: Loksewa & IQ",
        items: fromBank(
          WAVE41_ENTRANCE_SET3_QUESTIONS.filter(
            (q) => q.nodeCode === "ent-lok-core" || q.nodeCode === "ent-iq-core",
          ),
        ),
      },
      {
        section: "Section D: CMAT & CSIT",
        items: fromBank(WAVE41_ENTRANCE_SET3_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cmat-"))),
      },
    ],
  },
  {
    examName: "Entrance Centenary 100 Mock 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "प्रवेश परीक्षा शतक महा–अभ्यास (IOE, CEE, लोकसेवा र CMAT — १०० प्रश्न)",
    titleEn: "Entrance Centenary 100-Question Full Marathon Mock (100 Questions)",
    subjectCode: "ent-ioe-cee",
    durationMin: 120,
    sections: [
      {
        section: "Section A: IOE Set 2 (Wave 39)",
        items: fromBank(WAVE39_IOE_CEE_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-ioe-"))),
      },
      {
        section: "Section B: CEE Set 2 (Wave 39)",
        items: fromBank(WAVE39_IOE_CEE_SET2_QUESTIONS.filter((q) => q.nodeCode.startsWith("ent-cee-"))),
      },
      {
        section: "Section C: Loksewa & CMAT S2",
        items: fromBank(WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS.slice(0, 24)),
      },
      {
        section: "Section D: IOE & CEE Set 3",
        items: fromBank(
          WAVE41_ENTRANCE_SET3_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("ent-ioe-") || q.nodeCode.startsWith("ent-cee-"),
          ),
        ),
      },
      {
        section: "Section E: Loksewa/CMAT Set 3",
        items: fromBank(
          WAVE41_ENTRANCE_SET3_QUESTIONS.filter(
            (q) => !q.nodeCode.startsWith("ent-ioe-") && !q.nodeCode.startsWith("ent-cee-"),
          ),
        ),
      },
    ],
  },
];

/** Publishes all 10 Wave 41 milestone timed mocks (90 -> 100 live published mocks). */
export async function seedWave41Milestone100Mocks(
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
    WAVE41_SEE_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    WAVE41_NEB11_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    WAVE41_NEB12_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    WAVE41_ENTRANCE_MOCKS,
    stats,
    existingTitles,
  );
}
