import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { OPEN_ENTRANCE_BANK_TOPICS } from "./open-entrance-banks-lessons.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import { fromBank, fromTopics, seedMockList, type Wave36MockSpec } from "./wave36-full-mocks.js";
import {
  WAVE39_IOE_CEE_SET2_QUESTIONS,
  WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS,
} from "./wave39-entrance-set2-bank.js";

const ioeSet2ByNode = (nodeCode: string) =>
  fromBank(WAVE39_IOE_CEE_SET2_QUESTIONS.filter((q) => q.nodeCode === nodeCode));

const lokCmatByNode = (nodeCode: string) =>
  fromBank(WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS.filter((q) => q.nodeCode === nodeCode));

const topicLessonByNode = (parentCode: string) =>
  fromTopics(OPEN_ENTRANCE_BANK_TOPICS.filter((t) => t.parentCode === parentCode));

/**
 * 4 Zero-Overlap Entrance Set 2 Timed Mock Papers (`nepal-entrance-loksewa`):
 * IOE Set 2 (28Q), CEE Set 2 (29Q), Loksewa First Paper Set 2 (16Q), CMAT & CSIT Set 2 (16Q).
 */
export const WAVE39_ENTRANCE_SET2_MOCKS: readonly Wave36MockSpec[] = [
  {
    examName: "IOE BE Model Mock Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "IOE (BE इन्जिनियरिङ) नमुना प्रवेश परीक्षा — सेट २ (२८ प्रश्न)",
    titleEn: "IOE (BE Engineering) Model Mock Set 2 (28 Questions)",
    subjectCode: "ent-ioe-be",
    durationMin: 45,
    sections: [
      {
        section: "Section A: IOE Physics",
        items: [...ioeSet2ByNode("ent-ioe-physics"), ...topicLessonByNode("ent-ioe-physics")],
      },
      {
        section: "Section B: IOE Chemistry",
        items: [...ioeSet2ByNode("ent-ioe-chemistry"), ...topicLessonByNode("ent-ioe-chemistry")],
      },
      {
        section: "Section C: IOE Mathematics",
        items: [...ioeSet2ByNode("ent-ioe-maths"), ...topicLessonByNode("ent-ioe-maths")],
      },
      {
        section: "Section D: IOE English",
        items: [...ioeSet2ByNode("ent-ioe-english"), ...topicLessonByNode("ent-ioe-english")],
      },
    ],
  },
  {
    examName: "CEE Medical Model Mock Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "CEE (MBBS / मेडिकल) नमुना प्रवेश परीक्षा — सेट २ (२९ प्रश्न)",
    titleEn: "CEE (MBBS / Medical) Model Mock Set 2 (29 Questions)",
    subjectCode: "ent-cee-med",
    durationMin: 45,
    sections: [
      {
        section: "Section A: CEE Zoology",
        items: [...ioeSet2ByNode("ent-cee-zoology"), ...topicLessonByNode("ent-cee-zoology")],
      },
      {
        section: "Section B: CEE Botany",
        items: [...ioeSet2ByNode("ent-cee-botany"), ...topicLessonByNode("ent-cee-botany")],
      },
      {
        section: "Section C: CEE Physics",
        items: [...ioeSet2ByNode("ent-cee-physics"), ...topicLessonByNode("ent-cee-physics")],
      },
      {
        section: "Section D: CEE Chemistry",
        items: [...ioeSet2ByNode("ent-cee-chemistry"), ...topicLessonByNode("ent-cee-chemistry")],
      },
      {
        section: "Section E: CEE MAT",
        items: [...ioeSet2ByNode("ent-cee-mat"), ...topicLessonByNode("ent-cee-mat")],
      },
    ],
  },
  {
    examName: "Loksewa First Paper Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "लोकसेवा प्रथम पत्र (सामान्य ज्ञान र IQ) नमुना — सेट २ (१६ प्रश्न)",
    titleEn: "Loksewa First Paper (GK & IQ) Model Mock Set 2 (16 Questions)",
    subjectCode: "ent-loksewa",
    durationMin: 25,
    sections: [
      { section: "Section A: Nepal GK & Policy", items: lokCmatByNode("ent-lok-core") },
      { section: "Section B: IQ & Aptitude", items: lokCmatByNode("ent-iq-core") },
    ],
  },
  {
    examName: "CMAT & BSc CSIT Set 2 2026",
    examBody: "Neponix Open Assessment",
    titleNe: "CMAT र BSc CSIT प्रवेश नमुना परीक्षा — सेट २ (१६ प्रश्न)",
    titleEn: "CMAT & BSc CSIT Entrance Model Mock Set 2 (16 Questions)",
    subjectCode: "ent-cmat-csit",
    durationMin: 25,
    sections: [
      { section: "Section A: Quantitative", items: lokCmatByNode("ent-cmat-quant") },
      { section: "Section B: Verbal Ability", items: lokCmatByNode("ent-cmat-verbal") },
      { section: "Section C: Logic & GK", items: lokCmatByNode("ent-cmat-logic") },
    ],
  },
];

/** Publishes 4 zero-overlap Wave 39 Entrance Set 2 timed mock papers. */
export async function seedWave39EntranceSet2Mocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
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
    WAVE39_ENTRANCE_SET2_MOCKS,
    stats,
    existingTitles,
  );
}
