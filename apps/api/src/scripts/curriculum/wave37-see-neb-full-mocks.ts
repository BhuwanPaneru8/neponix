import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { BankQuestionSpec } from "./question-bank-helper.js";
import { SEE_OPTMATH_TOPICS } from "./see-optmath-topics.js";
import { SEE_SYLLABUS_NODES, type SeeSyllabusResult } from "./see-syllabus.js";
import { WAVE24_SEE_QUESTIONS } from "./wave24-see-question-bank.js";
import { WAVE26_NEB11_QUESTIONS, WAVE26_NEB12_QUESTIONS } from "./wave26-neb-question-bank.js";
import { WAVE27_SEE_ELECTIVES_QUESTIONS } from "./wave27-see-electives-question-bank.js";
import { WAVE29_NEB11_DEEP_QUESTIONS, WAVE29_NEB12_DEEP_QUESTIONS } from "./wave29-neb-deep-bank.js";
import { WAVE30_SEE_CORE_DEEP_QUESTIONS } from "./wave30-see-core-deep-bank.js";
import {
  WAVE32_NEB11_CAPSTONE_QUESTIONS,
  WAVE32_NEB12_CAPSTONE_QUESTIONS,
  WAVE32_SEE_CAPSTONE_QUESTIONS,
} from "./wave32-master-capstone-bank.js";
import {
  WAVE33_NEB11_THIN_QUESTIONS,
  WAVE33_NEB12_THIN_QUESTIONS,
  WAVE33_SEE_THIN_QUESTIONS,
} from "./wave33-medium-hard-core-bank.js";
import { WAVE35_NEB11_STEM_QUESTIONS, WAVE35_NEB12_STEM_QUESTIONS } from "./wave35-neb-stem-hard-bank.js";
import { fromBank, fromTopics, seedMockList, type Wave36MockSpec } from "./wave36-full-mocks.js";
import { WAVE37_NEB11_QUESTIONS, WAVE37_NEB12_QUESTIONS } from "./wave37-neb-management-bio-cs-bank.js";

const seeParentOf = new Map(SEE_SYLLABUS_NODES.map((n) => [n.code, n.parentCode]));

function seeRootSubjectOf(nodeCode: string): string {
  let cur = nodeCode;
  while (true) {
    const parent = seeParentOf.get(cur);
    if (!parent) return cur;
    cur = parent;
  }
}

const ALL_SEE_BANK: readonly BankQuestionSpec[] = [
  ...WAVE24_SEE_QUESTIONS,
  ...WAVE27_SEE_ELECTIVES_QUESTIONS,
  ...WAVE30_SEE_CORE_DEEP_QUESTIONS,
  ...WAVE32_SEE_CAPSTONE_QUESTIONS,
  ...WAVE33_SEE_THIN_QUESTIONS,
];

const seeBankForSubject = (subjectCode: string, limit?: number): BankQuestionSpec[] => {
  const list = ALL_SEE_BANK.filter((q) => seeRootSubjectOf(q.nodeCode) === subjectCode);
  return typeof limit === "number" ? list.slice(0, limit) : list;
};

const seeMathsPool = seeBankForSubject("compulsory-mathematics", 50);
const seeSciencePool = seeBankForSubject("science-technology", 50);

/** 4 comprehensive SEE Grade 10 full-length model exams (50Q Maths, 50Q Science, 24Q Opt Maths, 22Q CS/Account). */
export const WAVE37_SEE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "SEE Compulsory Maths Full Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE अनिवार्य गणित पूर्ण–लम्बाइ नमुना परीक्षा — सेट १ (५० प्रश्न)",
    titleEn: "SEE Compulsory Mathematics Full-Length Model Mock 1 (50 Questions)",
    subjectCode: "compulsory-mathematics",
    durationMin: 75,
    sections: [
      { section: "Section A: Core Maths (1-25)", items: fromBank(seeMathsPool.slice(0, 25)) },
      { section: "Section B: Core Maths (26-50)", items: fromBank(seeMathsPool.slice(25, 50)) },
    ],
  },
  {
    examName: "SEE Science & Tech Full Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE विज्ञान तथा प्रविधि पूर्ण–लम्बाइ नमुना परीक्षा — सेट १ (५० प्रश्न)",
    titleEn: "SEE Science & Technology Full-Length Model Mock 1 (50 Questions)",
    subjectCode: "science-technology",
    durationMin: 75,
    sections: [
      { section: "Section A: Science (1-25)", items: fromBank(seeSciencePool.slice(0, 25)) },
      { section: "Section B: Science (26-50)", items: fromBank(seeSciencePool.slice(25, 50)) },
    ],
  },
  {
    examName: "SEE Optional Maths Full Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE ऐच्छिक गणित पूर्ण नमुना परीक्षा — सेट १ (२४ प्रश्न)",
    titleEn: "SEE Optional Mathematics Full Model Mock 1 (24 Questions)",
    subjectCode: "optional-mathematics",
    durationMin: 45,
    sections: [
      { section: "Section A: Opt Maths Bank", items: fromBank(seeBankForSubject("optional-mathematics")) },
      { section: "Section B: Topic Mastery", items: fromTopics(SEE_OPTMATH_TOPICS.slice(0, 8)) },
    ],
  },
  {
    examName: "SEE CS & Accountancy Mastery Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE कम्प्युटर विज्ञान र लेखाशास्त्र पूर्ण नमुना — सेट १ (२२ प्रश्न)",
    titleEn: "SEE Computer Science & Accountancy Mastery Mock 1 (22 Questions)",
    subjectCode: "computer-science",
    durationMin: 35,
    sections: [
      { section: "Section A: Computer Science", items: fromBank(seeBankForSubject("computer-science")) },
      { section: "Section B: Accountancy", items: fromBank(seeBankForSubject("optional-account")) },
    ],
  },
];

const ALL_NEB11_BANK: readonly BankQuestionSpec[] = [
  ...WAVE26_NEB11_QUESTIONS,
  ...WAVE29_NEB11_DEEP_QUESTIONS,
  ...WAVE32_NEB11_CAPSTONE_QUESTIONS,
  ...WAVE33_NEB11_THIN_QUESTIONS,
  ...WAVE35_NEB11_STEM_QUESTIONS,
  ...WAVE37_NEB11_QUESTIONS,
];

const ALL_NEB12_BANK: readonly BankQuestionSpec[] = [
  ...WAVE26_NEB12_QUESTIONS,
  ...WAVE29_NEB12_DEEP_QUESTIONS,
  ...WAVE32_NEB12_CAPSTONE_QUESTIONS,
  ...WAVE33_NEB12_THIN_QUESTIONS,
  ...WAVE35_NEB12_STEM_QUESTIONS,
  ...WAVE37_NEB12_QUESTIONS,
];

const nebBankByPrefix = (
  bank: readonly BankQuestionSpec[],
  prefix: string,
  limit: number,
): BankQuestionSpec[] => bank.filter((q) => q.nodeCode.startsWith(prefix)).slice(0, limit);

/** 2 NEB Class 11 comprehensive timed mocks (45Q Science PCM + 32Q Bio/CS/Account/Economics). */
export const WAVE37_NEB11_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 11 Science PCM Full Model 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ विज्ञान (भौतिक, रसायन र गणित) पूर्ण नमुना — ४५ प्रश्न",
    titleEn: "NEB Class 11 Science (PCM) Full-Length Model Mock 1 (45 Questions)",
    subjectCode: "c11-physics",
    durationMin: 60,
    sections: [
      { section: "Section A: Physics", items: fromBank(nebBankByPrefix(ALL_NEB11_BANK, "c11-phy-", 15)) },
      { section: "Section B: Chemistry", items: fromBank(nebBankByPrefix(ALL_NEB11_BANK, "c11-che-", 15)) },
      { section: "Section C: Mathematics", items: fromBank(nebBankByPrefix(ALL_NEB11_BANK, "c11-mat-", 15)) },
    ],
  },
  {
    examName: "NEB Class 11 Bio CS Acc Eco Model 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ जीवविज्ञान, कम्प्युटर, लेखा र अर्थशास्त्र नमुना — ३२ प्रश्न",
    titleEn: "NEB Class 11 Bio, CS, Accountancy & Economics Mock 1 (32 Questions)",
    subjectCode: "c11-biology",
    durationMin: 45,
    sections: [
      {
        section: "Section A: Biology",
        items: fromBank(WAVE37_NEB11_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-bio-"))),
      },
      {
        section: "Section B: Computer Science",
        items: fromBank(WAVE37_NEB11_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-comp-"))),
      },
      {
        section: "Section C: Accountancy",
        items: fromBank(WAVE37_NEB11_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-acc-"))),
      },
      {
        section: "Section D: Economics",
        items: fromBank(WAVE37_NEB11_QUESTIONS.filter((q) => q.nodeCode.startsWith("c11-eco-"))),
      },
    ],
  },
];

/** 2 NEB Class 12 comprehensive timed board mocks (45Q Science PCM + 32Q Bio/CS/Account/Economics). */
export const WAVE37_NEB12_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 12 Science PCM Board Model 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ विज्ञान (भौतिक, रसायन र गणित) बोर्ड नमुना — ४५ प्रश्न",
    titleEn: "NEB Class 12 Science (PCM) Full-Length Board Mock 1 (45 Questions)",
    subjectCode: "c12-physics",
    durationMin: 60,
    sections: [
      { section: "Section A: Physics", items: fromBank(nebBankByPrefix(ALL_NEB12_BANK, "c12-phy-", 15)) },
      { section: "Section B: Chemistry", items: fromBank(nebBankByPrefix(ALL_NEB12_BANK, "c12-che-", 15)) },
      { section: "Section C: Mathematics", items: fromBank(nebBankByPrefix(ALL_NEB12_BANK, "c12-mat-", 15)) },
    ],
  },
  {
    examName: "NEB Class 12 Bio CS Acc Eco Board 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ जीवविज्ञान, कम्प्युटर, लेखा र अर्थशास्त्र बोर्ड नमुना — ३२ प्रश्न",
    titleEn: "NEB Class 12 Bio, CS, Accountancy & Economics Board Mock 1 (32 Questions)",
    subjectCode: "c12-biology",
    durationMin: 45,
    sections: [
      {
        section: "Section A: Biology",
        items: fromBank(WAVE37_NEB12_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-bio-"))),
      },
      {
        section: "Section B: Computer Science",
        items: fromBank(WAVE37_NEB12_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-comp-"))),
      },
      {
        section: "Section C: Accountancy",
        items: fromBank(WAVE37_NEB12_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-acc-"))),
      },
      {
        section: "Section D: Economics",
        items: fromBank(WAVE37_NEB12_QUESTIONS.filter((q) => q.nodeCode.startsWith("c12-eco-"))),
      },
    ],
  },
];

/** Publishes all 8 Wave 37 SEE & NEB full-length timed board mock papers. */
export async function seedWave37SeeNebFullMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedMockList(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    WAVE37_SEE_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    WAVE37_NEB11_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    WAVE37_NEB12_MOCKS,
    stats,
    existingTitles,
  );
}
