import { z } from "zod";
import { Locale } from "./common.js";

export const StaffRole = z.enum(["author", "reviewer", "teacher", "academic_admin", "support", "owner"]);
export type StaffRole = z.infer<typeof StaffRole>;

export const StudioSignupRole = z.enum(["author", "reviewer", "teacher", "support"]);
export type StudioSignupRole = z.infer<typeof StudioSignupRole>;

export const StudioRegisterRequest = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(12).max(128),
  role: StudioSignupRole,
  inviteCode: z.string().trim().min(1).max(128).optional(),
});
export type StudioRegisterRequest = z.infer<typeof StudioRegisterRequest>;

export const StudioRegisterOptions = z.object({
  inviteRequired: z.boolean(),
});
export type StudioRegisterOptions = z.infer<typeof StudioRegisterOptions>;

export const StudioRegisterResponse = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  roles: z.array(StaffRole),
});
export type StudioRegisterResponse = z.infer<typeof StudioRegisterResponse>;

/** The signed-in staff member, as shown in the Studio. */
export const StaffMe = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  roles: z.array(StaffRole),
});
export type StaffMe = z.infer<typeof StaffMe>;

/** Staff directory entry: enough to show who wrote or reviewed something. */
export const StaffMember = z.object({ id: z.uuid(), name: z.string(), roles: z.array(StaffRole) });
export type StaffMember = z.infer<typeof StaffMember>;

// ── Enterprise RBAC, staff lifecycle & learner directory (Admin OS) ───────────

export const AdminStaffRecord = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  roles: z.array(StaffRole),
  suspendedAt: z.iso.datetime().nullable(),
  suspendedReason: z.string().nullable(),
  activeSessions: z.number().int().nonnegative(),
  createdAt: z.iso.datetime(),
  lastSignInAt: z.iso.datetime().nullable(),
});
export type AdminStaffRecord = z.infer<typeof AdminStaffRecord>;

export const AdminStaffQuery = z.object({
  q: z.string().trim().max(120).optional(),
  role: StaffRole.optional(),
  status: z.enum(["active", "suspended"]).optional(),
});
export type AdminStaffQuery = z.infer<typeof AdminStaffQuery>;

export const CreateStaffAccountRequest = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  roles: z.array(StaffRole).min(1).max(6),
  password: z.string().min(12).max(128).optional(),
});
export type CreateStaffAccountRequest = z.infer<typeof CreateStaffAccountRequest>;

export const CreateStaffAccountResponse = z.object({
  staff: AdminStaffRecord,
  generatedPassword: z.string().optional(),
});
export type CreateStaffAccountResponse = z.infer<typeof CreateStaffAccountResponse>;

export const UpdateStaffRolesRequest = z.object({
  roles: z.array(StaffRole).min(1).max(6),
});
export type UpdateStaffRolesRequest = z.infer<typeof UpdateStaffRolesRequest>;

export const SuspendStaffRequest = z.object({
  reason: z.string().trim().min(3).max(300),
});
export type SuspendStaffRequest = z.infer<typeof SuspendStaffRequest>;

export const ResetStaffPasswordRequest = z.object({
  password: z.string().min(12).max(128).optional(),
});
export type ResetStaffPasswordRequest = z.infer<typeof ResetStaffPasswordRequest>;

export const ResetStaffPasswordResponse = z.object({
  userId: z.uuid(),
  generatedPassword: z.string().optional(),
  revokedSessions: z.number().int().nonnegative(),
});
export type ResetStaffPasswordResponse = z.infer<typeof ResetStaffPasswordResponse>;

export const LearnerQuery = z.object({
  q: z.string().trim().max(120).optional(),
  grade: z.coerce.number().int().min(1).max(12).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});
export type LearnerQuery = z.infer<typeof LearnerQuery>;

export const LearnerRecord = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  grade: z.number().int().nullable(),
  schoolName: z.string().nullable(),
  preferredLocale: Locale,
  birthYear: z.number().int().nullable(),
  requiresParentalConsent: z.boolean(),
  hasParentalConsent: z.boolean(),
  sessionCount: z.number().int().nonnegative(),
  responsesCount: z.number().int().nonnegative(),
  accuracyPct: z.number().int().min(0).max(100).nullable(),
  lastActiveAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
});
export type LearnerRecord = z.infer<typeof LearnerRecord>;

export const LearnerListResponse = z.object({
  items: z.array(LearnerRecord),
  total: z.number().int().nonnegative(),
});
export type LearnerListResponse = z.infer<typeof LearnerListResponse>;

// ── Minors privacy & consent history (PRD S-06, M6) ────────────────────────────

export const ConsentKind = z.enum(["terms", "privacy", "parental"]);
export type ConsentKind = z.infer<typeof ConsentKind>;

export const ConsentGrantor = z.enum(["self", "guardian"]);
export type ConsentGrantor = z.infer<typeof ConsentGrantor>;

export const ConsentRecord = z.object({
  id: z.uuid(),
  kind: ConsentKind,
  version: z.string(),
  grantedBy: ConsentGrantor,
  grantedAt: z.iso.datetime(),
  revokedAt: z.iso.datetime().nullable(),
});
export type ConsentRecord = z.infer<typeof ConsentRecord>;

export const RecordConsentRequest = z
  .object({
    kind: ConsentKind,
    version: z.string().trim().min(1).max(32),
    grantedBy: ConsentGrantor,
    birthYear: z.number().int().min(1920).max(2030).optional(),
  })
  .refine((r) => r.kind !== "parental" || r.grantedBy === "guardian", {
    message: "parental consent must be granted by a guardian",
  });
export type RecordConsentRequest = z.infer<typeof RecordConsentRequest>;

export const ConsentStatus = z.object({
  birthYear: z.number().int().nullable(),
  requiresParentalConsent: z.boolean(),
  hasParentalConsent: z.boolean(),
  activeConsents: z.array(ConsentRecord),
});
export type ConsentStatus = z.infer<typeof ConsentStatus>;

/** Learners under 16 require verifiable guardian consent before synced personal accounts (S-06). */
export function needsParentalConsent(
  birthYear: number | null,
  referenceYear = new Date().getUTCFullYear(),
): boolean {
  return birthYear !== null && referenceYear - birthYear < 16;
}
