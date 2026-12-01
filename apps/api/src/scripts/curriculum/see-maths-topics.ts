import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import { publishDigitalTopics, type SeedStats, type StaffPool } from "./helpers.js";
import { SEE_MATHS_TOPICS_PART1 } from "./see-maths-topics-1.js";
import { SEE_MATHS_TOPICS_PART2 } from "./see-maths-topics-2.js";

/** Populates topic-by-topic bilingual SEE Compulsory Mathematics lessons, notes, examples, and practice. */
export async function seedSeeMathsTopics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  curriculumId: string,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    curriculumId,
    nodes,
    [...SEE_MATHS_TOPICS_PART1, ...SEE_MATHS_TOPICS_PART2],
    stats,
    existingTitles,
  );
}
