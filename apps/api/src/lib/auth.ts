import type { StaffRole } from "@elearning/contracts";
import type { FastifyReply, FastifyRequest } from "fastify";
import { forbidden, unauthorized } from "./errors.js";

export type { StaffRole };

export interface AuthUser {
  id: string;
  roles: readonly StaffRole[];
}

/** Resolves the signed-in user for a request, or null. Implemented by the auth module (Better Auth). */
export interface AuthResolver {
  resolve(request: FastifyRequest): Promise<AuthUser | null>;
}

/** Deny-by-default resolver used until staff sign-in is wired up: every Studio request gets 401. */
export const denyAllAuth: AuthResolver = { resolve: async () => null };

declare module "fastify" {
  interface FastifyRequest {
    user?: AuthUser;
  }
}

/** Requires any signed-in user (learner or staff); throws 401 when unauthenticated. */
export function requireUser(auth: AuthResolver) {
  return async (request: FastifyRequest, _reply: FastifyReply): Promise<void> => {
    const user = await auth.resolve(request);
    if (!user) throw unauthorized();
    request.user = user;
  };
}

/** Requires a signed-in user holding at least one of the given staff roles. */
export function requireStaff(auth: AuthResolver, roles: readonly StaffRole[]) {
  return async (request: FastifyRequest, _reply: FastifyReply): Promise<void> => {
    const user = await auth.resolve(request);
    if (!user) throw unauthorized();
    if (!user.roles.some((r) => roles.includes(r))) throw forbidden();
    request.user = user;
  };
}

export const ANY_STAFF: readonly StaffRole[] = [
  "author",
  "reviewer",
  "teacher",
  "academic_admin",
  "support",
  "owner",
];
export const CURRICULUM_EDITORS: readonly StaffRole[] = ["academic_admin", "owner"];
export const SUPER_ADMINS: readonly StaffRole[] = ["owner"];
export const ADMINS: readonly StaffRole[] = ["academic_admin", "owner"];
/**
 * Platform-wide learner data (directory, company overview). Teachers are deliberately absent:
 * they see only learners who joined their own classrooms (D-057, charter Part E).
 */
export const LEARNER_VIEWERS: readonly StaffRole[] = ["owner", "academic_admin", "support"];
export const CREATOR_ROLES: readonly StaffRole[] = ["author", "teacher", "academic_admin", "owner"];
export const REVIEWER_ROLES: readonly StaffRole[] = ["reviewer", "teacher", "academic_admin", "owner"];
