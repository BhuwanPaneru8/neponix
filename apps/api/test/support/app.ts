import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../../src/app.js";
import type { Database } from "../../src/db/client.js";
import type { AuthResolver, AuthUser } from "../../src/lib/auth.js";
import { createLocalStorage, type MediaStorage } from "../../src/modules/media/storage.js";

/** A fresh, empty media folder in the system temp directory. */
export const tempMediaStorage = (): MediaStorage =>
  createLocalStorage(mkdtempSync(join(tmpdir(), "elearning-media-")));

/**
 * Builds the app with a test auth resolver: requests authenticate as the user named in the
 * `x-test-user` header, looked up in the given map. No header means signed out.
 */
export async function buildTestApp(
  db: Database,
  users: Record<string, AuthUser>,
  mediaStorage: MediaStorage = tempMediaStorage(),
  options: { loadIndexHtml?: () => Promise<string> } = {},
): Promise<FastifyInstance> {
  const auth: AuthResolver = {
    resolve: async (request) => {
      const key = request.headers["x-test-user"];
      return typeof key === "string" ? (users[key] ?? null) : null;
    },
  };
  return buildApp({
    config: { LOG_LEVEL: "silent", CORS_ORIGINS: [], APP_VERSION: "test", NODE_ENV: "test" },
    db,
    auth,
    mediaStorage,
    ...options,
  });
}
