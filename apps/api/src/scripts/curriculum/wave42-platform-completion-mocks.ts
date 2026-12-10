import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import { SEE_HPE_POP_TOPICS } from "./see-hpe-pop-topics.js";
import type { SeeSyllabusResult } from "./see-syllabus.js";
import { fromBank, fromTopics, seedMockList, type Wave36MockSpec } from "./wave36-full-mocks.js";
import {
  WAVE42_BACHELOR_QUESTIONS,
  WAVE42_ENGLISH_QUESTIONS,
  WAVE42_FOUNDATIONS_QUESTIONS,
  WAVE42_PRIMARY_QUESTIONS,
  WAVE42_PROGRAMMING_QUESTIONS,
  WAVE42_SEE_HPE_POP_QUESTIONS,
} from "./wave42-platform-completion-bank.js";

const hpeTopics = SEE_HPE_POP_TOPICS.filter((t) => t.parentCode.startsWith("hpe-"));
const popTopics = SEE_HPE_POP_TOPICS.filter((t) => t.parentCode.startsWith("pop-"));

/** 3 SEE Grade 10 Health & Population timed mocks (14Q, 14Q, 28Q). */
export const WAVE42_SEE_HPE_POP_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "SEE Health & Physical Ed Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE स्वास्थ्य तथा शारीरिक शिक्षा नमुना परीक्षा (१४ प्रश्न)",
    titleEn: "SEE Health & Physical Education Model Mock 1 (14 Questions)",
    subjectCode: "health-physical-education",
    durationMin: 25,
    sections: [
      {
        section: "Section A: Fitness & Nutrition",
        items: [
          ...fromBank(
            WAVE42_SEE_HPE_POP_QUESTIONS.filter(
              (q) => q.nodeCode === "hpe-01-body-fitness" || q.nodeCode === "hpe-02-nutrition-diseases",
            ),
          ),
          ...fromTopics(
            hpeTopics.filter(
              (t) => t.parentCode === "hpe-01-body-fitness" || t.parentCode === "hpe-02-nutrition-diseases",
            ),
          ),
        ],
      },
      {
        section: "Section B: First Aid & Sports",
        items: [
          ...fromBank(
            WAVE42_SEE_HPE_POP_QUESTIONS.filter(
              (q) => q.nodeCode === "hpe-03-first-aid-safety" || q.nodeCode === "hpe-04-sports-yoga",
            ),
          ),
          ...fromTopics(
            hpeTopics.filter(
              (t) => t.parentCode === "hpe-03-first-aid-safety" || t.parentCode === "hpe-04-sports-yoga",
            ),
          ),
        ],
      },
    ],
  },
  {
    examName: "SEE Population Education Model 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE जनसङ्ख्या शिक्षा नमुना परीक्षा (१४ प्रश्न)",
    titleEn: "SEE Population Education Model Mock 1 (14 Questions)",
    subjectCode: "population-education",
    durationMin: 25,
    sections: [
      {
        section: "Section A: Demography & Env.",
        items: [
          ...fromBank(
            WAVE42_SEE_HPE_POP_QUESTIONS.filter(
              (q) =>
                q.nodeCode === "pop-01-demography-indicators" ||
                q.nodeCode === "pop-02-population-environment",
            ),
          ),
          ...fromTopics(
            popTopics.filter(
              (t) =>
                t.parentCode === "pop-01-demography-indicators" ||
                t.parentCode === "pop-02-population-environment",
            ),
          ),
        ],
      },
      {
        section: "Section B: Health & Management",
        items: [
          ...fromBank(
            WAVE42_SEE_HPE_POP_QUESTIONS.filter(
              (q) =>
                q.nodeCode === "pop-03-reproductive-health" || q.nodeCode === "pop-04-population-management",
            ),
          ),
          ...fromTopics(
            popTopics.filter(
              (t) =>
                t.parentCode === "pop-03-reproductive-health" ||
                t.parentCode === "pop-04-population-management",
            ),
          ),
        ],
      },
    ],
  },
  {
    examName: "SEE HPE & Population Combined 2026",
    examBody: "NEB / SEE Assessment",
    titleNe: "SEE स्वास्थ्य, शारीरिक तथा जनसङ्ख्या संयुक्त नमुना परीक्षा (२८ प्रश्न)",
    titleEn: "SEE Health & Population Combined Model Mock (28 Questions)",
    subjectCode: "health-physical-education",
    durationMin: 40,
    sections: [
      {
        section: "Section A: Health & Phys Ed",
        items: [
          ...fromBank(WAVE42_SEE_HPE_POP_QUESTIONS.filter((q) => q.nodeCode.startsWith("hpe-"))),
          ...fromTopics(hpeTopics),
        ],
      },
      {
        section: "Section B: Population Ed",
        items: [
          ...fromBank(WAVE42_SEE_HPE_POP_QUESTIONS.filter((q) => q.nodeCode.startsWith("pop-"))),
          ...fromTopics(popTopics),
        ],
      },
    ],
  },
];

/** Primary Basic School Set 2 mock (16Q / 25m). */
export const WAVE42_PRIMARY_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "Primary Basic All-Subjects Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "प्राथमिक तथा आधारभूत (कक्षा १–५) सम्पूर्ण विषय नमुना — सेट २ (१६ प्रश्न)",
    titleEn: "Primary Basic All-Subjects Model Mock Set 2 (16 Questions)",
    subjectCode: "pri-math",
    durationMin: 25,
    sections: [
      {
        section: "Section A: Primary Maths",
        items: fromBank(WAVE42_PRIMARY_QUESTIONS.filter((q) => q.nodeCode === "pri-math-core")),
      },
      {
        section: "Section B: Primary Science",
        items: fromBank(WAVE42_PRIMARY_QUESTIONS.filter((q) => q.nodeCode === "pri-science-core")),
      },
      {
        section: "Section C: English & Nepali",
        items: fromBank(
          WAVE42_PRIMARY_QUESTIONS.filter(
            (q) => q.nodeCode === "pri-english-core" || q.nodeCode === "pri-nepali-social-core",
          ),
        ),
      },
    ],
  },
];

/** Foundations & BLE Readiness Set 2 mock (16Q / 25m). */
export const WAVE42_FOUNDATIONS_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "Foundations & BLE Mastery Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "आधारभूत गणित, विज्ञान र BLE तयारी नमुना — सेट २ (१६ प्रश्न)",
    titleEn: "Foundations & BLE Mastery Model Mock Set 2 (16 Questions)",
    subjectCode: "fnd-ble",
    durationMin: 25,
    sections: [
      {
        section: "Section A: Foundation Maths",
        items: fromBank(WAVE42_FOUNDATIONS_QUESTIONS.filter((q) => q.nodeCode.startsWith("fnd-math-"))),
      },
      {
        section: "Section B: Foundation Science",
        items: fromBank(WAVE42_FOUNDATIONS_QUESTIONS.filter((q) => q.nodeCode.startsWith("fnd-sci-"))),
      },
      {
        section: "Section C: BLE Core Readiness",
        items: fromBank(WAVE42_FOUNDATIONS_QUESTIONS.filter((q) => q.nodeCode === "fnd-ble-core")),
      },
    ],
  },
];

/** English Communication Pro Set 2 mock (16Q / 25m). */
export const WAVE42_ENGLISH_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "English Communication Pro Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "व्यावहारिक अङ्ग्रेजी व्याकरण, लेखन र संवाद नमुना — सेट २ (१६ प्रश्न)",
    titleEn: "English Grammar, Academic Writing & Speaking Set 2 (16 Questions)",
    subjectCode: "eng-grammar",
    durationMin: 25,
    sections: [
      {
        section: "Section A: Grammar Mastery",
        items: fromBank(WAVE42_ENGLISH_QUESTIONS.filter((q) => q.nodeCode.startsWith("eng-g-"))),
      },
      {
        section: "Section B: Academic & Speaking",
        items: fromBank(WAVE42_ENGLISH_QUESTIONS.filter((q) => q.nodeCode.startsWith("eng-w-"))),
      },
    ],
  },
];

/** Programming & Digital Pro Set 2 mock (16Q / 25m). */
export const WAVE42_PROGRAMMING_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "Programming & Digital Pro Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "Python, Web, Git/SQL र Office सीप नमुना — सेट २ (१६ प्रश्न)",
    titleEn: "Python, Web, Git/SQL & Office Productivity Set 2 (16 Questions)",
    subjectCode: "prog-python",
    durationMin: 25,
    sections: [
      {
        section: "Section A: Python & Web Tech",
        items: fromBank(
          WAVE42_PROGRAMMING_QUESTIONS.filter(
            (q) => q.nodeCode.startsWith("prog-py-") || q.nodeCode === "prog-web-core",
          ),
        ),
      },
      {
        section: "Section B: Dev & Office Tools",
        items: fromBank(
          WAVE42_PROGRAMMING_QUESTIONS.filter(
            (q) => q.nodeCode === "prog-core-dev" || q.nodeCode === "prog-office-core",
          ),
        ),
      },
    ],
  },
];

/** Bachelor & Career Pro Set 2 mock (16Q / 25m). */
export const WAVE42_BACHELOR_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "Bachelor & Career Pro Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "स्नातक CS, व्यवस्थापन र करियर तयारी नमुना — सेट २ (१६ प्रश्न)",
    titleEn: "Bachelor CS, Management Finance & Career Set 2 (16 Questions)",
    subjectCode: "bac-cs",
    durationMin: 25,
    sections: [
      {
        section: "Section A: CS & Software Eng",
        items: fromBank(WAVE42_BACHELOR_QUESTIONS.filter((q) => q.nodeCode === "bac-cs-core")),
      },
      {
        section: "Section B: Finance & Mgmt",
        items: fromBank(WAVE42_BACHELOR_QUESTIONS.filter((q) => q.nodeCode === "bac-mgmt-core")),
      },
      {
        section: "Section C: Career & Research",
        items: fromBank(WAVE42_BACHELOR_QUESTIONS.filter((q) => q.nodeCode === "bac-career-core")),
      },
    ],
  },
];

/** Publishes all 8 Wave 42 platform-completion timed mocks (100 -> 108 live mocks). */
export async function seedWave42PlatformCompletionMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  primaryTrack: { curriculumId: string; nodes: Map<string, string>; programId: string },
  openSyllabi: OpenLearningSyllabi,
  bachelorTrack: { curriculumId: string; nodes: Map<string, string>; programId: string },
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedMockList(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    WAVE42_SEE_HPE_POP_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    primaryTrack.programId,
    primaryTrack.nodes,
    WAVE42_PRIMARY_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    openSyllabi.foundations.programId,
    openSyllabi.foundations.nodes,
    WAVE42_FOUNDATIONS_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    openSyllabi.english.programId,
    openSyllabi.english.nodes,
    WAVE42_ENGLISH_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    openSyllabi.programming.programId,
    openSyllabi.programming.nodes,
    WAVE42_PROGRAMMING_MOCKS,
    stats,
    existingTitles,
  );
  await seedMockList(
    academics,
    assessment,
    people,
    bachelorTrack.programId,
    bachelorTrack.nodes,
    WAVE42_BACHELOR_MOCKS,
    stats,
    existingTitles,
  );
}
