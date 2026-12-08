import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config/env.js";

const validBase = {
  DATABASE_URL: "postgres://localhost:5432/elearning_dev",
  BETTER_AUTH_SECRET: "a-sufficiently-long-32-character-secret-key",
};

describe("loadConfig", () => {
  it("treats empty sign-in settings as not set, as compose passes them (D-131)", () => {
    const cfg = loadConfig({
      ...validBase,
      RESEND_API_KEY: "",
      GOOGLE_CLIENT_ID: "",
      GOOGLE_CLIENT_SECRET: "",
    });
    expect(cfg.RESEND_API_KEY).toBeUndefined();
    expect(cfg.GOOGLE_CLIENT_ID).toBeUndefined();
    expect(cfg.MAIL_FROM).toBe("Neponix <no-reply@neponix.com>");
    expect(loadConfig({ ...validBase, RESEND_API_KEY: "re_x" }).RESEND_API_KEY).toBe("re_x");
  });

  it("applies safe pool, timeout, and proxy defaults in development", () => {
    const cfg = loadConfig(validBase);
    expect(cfg.NODE_ENV).toBe("development");
    expect(cfg.DB_POOL_MAX).toBe(20);
    expect(cfg.DB_STATEMENT_TIMEOUT_MS).toBe(10000);
    expect(cfg.RATE_LIMIT_STORE).toBe("memory");
    expect(cfg.MAINTENANCE_INTERVAL_MS).toBe(600_000);
    expect(cfg.TRUST_PROXY).toBe(false);
  });

  it("parses boolean, CIDR/hop TRUST_PROXY and numeric DB settings", () => {
    const cfg = loadConfig({
      ...validBase,
      DB_POOL_MAX: "32",
      DB_STATEMENT_TIMEOUT_MS: "5000",
      RATE_LIMIT_STORE: "postgres",
      MAINTENANCE_INTERVAL_MS: "120000",
      TRUST_PROXY: "loopback",
    });
    expect(cfg.DB_POOL_MAX).toBe(32);
    expect(cfg.DB_STATEMENT_TIMEOUT_MS).toBe(5000);
    expect(cfg.RATE_LIMIT_STORE).toBe("postgres");
    expect(cfg.MAINTENANCE_INTERVAL_MS).toBe(120_000);
    expect(cfg.TRUST_PROXY).toBe("loopback");
  });

  it("enforces HTTPS BETTER_AUTH_URL and non-empty CORS_ORIGINS in production", () => {
    expect(() =>
      loadConfig({
        ...validBase,
        NODE_ENV: "production",
        BETTER_AUTH_URL: "http://api.example.com",
        CORS_ORIGINS: "https://learn.example.com",
      }),
    ).toThrow(/must use https:\/\//);

    expect(() =>
      loadConfig({
        ...validBase,
        NODE_ENV: "production",
        BETTER_AUTH_URL: "https://api.example.com",
        CORS_ORIGINS: "",
      }),
    ).toThrow(/at least one allowed origin/);

    expect(
      loadConfig({
        ...validBase,
        NODE_ENV: "production",
        BETTER_AUTH_URL: "https://api.example.com",
        CORS_ORIGINS: "https://learn.example.com,https://studio.example.com",
      }).CORS_ORIGINS,
    ).toEqual(["https://learn.example.com", "https://studio.example.com"]);
  });
});
