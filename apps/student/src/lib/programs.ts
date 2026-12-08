/** Program names and order (D-130) live in the shared contracts, so search results match the site. */
import { programInfo, sortPrograms } from "@elearning/contracts/programs";

export {
  type ProgramInfo,
  programInfo,
  programLabel,
  shortName,
  sortPrograms,
  syllabusLabel,
} from "@elearning/contracts/programs";

export const classPath = (code: string) => `/classes/${encodeURIComponent(code)}`;

/** Class 10, 11 and 12 first, the way students count; then every other program in its usual order (D-133). */
export function mainClassesFirst<T extends { code: string; nameEn: string }>(programs: readonly T[]): T[] {
  const sorted = sortPrograms(programs);
  const main = sorted.filter((p) => programInfo(p).main);
  main.sort((a, b) => programInfo(a).name.localeCompare(programInfo(b).name, "en", { numeric: true }));
  return [...main, ...sorted.filter((p) => !programInfo(p).main)];
}
