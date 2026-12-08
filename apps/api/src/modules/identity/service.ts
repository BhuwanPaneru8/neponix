import { randomBytes } from "node:crypto";
import {
  type AccountExport,
  type AdminStaffQuery,
  type AdminStaffRecord,
  type ConsentRecord,
  type ConsentStatus,
  type CreateStaffAccountRequest,
  type CreateStaffAccountResponse,
  type LearnerListResponse,
  type LearnerProfile,
  type LearnerQuery,
  needsParentalConsent,
  type RecordConsentRequest,
  type ResetStaffPasswordResponse,
  type StaffMember,
  type StaffRole,
  type StudentClassroom,
  type StudioRegisterRequest,
  type StudioRegisterResponse,
  type SyncPullResponse,
  type UpdateLearnerProfileRequest,
} from "@elearning/contracts";
import { hashPassword } from "better-auth/crypto";
import { and, eq, sql } from "drizzle-orm";
import type { Database, Tx } from "../../db/client.js";
import { accounts, staffRoles, users } from "../../db/schema/index.js";
import type { AuthUser } from "../../lib/auth.js";
import { AppError, badRequest, conflict, forbidden, notFound } from "../../lib/errors.js";
import { normalizeNepalMobile } from "../../lib/mailer.js";
import { recordAudit } from "../ops/audit.js";
import { identityRepo } from "./repo.js";

export interface UserRef {
  id: string;
  name: string;
  email: string;
}

const isElevatedRole = (role: StaffRole): boolean => role === "owner" || role === "academic_admin";

function assertCanManageStaffTarget(
  actor: AuthUser,
  currentRoles: readonly StaffRole[],
  nextRoles: readonly StaffRole[] = [],
): void {
  if (actor.roles.includes("owner")) return;
  if (currentRoles.some(isElevatedRole) || nextRoles.some(isElevatedRole)) {
    throw forbidden();
  }
}

async function fetchAdminStaffInTx(tx: Tx, userId: string): Promise<AdminStaffRecord> {
  const rows = await tx
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      suspendedAt: users.suspendedAt,
      suspendedReason: users.suspendedReason,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.id, userId));
  const u = rows[0];
  if (!u) throw notFound("Staff account");
  const roles = await identityRepo.rolesOf(tx, userId);
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    roles,
    suspendedAt: u.suspendedAt ? u.suspendedAt.toISOString() : null,
    suspendedReason: u.suspendedReason,
    activeSessions: 0,
    createdAt: u.createdAt.toISOString(),
    lastSignInAt: null,
  };
}

/** Identity module API for other modules: who people are, without touching identity tables. */
export function createIdentityService(db: Database) {
  return {
    findUser: (id: string) => identityRepo.findUser(db.orm, id),
    staffDirectory: (): Promise<StaffMember[]> => identityRepo.staffDirectory(db.orm),
    usersByIds: (ids: readonly string[]): Promise<UserRef[]> => identityRepo.usersByIds(db.orm, ids),

    // ── Enterprise Staff Lifecycle & RBAC Governance ─────────────────────────

    listAdminStaff: (query: AdminStaffQuery): Promise<AdminStaffRecord[]> =>
      identityRepo.listAdminStaff(db.orm, query),

    async registerStudioAccount(input: StudioRegisterRequest): Promise<StudioRegisterResponse> {
      const email = input.email.trim().toLowerCase();
      const name = input.name.trim();
      const passwordHash = await hashPassword(input.password);

      return db.orm.transaction(async (tx) => {
        const [existing] = await tx
          .select({ id: users.id })
          .from(users)
          .where(sql`lower(${users.email}) = ${email}`);
        if (existing) {
          throw conflict("email_exists", "An account with this email already exists");
        }

        const [created] = await tx
          .insert(users)
          .values({ email, name, emailVerified: true })
          .returning({ id: users.id, name: users.name, email: users.email });
        if (!created) throw new Error("user insert returned no row");

        await tx.insert(accounts).values({
          userId: created.id,
          accountId: created.id,
          providerId: "credential",
          password: passwordHash,
        });

        await tx.insert(staffRoles).values({ userId: created.id, role: input.role, grantedBy: null });

        await recordAudit(tx, {
          actorUserId: created.id,
          action: "staff.self_registered",
          targetType: "user",
          targetId: created.id,
          metadata: { email, role: input.role },
        });

        return { id: created.id, name: created.name, email: created.email, roles: [input.role] };
      });
    },

    async createStaffAccount(
      actor: AuthUser,
      input: CreateStaffAccountRequest,
    ): Promise<CreateStaffAccountResponse> {
      const roles = [...new Set(input.roles)];
      assertCanManageStaffTarget(actor, [], roles);

      const email = input.email.trim().toLowerCase();
      const plainPassword = input.password ?? randomBytes(18).toString("base64url");
      const generatedPassword = input.password === undefined ? plainPassword : undefined;
      const passwordHash = await hashPassword(plainPassword);

      return db.orm.transaction(async (tx) => {
        const [existing] = await tx
          .select({ id: users.id })
          .from(users)
          .where(sql`lower(${users.email}) = ${email}`);
        if (existing) {
          throw conflict("email_exists", "An account with this email already exists");
        }

        const [created] = await tx
          .insert(users)
          .values({ email, name: input.name.trim(), emailVerified: true })
          .returning({
            id: users.id,
            name: users.name,
            email: users.email,
            suspendedAt: users.suspendedAt,
            suspendedReason: users.suspendedReason,
            createdAt: users.createdAt,
          });
        if (!created) throw new Error("user insert returned no row");

        await tx.insert(accounts).values({
          userId: created.id,
          accountId: created.id,
          providerId: "credential",
          password: passwordHash,
        });

        await tx
          .insert(staffRoles)
          .values(roles.map((role) => ({ userId: created.id, role, grantedBy: actor.id })));

        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "staff.created",
          targetType: "user",
          targetId: created.id,
          metadata: { email, roles },
        });

        const staff: AdminStaffRecord = {
          id: created.id,
          name: created.name,
          email: created.email,
          roles,
          suspendedAt: null,
          suspendedReason: null,
          activeSessions: 0,
          createdAt: created.createdAt.toISOString(),
          lastSignInAt: null,
        };

        return {
          staff,
          ...(generatedPassword !== undefined ? { generatedPassword } : {}),
        };
      });
    },

    async updateStaffRoles(
      actor: AuthUser,
      targetUserId: string,
      nextRolesInput: readonly StaffRole[],
    ): Promise<AdminStaffRecord> {
      const nextRoles = [...new Set(nextRolesInput)];
      if (nextRoles.length === 0) throw badRequest("roles_required", "Select at least one role");

      await db.orm.transaction(async (tx) => {
        const currentRoles = await identityRepo.rolesOf(tx, targetUserId);
        if (currentRoles.length === 0) throw notFound("Staff account");

        assertCanManageStaffTarget(actor, currentRoles, nextRoles);

        const removingOwner = currentRoles.includes("owner") && !nextRoles.includes("owner");
        if (removingOwner) {
          const otherOwners = await identityRepo.countOtherActiveOwners(tx, targetUserId);
          if (otherOwners === 0) {
            throw badRequest(
              "last_super_admin",
              "Cannot remove Super Admin from the last active Super Admin",
            );
          }
        }

        await tx.delete(staffRoles).where(eq(staffRoles.userId, targetUserId));
        await tx
          .insert(staffRoles)
          .values(nextRoles.map((role) => ({ userId: targetUserId, role, grantedBy: actor.id })));

        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "staff.roles_updated",
          targetType: "user",
          targetId: targetUserId,
          metadata: { previousRoles: currentRoles, nextRoles },
        });
      });

      const updated = await identityRepo.findAdminStaffById(db.orm, targetUserId);
      if (!updated) throw notFound("Staff account");
      return updated;
    },

    async suspendStaff(actor: AuthUser, targetUserId: string, reason: string): Promise<AdminStaffRecord> {
      if (actor.id === targetUserId) {
        throw badRequest("cannot_suspend_self", "You cannot suspend your own account");
      }

      await db.orm.transaction(async (tx) => {
        const currentRoles = await identityRepo.rolesOf(tx, targetUserId);
        if (currentRoles.length === 0) throw notFound("Staff account");
        assertCanManageStaffTarget(actor, currentRoles);

        if (currentRoles.includes("owner")) {
          const otherOwners = await identityRepo.countOtherActiveOwners(tx, targetUserId);
          if (otherOwners === 0) {
            throw badRequest("last_super_admin", "Cannot suspend the last active Super Admin");
          }
        }

        await tx
          .update(users)
          .set({ suspendedAt: new Date(), suspendedReason: reason.trim(), updatedAt: new Date() })
          .where(eq(users.id, targetUserId));

        const revokedSessions = await identityRepo.deleteUserSessions(tx, targetUserId);
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "staff.suspended",
          targetType: "user",
          targetId: targetUserId,
          metadata: { reason: reason.trim(), revokedSessions },
        });
      });

      const updated = await identityRepo.findAdminStaffById(db.orm, targetUserId);
      if (!updated) throw notFound("Staff account");
      return updated;
    },

    async reactivateStaff(actor: AuthUser, targetUserId: string): Promise<AdminStaffRecord> {
      await db.orm.transaction(async (tx) => {
        const currentRoles = await identityRepo.rolesOf(tx, targetUserId);
        if (currentRoles.length === 0) throw notFound("Staff account");
        assertCanManageStaffTarget(actor, currentRoles);

        await tx
          .update(users)
          .set({ suspendedAt: null, suspendedReason: null, updatedAt: new Date() })
          .where(eq(users.id, targetUserId));

        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "staff.reactivated",
          targetType: "user",
          targetId: targetUserId,
        });
      });

      const updated = await identityRepo.findAdminStaffById(db.orm, targetUserId);
      if (!updated) throw notFound("Staff account");
      return updated;
    },

    async resetStaffPassword(
      actor: AuthUser,
      targetUserId: string,
      providedPassword?: string,
    ): Promise<ResetStaffPasswordResponse> {
      const plainPassword = providedPassword ?? randomBytes(18).toString("base64url");
      const generatedPassword = providedPassword === undefined ? plainPassword : undefined;
      const passwordHash = await hashPassword(plainPassword);

      return db.orm.transaction(async (tx) => {
        const currentRoles = await identityRepo.rolesOf(tx, targetUserId);
        if (currentRoles.length === 0) throw notFound("Staff account");
        assertCanManageStaffTarget(actor, currentRoles);

        const updatedAccount = await tx
          .update(accounts)
          .set({ password: passwordHash, updatedAt: new Date() })
          .where(and(eq(accounts.userId, targetUserId), eq(accounts.providerId, "credential")))
          .returning({ id: accounts.id });

        if (updatedAccount.length === 0) {
          await tx.insert(accounts).values({
            userId: targetUserId,
            accountId: targetUserId,
            providerId: "credential",
            password: passwordHash,
          });
        }

        const revokedSessions = await identityRepo.deleteUserSessions(tx, targetUserId);
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "staff.password_reset",
          targetType: "user",
          targetId: targetUserId,
          metadata: { revokedSessions },
        });

        await fetchAdminStaffInTx(tx, targetUserId);
        return {
          userId: targetUserId,
          ...(generatedPassword !== undefined ? { generatedPassword } : {}),
          revokedSessions,
        };
      });
    },

    async revokeUserSessions(actor: AuthUser, targetUserId: string): Promise<{ revokedSessions: number }> {
      return db.orm.transaction(async (tx) => {
        const currentRoles = await identityRepo.rolesOf(tx, targetUserId);
        if (currentRoles.length === 0) throw notFound("Staff account");
        assertCanManageStaffTarget(actor, currentRoles);

        const revokedSessions = await identityRepo.deleteUserSessions(tx, targetUserId);
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "staff.sessions_revoked",
          targetType: "user",
          targetId: targetUserId,
          metadata: { revokedSessions },
        });
        return { revokedSessions };
      });
    },

    listLearners: (query: LearnerQuery): Promise<LearnerListResponse> =>
      identityRepo.listLearners(db.orm, query),

    // ── Minors Privacy & Consent (PRD S-06) ──────────────────────────────────

    async consentStatus(userId: string): Promise<ConsentStatus> {
      const { birthYear, activeConsents } = await identityRepo.getConsentState(db.orm, userId);
      return {
        birthYear,
        requiresParentalConsent: needsParentalConsent(birthYear),
        hasParentalConsent: activeConsents.some((c) => c.kind === "parental" && c.revokedAt === null),
        activeConsents,
      };
    },

    /** The learner's own profile (D-136). */
    async learnerProfile(userId: string): Promise<LearnerProfile> {
      const profile = await identityRepo.learnerProfile(db.orm, userId);
      if (!profile) throw notFound("Account");
      return profile;
    },

    /**
     * Changes the learner's name, mobile number, school or district (D-136). The mobile number is
     * checked the same way as at sign-up (D-131). The change is audited without the values, so the
     * log never holds contact details (D-035).
     */
    async updateLearnerProfile(userId: string, input: UpdateLearnerProfileRequest): Promise<LearnerProfile> {
      const changes = { ...input };
      if (input.phoneNumber !== undefined) {
        const phone = normalizeNepalMobile(input.phoneNumber);
        if (!phone)
          throw badRequest("invalid_phone_number", "Enter a valid mobile number, such as 98XXXXXXXX.");
        changes.phoneNumber = phone;
      }
      const fields = (Object.keys(changes) as (keyof UpdateLearnerProfileRequest)[]).filter(
        (k) => changes[k] !== undefined,
      );
      if (fields.length > 0) {
        await db.orm.transaction(async (tx) => {
          await identityRepo.updateLearnerProfile(tx, userId, changes);
          await recordAudit(tx, {
            actorUserId: userId,
            action: "account.profile_updated",
            targetType: "user",
            targetId: userId,
            metadata: { fields },
          });
        });
      }
      return this.learnerProfile(userId);
    },

    /**
     * Everything the server holds about this learner (D-066). Practice and class data come from
     * their own modules through `sources`, so identity never reads their tables.
     */
    async exportAccount(
      userId: string,
      sources: {
        practice: (
          userId: string,
        ) => Promise<Pick<SyncPullResponse, "sessions" | "topicCompletions" | "saved">>;
        classrooms: (userId: string) => Promise<StudentClassroom[]>;
      },
    ): Promise<AccountExport> {
      const record = await identityRepo.accountRecord(db.orm, userId);
      if (!record) throw notFound("Account");
      const [practice, classrooms] = await Promise.all([
        sources.practice(userId),
        sources.classrooms(userId),
      ]);
      return {
        format: "neponix-account-export",
        version: 1,
        exportedAt: new Date().toISOString(),
        account: { ...record.user, createdAt: record.user.createdAt.toISOString() },
        profile: record.profile,
        consents: record.consents,
        practice: {
          sessions: practice.sessions,
          topicCompletions: practice.topicCompletions,
          saved: practice.saved,
        },
        classrooms,
      };
    },

    /**
     * Gate before any learner data is stored on the server or shared with a teacher (S-06, D-057).
     * The learner must have given a birth year, and an under-16 learner needs active guardian consent.
     */
    async assertMayStoreLearningData(userId: string): Promise<void> {
      const { birthYear, activeConsents } = await identityRepo.getConsentState(db.orm, userId);
      if (birthYear === null) {
        throw new AppError(
          403,
          "age_required",
          "Tell us your birth year before saving progress to your account",
        );
      }
      if (
        needsParentalConsent(birthYear) &&
        !activeConsents.some((c) => c.kind === "parental" && c.revokedAt === null)
      ) {
        throw new AppError(
          403,
          "parental_consent_required",
          "A parent or guardian must agree before progress is saved to this account",
        );
      }
    },

    async recordConsent(userId: string, input: RecordConsentRequest): Promise<ConsentRecord> {
      return db.orm.transaction(async (tx) => {
        const record = await identityRepo.insertConsent(tx, userId, input);
        await recordAudit(tx, {
          actorUserId: userId,
          action: "consent.grant",
          targetType: "consent",
          targetId: record.id,
          metadata: { kind: record.kind, version: record.version, grantedBy: record.grantedBy },
        });
        return record;
      });
    },

    async revokeConsent(userId: string, consentId: string): Promise<ConsentRecord> {
      return db.orm.transaction(async (tx) => {
        const record = await identityRepo.revokeConsent(tx, userId, consentId);
        if (!record) throw notFound("Consent");
        await recordAudit(tx, {
          actorUserId: userId,
          action: "consent.revoke",
          targetType: "consent",
          targetId: record.id,
          metadata: { kind: record.kind, version: record.version },
        });
        return record;
      });
    },
  };
}

export type IdentityService = ReturnType<typeof createIdentityService>;
