import type { StaffMember } from "@elearning/contracts";
import type { Database } from "../../db/client.js";
import { identityRepo } from "./repo.js";

export interface UserRef {
  id: string;
  name: string;
  email: string;
}

/** Identity module API for other modules: who people are, without touching identity tables. */
export function createIdentityService(db: Database) {
  return {
    staffDirectory: (): Promise<StaffMember[]> => identityRepo.staffDirectory(db.orm),
    usersByIds: (ids: readonly string[]): Promise<UserRef[]> => identityRepo.usersByIds(db.orm, ids),
  };
}

export type IdentityService = ReturnType<typeof createIdentityService>;
