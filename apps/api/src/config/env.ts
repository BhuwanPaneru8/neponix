import { z } from "zod";

const EnvSchema = z
  .object({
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
    /** Public address of the student website, for sitemap and robots.txt links (D-068). */
    PUBLIC_SITE_URL: z.url().optional(),
    /**
     * Where the API reads the built student app's index.html to render public pages for search
     * engines and link previews (D-084). Unset: page rendering is off (development).
     */
    SPA_INDEX_URL: z.url().optional(),
    /** Maximum PostgreSQL connections per API worker. */
    DB_POOL_MAX: z.coerce.number().int().min(2).max(100).default(20),
    /** Hard per-query timeout in milliseconds so slow queries never exhaust the pool. */
    DB_STATEMENT_TIMEOUT_MS: z.coerce.number().int().min(1000).max(60000).default(10000),
    /** Rate limit backing store: in-memory for single node, PostgreSQL for multi-instance deployments. */
    RATE_LIMIT_STORE: z.enum(["memory", "postgres"]).default("memory"),
    /** Periodic TTL purge interval in milliseconds for expired tokens and buckets. */
    MAINTENANCE_INTERVAL_MS: z.coerce.number().int().min(60_000).max(86_400_000).default(600_000),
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
  })
  .superRefine((cfg, ctx) => {
    if (cfg.NODE_ENV !== "production") return;
    if (cfg.CORS_ORIGINS.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["CORS_ORIGINS"],
        message: "must list at least one allowed origin in production",
      });
    }
    if (!cfg.BETTER_AUTH_URL.startsWith("https://")) {
      ctx.addIssue({
        code: "custom",
        path: ["BETTER_AUTH_URL"],
        message: "must use https:// in production",
      });
    }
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
