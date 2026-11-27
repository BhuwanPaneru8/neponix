import { z } from "zod";

/** UI and content languages supported by the platform. */
export const Locale = z.enum(["ne", "en"]);
export type Locale = z.infer<typeof Locale>;

/** RFC 9457 problem details returned by the API for every error. */
export const ProblemDetails = z.object({
  type: z.string(),
  title: z.string(),
  status: z.number().int(),
  detail: z.string().optional(),
  code: z.string(),
  /** Field- or row-level problems, for example from bulk import. */
  errors: z.array(z.object({ row: z.number().int().optional(), message: z.string() })).optional(),
});
export type ProblemDetails = z.infer<typeof ProblemDetails>;
