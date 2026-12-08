import { z } from "zod";
import { StudentClassroom } from "./classrooms.js";
import { Locale } from "./common.js";
import { ConsentRecord } from "./identity.js";
import { SyncPracticeSession, SyncSavedItem, SyncTopicCompletion } from "./sync.js";

/**
 * Everything the server holds about one learner, as returned by `GET /v1/me/export` (D-066).
 * Mistake reports are not included because they are stored anonymously, and audit records are
 * security logs kept without contact details (D-035).
 */
export const AccountExport = z.object({
  format: z.literal("neponix-account-export"),
  version: z.literal(1),
  exportedAt: z.iso.datetime(),
  account: z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.string(),
    /** The mobile number given at sign-up or on the profile (D-131, D-136). */
    phoneNumber: z.string().nullable(),
    createdAt: z.iso.datetime(),
  }),
  profile: z
    .object({
      preferredLocale: Locale,
      grade: z.number().int().nullable(),
      schoolName: z.string().nullable(),
      districtCode: z.string().nullable(),
      birthYear: z.number().int().nullable(),
    })
    .nullable(),
  consents: z.array(ConsentRecord),
  practice: z.object({
    sessions: z.array(SyncPracticeSession),
    topicCompletions: z.array(SyncTopicCompletion),
    /** Saved topics and chapters (D-080). */
    saved: z.array(SyncSavedItem),
  }),
  classrooms: z.array(StudentClassroom),
});
export type AccountExport = z.infer<typeof AccountExport>;

/** Deleting an account always needs the current password, even with a valid session (D-066). */
export const DeleteAccountRequest = z.object({
  password: z.string().min(1).max(128),
});
export type DeleteAccountRequest = z.infer<typeof DeleteAccountRequest>;

/** How a learner can sign in: with a password, with Google, or both (D-131). */
export const SignInMethod = z.enum(["password", "google"]);
export type SignInMethod = z.infer<typeof SignInMethod>;

/**
 * The learner's own profile, `GET /v1/me/profile` (D-136). The birth year is not returned: it
 * only decides guardian consent (D-057), and it is not the learner's to change.
 */
export const LearnerProfile = z.object({
  name: z.string(),
  email: z.string(),
  emailVerified: z.boolean(),
  /** Stored as +977XXXXXXXXXX; null for accounts made before a number was required. */
  phoneNumber: z.string().nullable(),
  memberSince: z.iso.datetime(),
  schoolName: z.string().nullable(),
  districtCode: z.string().nullable(),
  signInMethods: z.array(SignInMethod),
});
export type LearnerProfile = z.infer<typeof LearnerProfile>;

/** A district code from the app's list of 77 (lower-case words joined by hyphens). */
const DistrictCode = z
  .string()
  .regex(/^[a-z]+(?:-[a-z]+)*$/)
  .max(40);

/**
 * Changes to the profile, `PATCH /v1/me/profile` (D-136). Only the fields sent are changed. An
 * empty school or district clears it; the name and mobile number cannot be cleared. The email is
 * changed by no one here: it is the sign-in and recovery address.
 */
export const UpdateLearnerProfileRequest = z
  .object({
    name: z.string().trim().min(1).max(80).optional(),
    /** Any common way of writing a Nepali mobile; the server stores it as +977XXXXXXXXXX. */
    phoneNumber: z.string().trim().min(1).max(20).optional(),
    schoolName: z
      .string()
      .trim()
      .max(120)
      .transform((s) => s || null)
      .nullable()
      .optional(),
    districtCode: z
      .union([DistrictCode, z.literal("")])
      .transform((s) => s || null)
      .nullable()
      .optional(),
  })
  .strict();
export type UpdateLearnerProfileRequest = z.infer<typeof UpdateLearnerProfileRequest>;
export type UpdateLearnerProfileInput = z.input<typeof UpdateLearnerProfileRequest>;
