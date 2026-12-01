import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import { publishDigitalTopics, type SeedStats, type StaffPool } from "./helpers.js";
import { OPEN_ENGLISH_TOPICS } from "./open-english-topics.js";
import { OPEN_ENTRANCE_TOPICS } from "./open-entrance-topics.js";
import { OPEN_FOUNDATIONS_TOPICS } from "./open-foundations-topics.js";
import { OPEN_PROGRAMMING_TOPICS } from "./open-programming-topics.js";
import { ensureOpenLearningSyllabi } from "./open-tracks-syllabus.js";

/**
 * Ensures the 4 universal open-learning programs (Foundations, English, Programming, Entrance & Life Skills)
 * and publishes all 62 bilingual topic kits (248 structured digital items).
 */
export async function seedOpenLearningTracks(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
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
}
