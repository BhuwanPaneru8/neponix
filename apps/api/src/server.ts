import { buildApp } from "./app.js";
import { loadConfig } from "./config/env.js";
import { createDatabase } from "./db/client.js";
import { createAuth } from "./modules/identity/auth.js";
import { createLocalStorage } from "./modules/media/storage.js";

const config = loadConfig();
const db = createDatabase(config.DATABASE_URL);
const { resolver, routes } = createAuth({
  db,
  secret: config.BETTER_AUTH_SECRET,
  baseURL: config.BETTER_AUTH_URL,
  trustedOrigins: config.CORS_ORIGINS,
  environment: config.NODE_ENV,
});
// Local disk until the object store is chosen in ADR-0002 (before the first staging deploy).
const mediaStorage = createLocalStorage(config.MEDIA_DIR);
const app = await buildApp({ config, db, auth: resolver, authRoutes: routes, mediaStorage });
if (config.NODE_ENV === "production") {
  app.log.warn("media is stored on local disk; configure object storage before real use (ADR-0002)");
}

const shutdown = async (signal: string) => {
  app.log.info({ signal }, "shutting down");
  await app.close();
  await db.close();
  process.exit(0);
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

await app.listen({ host: config.HOST, port: config.PORT });
