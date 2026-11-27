import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().positive().default(4010),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  DATABASE_URL: z.url(),
  CORS_ORIGINS: z
    .string()
    .default("")
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    ),
  APP_VERSION: z.string().default("dev"),
  /** Signs session cookies and tokens. At least 32 random characters; never commit it. */
  BETTER_AUTH_SECRET: z.string().min(32, "must be at least 32 characters"),
  /** Public base URL of this API, used to build auth callback URLs and check request origins. */
  BETTER_AUTH_URL: z.url().default("http://localhost:4010"),
  /** Folder for processed media files when using local storage (development). */
  MEDIA_DIR: z.string().min(1).default(".media"),
  /** Reverse proxy trust setting for Fastify (`true`, `false`, or trusted proxy/CIDR list). */
  TRUST_PROXY: z
    .string()
    .default("false")
    .transform((value): boolean | string => {
      const trimmed = value.trim();
      if (trimmed === "" || trimmed.toLowerCase() === "false") return false;
      if (trimmed.toLowerCase() === "true") return true;
      return trimmed;
    }),
});

export type AppConfig = z.infer<typeof EnvSchema>;

/** Parses and validates configuration; fails fast with a readable message. */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const result = EnvSchema.safeParse(env);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Invalid configuration:\n${issues}`);
  }
  return result.data;
}
