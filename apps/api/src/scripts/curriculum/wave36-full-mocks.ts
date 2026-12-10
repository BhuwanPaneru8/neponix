import type { ReplaceSpecGrid } from "@elearning/contracts";
import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { DigitalTopicSpec, SeedStats, StaffPool } from "./helpers.js";
import { NEB11_BUSINESS_TOPICS } from "./neb11-business-topics.js";
import { NEB11_SOCIAL_TOPICS } from "./neb11-social-topics.js";
import { NEB12_BUSINESS_TOPICS } from "./neb12-business-topics.js";
import { NEB12_SOCIAL_TOPICS } from "./neb12-social-topics.js";
import { OPEN_ENTRANCE_BANK_TOPICS } from "./open-entrance-banks-lessons.js";
import { OPEN_ENTRANCE_TOPICS } from "./open-entrance-topics.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import { WAVE7_ENTRANCE_LIFE_TOPICS } from "./open-wave7-expansion.js";
import { WAVE8_LOKSEWA_IQ_TOPICS } from "./open-wave8-expansion.js";
import type { BankQuestionSpec } from "./question-bank-helper.js";
import type { SeeSyllabusResult } from "./see-syllabus.js";
import { OPEN_ENTRANCE_WAVE14_TOPICS } from "./wave14-complete-coverage.js";
import { OPEN_IQ_WAVE16_TOPICS } from "./wave16-see-iq-csit.js";
import { ENTRANCE_WAVE20_TOPICS } from "./wave20-milestone-550.js";
import { ENTRANCE_WAVE23_TOPICS } from "./wave23-launch-600.js";
import { WAVE25_ENTRANCE_QUESTIONS } from "./wave25-entrance-question-bank.js";
import { WAVE28_ENTRANCE_DEEP_QUESTIONS } from "./wave28-entrance-deep-bank.js";
import { WAVE31_ENTRANCE_MASTERY_QUESTIONS } from "./wave31-entrance-mastery-bank.js";
import { WAVE32_ENTRANCE_CAPSTONE_QUESTIONS } from "./wave32-master-capstone-bank.js";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "./wave34-entrance-hard-bank.js";

/** Individual question entry assembled into a Wave 36 timed mock paper. */
export interface Wave36MockItem {
  title: string;
  questionType: "mcq" | "numeric";
  marks: number;
}

/** Section grouping within a timed Wave 36 mock paper (`section.length <= 32`). */
export interface Wave36MockSection {
  section: string;
  items: readonly Wave36MockItem[];
}

/** Specification of a standalone timed mock exam (dedicated exam spec grid + published paper). */
export interface Wave36MockSpec {
  examName: string;
  examBody: string;
  titleNe: string;
  titleEn: string;
  subjectCode: string;
  durationMin: number;
  sections: readonly Wave36MockSection[];
}

export const fromBank = (questions: readonly BankQuestionSpec[]): Wave36MockItem[] =>
  questions.map((q) => ({ title: q.title, questionType: "mcq", marks: q.marks }));

export const fromTopics = (topics: readonly DigitalTopicSpec[]): Wave36MockItem[] =>
  topics.map((t) => ({
    title: `${t.prefix} — Practice`,
    questionType: t.practice.questionType,
    marks: t.practice.marks ?? (t.practice.questionType === "mcq" ? 1 : 2),
  }));

export function pickUniqueTopics(
  topics: readonly DigitalTopicSpec[],
  parentCode: string,
  limit: number,
): DigitalTopicSpec[] {
  const seen = new Set<string>();
  const picked: DigitalTopicSpec[] = [];
  for (const topic of topics) {
    if (topic.parentCode !== parentCode) continue;
    const title = `${topic.prefix} — Practice`;
    if (seen.has(title)) continue;
    seen.add(title);
    picked.push(topic);
    if (picked.length === limit) break;
  }
  return picked;
}

const ALL_ENTRANCE_BANK: readonly BankQuestionSpec[] = [
  ...WAVE25_ENTRANCE_QUESTIONS,
  ...WAVE28_ENTRANCE_DEEP_QUESTIONS,
  ...WAVE31_ENTRANCE_MASTERY_QUESTIONS,
  ...WAVE32_ENTRANCE_CAPSTONE_QUESTIONS,
  ...WAVE34_ENTRANCE_HARD_QUESTIONS,
];

const ALL_ENTRANCE_LOK_IQ_TOPICS: readonly DigitalTopicSpec[] = [
  ...OPEN_ENTRANCE_TOPICS,
  ...WAVE7_ENTRANCE_LIFE_TOPICS,
  ...WAVE8_LOKSEWA_IQ_TOPICS,
  ...OPEN_ENTRANCE_WAVE14_TOPICS,
  ...OPEN_IQ_WAVE16_TOPICS,
  ...ENTRANCE_WAVE20_TOPICS,
  ...ENTRANCE_WAVE23_TOPICS,
];

const bankByNode = (nodeCode: string): Wave36MockItem[] =>
  fromBank(ALL_ENTRANCE_BANK.filter((q) => q.nodeCode === nodeCode));

const openBankTopicsByNode = (parentCode: string): Wave36MockItem[] =>
  fromTopics(OPEN_ENTRANCE_BANK_TOPICS.filter((t) => t.parentCode === parentCode));

/** 4 full-length Nepal Entrance & Loksewa model mock papers (IOE 70Q, CEE 70Q, Loksewa 50Q, CMAT 37Q). */
export const WAVE36_ENTRANCE_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "IOE BE Full-Length Model Exam 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "IOE (BE इन्जिनियरिङ) पूर्ण–लम्बाइ नमुना परीक्षा — सेट १ (७० प्रश्न)",
    titleEn: "IOE (BE Engineering) Full-Length Model Mock Set 1 (70 Questions)",
    subjectCode: "ent-ioe-be",
    durationMin: 90,
    sections: [
      { section: "Section A: IOE Physics", items: bankByNode("ent-ioe-physics") },
      { section: "Section B: IOE Chemistry", items: bankByNode("ent-ioe-chemistry") },
      { section: "Section C: IOE Mathematics", items: bankByNode("ent-ioe-maths") },
      { section: "Section D: IOE English", items: bankByNode("ent-ioe-english") },
    ],
  },
  {
    examName: "CEE Medical Full-Length Model Exam 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "CEE (MBBS / मेडिकल) पूर्ण–लम्बाइ नमुना परीक्षा — सेट १ (७० प्रश्न)",
    titleEn: "CEE (MBBS / Medical) Full-Length Model Mock Set 1 (70 Questions)",
    subjectCode: "ent-cee-med",
    durationMin: 90,
    sections: [
      { section: "Section A: CEE Zoology", items: bankByNode("ent-cee-zoology") },
      { section: "Section B: CEE Botany", items: bankByNode("ent-cee-botany") },
      { section: "Section C: CEE Physics", items: bankByNode("ent-cee-physics") },
      { section: "Section D: CEE Chemistry", items: bankByNode("ent-cee-chemistry") },
      { section: "Section E: CEE MAT", items: bankByNode("ent-cee-mat") },
    ],
  },
  {
    examName: "Loksewa First Paper Full Model Exam 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "लोकसेवा प्रथम पत्र (सामान्य ज्ञान र IQ) पूर्ण नमुना सेट १ (५० प्रश्न)",
    titleEn: "Loksewa First Paper (GK & IQ) Full Model Mock Set 1 (50 Questions)",
    subjectCode: "ent-loksewa",
    durationMin: 45,
    sections: [
      {
        section: "Section A: Nepal GK & Policy",
        items: [
          ...bankByNode("ent-lok-core"),
          ...fromTopics(pickUniqueTopics(ALL_ENTRANCE_LOK_IQ_TOPICS, "ent-lok-core", 8)),
        ],
      },
      {
        section: "Section B: IQ & Aptitude",
        items: [
          ...bankByNode("ent-iq-core"),
          ...fromTopics(pickUniqueTopics(ALL_ENTRANCE_LOK_IQ_TOPICS, "ent-iq-core", 8)),
        ],
      },
    ],
  },
  {
    examName: "CMAT & BSc CSIT Full Model Exam 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "CMAT र BSc CSIT पूर्ण नमुना प्रवेश परीक्षा — सेट १ (३७ प्रश्न)",
    titleEn: "CMAT & BSc CSIT Full Model Mock Set 1 (37 Questions)",
    subjectCode: "ent-cmat-csit",
    durationMin: 45,
    sections: [
      {
        section: "Section A: Quantitative",
        items: [...bankByNode("ent-cmat-quant"), ...openBankTopicsByNode("ent-cmat-quant")],
      },
      {
        section: "Section B: Verbal Ability",
        items: [...bankByNode("ent-cmat-verbal"), ...openBankTopicsByNode("ent-cmat-verbal")],
      },
      {
        section: "Section C: Logic & GK",
        items: [...bankByNode("ent-cmat-logic"), ...openBankTopicsByNode("ent-cmat-logic")],
      },
    ],
  },
];

/** NEB Class 11 Business Studies & Social Studies unit-coverage practice mocks. */
export const WAVE36_NEB11_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 11 Business Studies Model 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ व्यावसायिक अध्ययन (एकाइ १–१२) — नमुना सेट १",
    titleEn: "NEB Class 11 Business Studies — Practice Mock 1",
    subjectCode: "c11-business",
    durationMin: 25,
    sections: [{ section: "Business Studies Units 1-12", items: fromTopics(NEB11_BUSINESS_TOPICS) }],
  },
  {
    examName: "NEB Class 11 Social Studies Model 2026",
    examBody: "NEB Grade 11 Assessment",
    titleNe: "NEB कक्षा ११ सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा (एकाइ १–१३) — नमुना सेट १",
    titleEn: "NEB Class 11 Social Studies & Life Skills — Practice Mock 1",
    subjectCode: "c11-social",
    durationMin: 25,
    sections: [{ section: "Social Studies Units 1-13", items: fromTopics(NEB11_SOCIAL_TOPICS) }],
  },
];

/** NEB Class 12 Business Studies & Social Studies unit-coverage board practice mocks. */
export const WAVE36_NEB12_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "NEB Class 12 Business Studies Board 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ व्यावसायिक अध्ययन (एकाइ १–१३) — बोर्ड नमुना सेट १",
    titleEn: "NEB Class 12 Business Studies — Board Practice Mock 1",
    subjectCode: "c12-business",
    durationMin: 25,
    sections: [{ section: "Business Studies Units 1-13", items: fromTopics(NEB12_BUSINESS_TOPICS) }],
  },
  {
    examName: "NEB Class 12 Social Studies Board 2026",
    examBody: "NEB Grade 12 Assessment",
    titleNe: "NEB कक्षा १२ सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा (एकाइ १–१२) — बोर्ड नमुना सेट १",
    titleEn: "NEB Class 12 Social Studies & Life Skills — Board Practice Mock 1",
    subjectCode: "c12-social",
    durationMin: 25,
    sections: [{ section: "Social Studies Units 1-12", items: fromTopics(NEB12_SOCIAL_TOPICS) }],
  },
];

function buildSpecRows(subjectNodeId: string, items: readonly Wave36MockItem[]): ReplaceSpecGrid["rows"] {
  const buckets = new Map<string, { itemType: "mcq" | "numeric"; marksEach: number; itemCount: number }>();
  for (const item of items) {
    const key = `${item.questionType}:${item.marks}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.itemCount += 1;
    } else {
      buckets.set(key, { itemType: item.questionType, marksEach: item.marks, itemCount: 1 });
    }
  }
  return Array.from(buckets.values()).map((b) => ({
    subjectNodeId,
    areaNodeId: null,
    itemType: b.itemType,
    itemCount: b.itemCount,
    marksEach: b.marksEach,
  }));
}

export async function seedMockList(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  programId: string,
  nodes: Map<string, string>,
  specs: readonly Wave36MockSpec[],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const exams = await academics.listExams(programId);

  for (const spec of specs) {
    const subjectNodeId = nodes.get(spec.subjectCode);
    if (!subjectNodeId) {
      throw new Error(`Missing Wave 36 mock subject node "${spec.subjectCode}" for "${spec.titleEn}"`);
    }

    let exam = exams.find((e) => e.name === spec.examName);
    if (!exam) {
      exam = await academics.createExam(people.admin.id, programId, {
        body: spec.examBody,
        name: spec.examName,
        validFrom: "2026-01-01",
        validTo: null,
      });
      exams.push(exam);
    }

    const existingMocks = await assessment.listMocks(exam.id);
    if (existingMocks.some((m) => m.titleEn === spec.titleEn && m.state === "published")) {
      stats.mocksSkipped += 1;
      continue;
    }

    const seenIds = new Set<string>();
    const uniqueItems: Wave36MockItem[] = [];
    const flatItems: { itemId: string; section: string; position: number }[] = [];
    let pos = 0;

    for (const sec of spec.sections) {
      for (const item of sec.items) {
        const itemId = existingTitles.get(item.title);
        if (!itemId) {
          throw new Error(`Missing Wave 36 mock item "${item.title}" for "${spec.titleEn}"`);
        }
        if (seenIds.has(itemId)) continue;
        seenIds.add(itemId);
        uniqueItems.push(item);
        flatItems.push({ itemId, section: sec.section, position: pos++ });
      }
    }

    await academics.replaceSpecGrid(people.admin.id, exam.id, {
      rows: buildSpecRows(subjectNodeId, uniqueItems),
    });

    const draft = await assessment.createMock(people.admin, {
      examId: exam.id,
      subjectNodeId,
      titleNe: spec.titleNe,
      titleEn: spec.titleEn,
      durationMin: spec.durationMin,
    });
    await assessment.replaceItems(people.admin, draft.id, { items: flatItems });
    await assessment.publishMock(people.admin, draft.id);
    stats.mocksCreated += 1;
  }
}

/** Publishes 8 timed Wave 36 mock papers (4 full-length Entrance/Loksewa + 4 NEB Business/Social mocks). */
export async function seedWave36FullMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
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
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    WAVE36_ENTRANCE_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    WAVE36_NEB11_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    WAVE36_NEB12_MOCKS,
    stats,
    existingTitles,
  );
}
