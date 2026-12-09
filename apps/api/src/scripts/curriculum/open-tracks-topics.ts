import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import { publishDigitalTopics, type SeedStats, type StaffPool } from "./helpers.js";
import { OPEN_ENGLISH_TOPICS } from "./open-english-topics.js";
import { OPEN_ENTRANCE_BANK_TOPICS } from "./open-entrance-banks-lessons.js";
import { OPEN_ENTRANCE_TOPICS } from "./open-entrance-topics.js";
import { OPEN_FOUNDATIONS_TOPICS } from "./open-foundations-topics.js";
import { OPEN_PROGRAMMING_TOPICS } from "./open-programming-topics.js";
import { ensureOpenLearningSyllabi, type OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import { WAVE7_BLE_TOPICS, WAVE7_ENTRANCE_LIFE_TOPICS, WAVE7_OFFICE_TOPICS } from "./open-wave7-expansion.js";
import { WAVE8_DEV_TOPICS, WAVE8_ENGLISH_TOPICS, WAVE8_LOKSEWA_IQ_TOPICS } from "./open-wave8-expansion.js";
import { WAVE9_CTEVT_CITIZEN_TOPICS, WAVE9_FOUNDATIONS_TOPICS } from "./open-wave9-expansion.js";

/**
 * Ensures the 4 universal open-learning programs (Foundations, English, Programming, Entrance & Life Skills)
 * and publishes all open-learning topic kits.
 */
export async function seedOpenLearningTracks(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<OpenLearningSyllabi> {
  const syllabi = await ensureOpenLearningSyllabi(academics, people.admin, stats);

  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.foundations.curriculumId,
    syllabi.foundations.nodes,
    OPEN_FOUNDATIONS_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.english.curriculumId,
    syllabi.english.nodes,
    OPEN_ENGLISH_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.programming.curriculumId,
    syllabi.programming.nodes,
    OPEN_PROGRAMMING_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.entrance.curriculumId,
    syllabi.entrance.nodes,
    OPEN_ENTRANCE_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.foundations.curriculumId,
    syllabi.foundations.nodes,
    WAVE7_BLE_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.programming.curriculumId,
    syllabi.programming.nodes,
    WAVE7_OFFICE_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.entrance.curriculumId,
    syllabi.entrance.nodes,
    WAVE7_ENTRANCE_LIFE_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.entrance.curriculumId,
    syllabi.entrance.nodes,
    WAVE8_LOKSEWA_IQ_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.programming.curriculumId,
    syllabi.programming.nodes,
    WAVE8_DEV_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.english.curriculumId,
    syllabi.english.nodes,
    WAVE8_ENGLISH_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.foundations.curriculumId,
    syllabi.foundations.nodes,
    WAVE9_FOUNDATIONS_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.entrance.curriculumId,
    syllabi.entrance.nodes,
    WAVE9_CTEVT_CITIZEN_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.entrance.curriculumId,
    syllabi.entrance.nodes,
    OPEN_ENTRANCE_BANK_TOPICS,
    stats,
    existingTitles,
  );
  return syllabi;
}
