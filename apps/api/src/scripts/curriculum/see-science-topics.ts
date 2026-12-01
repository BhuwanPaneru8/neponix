import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import { publishDigitalTopics, type SeedStats, type StaffPool } from "./helpers.js";
import { SEE_SCIENCE_TOPICS_BIO } from "./see-science-topics-bio.js";
import { SEE_SCIENCE_TOPICS_CHEM } from "./see-science-topics-chem.js";
import { SEE_SCIENCE_TOPICS_PHYS } from "./see-science-topics-phys.js";

/** Populates topic-by-topic bilingual SEE Science & Technology lessons, notes, examples, and practice across all 19 CDC units. */
export async function seedSeeScienceTopics(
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
    [...SEE_SCIENCE_TOPICS_BIO, ...SEE_SCIENCE_TOPICS_PHYS, ...SEE_SCIENCE_TOPICS_CHEM],
    stats,
    existingTitles,
  );
}
