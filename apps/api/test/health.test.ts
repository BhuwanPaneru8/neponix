import { HealthResponse } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { type AppDeps, buildApp } from "../src/app.js";
import type { Database } from "../src/db/client.js";
import { denyAllAuth } from "../src/lib/auth.js";
import { tempMediaStorage } from "./support/app.js";

const config: AppDeps["config"] = {
  LOG_LEVEL: "silent",
  CORS_ORIGINS: [],
  APP_VERSION: "test",
  NODE_ENV: "test",
};

/** Health tests need only ping(); the other members are never touched. */
const fakeDb = (up: boolean) => ({ ping: async () => up }) as unknown as Database;

describe("GET /v1/health", () => {
  it("reports ok when the database answers", async () => {
    const app = await buildApp({
      config,
      db: fakeDb(true),
      auth: denyAllAuth,
      mediaStorage: tempMediaStorage(),
    });
    const res = await app.inject({ method: "GET", url: "/v1/health" });
    expect(res.statusCode).toBe(200);
    const body = HealthResponse.parse(res.json());
    expect(body.status).toBe("ok");
    expect(body.checks.database).toBe("up");
    await app.close();
  });

  it("returns 503 degraded when the database is down", async () => {
    const app = await buildApp({
      config,
      db: fakeDb(false),
      auth: denyAllAuth,
      mediaStorage: tempMediaStorage(),
    });
    const res = await app.inject({ method: "GET", url: "/v1/health" });
    expect(res.statusCode).toBe(503);
    expect(HealthResponse.parse(res.json()).checks.database).toBe("down");
    await app.close();
  });
});

describe("errors", () => {
  it("returns RFC 9457 problem details for unknown routes", async () => {
    const app = await buildApp({
      config,
      db: fakeDb(true),
      auth: denyAllAuth,
      mediaStorage: tempMediaStorage(),
    });
    const res = await app.inject({ method: "GET", url: "/v1/nope" });
    expect(res.statusCode).toBe(404);
    expect(res.headers["content-type"]).toContain("application/problem+json");
    expect(res.json()).toMatchObject({ status: 404, code: "not_found" });
    await app.close();
  });

  it("serves the OpenAPI document", async () => {
    const app = await buildApp({
      config,
      db: fakeDb(true),
      auth: denyAllAuth,
      mediaStorage: tempMediaStorage(),
    });
    const res = await app.inject({ method: "GET", url: "/v1/openapi.json" });
    expect(res.statusCode).toBe(200);
    expect(res.json().paths).toHaveProperty("/v1/health");
    await app.close();
  });
});
