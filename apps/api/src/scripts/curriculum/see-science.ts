import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";
import { seedSeeScienceBio } from "./see-science-bio.js";
import { seedSeeScienceChem } from "./see-science-chem.js";
import { seedSeeSciencePhys } from "./see-science-phys.js";

export async function seedSeeScience(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const bio = await seedSeeScienceBio(content, people, nodes, stats, existingTitles);
  const phys = await seedSeeSciencePhys(content, people, nodes, stats, existingTitles);
  const chem = await seedSeeScienceChem(content, people, nodes, stats, existingTitles);
  return {
    mockItemIds: {
      mcq: [...bio.mockItemIds.mcq, ...phys.mockItemIds.mcq, ...chem.mockItemIds.mcq],
      saq: [...bio.mockItemIds.saq, ...phys.mockItemIds.saq, ...chem.mockItemIds.saq],
      laq: [...bio.mockItemIds.laq, ...phys.mockItemIds.laq, ...chem.mockItemIds.laq],
    },
  };
}
