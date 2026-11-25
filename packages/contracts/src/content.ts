import { z } from "zod";

/** Kinds of reusable content items (architecture §2.1). */
export const ItemKind = z.enum(["lesson", "question", "note"]);
export type ItemKind = z.infer<typeof ItemKind>;

/** Question formats mirroring the SEE specification grid (D-017). */
export const QuestionType = z.enum([
  "mcq",
  "numeric",
  "short_exact",
  "written_vsaq",
  "written_saq",
  "written_laq",
]);
export type QuestionType = z.infer<typeof QuestionType>;

/** Written items are self-marked against a step-wise marking scheme. */
export const isSelfMarked = (type: QuestionType): boolean => type.startsWith("written_");

/** Editorial workflow states (product architecture §3). */
export const VersionState = z.enum([
  "draft",
  "in_review",
  "changes_requested",
  "approved",
  "published",
  "archived",
]);
export type VersionState = z.infer<typeof VersionState>;
