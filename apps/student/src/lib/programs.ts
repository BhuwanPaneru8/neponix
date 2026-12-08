/** Program names and order (D-130) live in the shared contracts, so search results match the site. */
export {
  type ProgramInfo,
  programInfo,
  programLabel,
  shortName,
  sortPrograms,
} from "@elearning/contracts/programs";

export const classPath = (code: string) => `/classes/${encodeURIComponent(code)}`;
