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
