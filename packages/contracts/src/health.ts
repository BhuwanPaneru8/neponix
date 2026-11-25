import { z } from "zod";

export const HealthStatus = z.enum(["ok", "degraded"]);

export const HealthResponse = z.object({
  status: HealthStatus,
  version: z.string(),
  checks: z.object({
    database: z.enum(["up", "down"]),
  }),
  time: z.iso.datetime(),
});
export type HealthResponse = z.infer<typeof HealthResponse>;
