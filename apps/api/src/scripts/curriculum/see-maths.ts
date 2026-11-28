import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type MathsSeedOutput, seedSeeMathsPart1 } from "./see-maths-part1.js";
import { seedSeeMathsPart2 } from "./see-maths-part2.js";

export type { MathsSeedOutput };

export async function seedSeeMaths(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const part1 = await seedSeeMathsPart1(content, people, nodes, stats, existingTitles);
  const part2 = await seedSeeMathsPart2(content, people, nodes, stats, existingTitles);
  return {
    mockItemIds: {
      mcq: [...part1.mockItemIds.mcq, ...part2.mockItemIds.mcq],
      saq: [...part1.mockItemIds.saq, ...part2.mockItemIds.saq],
      laq: [...part1.mockItemIds.laq, ...part2.mockItemIds.laq],
    },
  };
}
