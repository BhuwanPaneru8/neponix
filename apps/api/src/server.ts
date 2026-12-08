import { buildApp } from "./app.js";
import { loadConfig } from "./config/env.js";
import { createDatabase } from "./db/client.js";
import { createMailer } from "./lib/mailer.js";
import { createAuth } from "./modules/identity/auth.js";
import { createLocalStorage } from "./modules/media/storage.js";
import { startMaintenanceSweeper } from "./modules/ops/maintenance.js";

const config = loadConfig();
const db = createDatabase(config.DATABASE_URL, {
  max: config.DB_POOL_MAX,
  statementTimeoutMs: config.DB_STATEMENT_TIMEOUT_MS,
});
const mailer = createMailer({
  apiKey: config.RESEND_API_KEY,
  from: config.MAIL_FROM,
  environment: config.NODE_ENV,
  // Development only: the code is printed so sign-up can be tried without an email service.
  log: (message) => console.info(message),
});
const { resolver, routes } = createAuth({
  db,
  secret: config.BETTER_AUTH_SECRET,
  baseURL: config.BETTER_AUTH_URL,
  trustedOrigins: config.CORS_ORIGINS,
  environment: config.NODE_ENV,
  mailer,
  ...(config.GOOGLE_CLIENT_ID && config.GOOGLE_CLIENT_SECRET
    ? { google: { clientId: config.GOOGLE_CLIENT_ID, clientSecret: config.GOOGLE_CLIENT_SECRET } }
    : {}),
});
// Local disk until the object store is chosen in ADR-0002 (before the first staging deploy).
const mediaStorage = createLocalStorage(config.MEDIA_DIR);
const app = await buildApp({ config, db, auth: resolver, authRoutes: routes, mediaStorage });
const sweeper = startMaintenanceSweeper(db, app.log, config.MAINTENANCE_INTERVAL_MS);
if (config.NODE_ENV === "production") {
  app.log.warn("media is stored on local disk; configure object storage before real use (ADR-0002)");
  if (!config.RESEND_API_KEY)
    app.log.error("RESEND_API_KEY is not set: learners cannot finish signing up (D-131)");
  if (!config.GOOGLE_CLIENT_ID)
    app.log.warn("GOOGLE_CLIENT_ID is not set: 'Continue with Google' is hidden (D-131)");
}

let shuttingDown = false;
const shutdown = async (signal: string) => {
  if (shuttingDown) return;
  shuttingDown = true;
  sweeper.stop();
  app.log.info({ signal }, "shutting down");
  const timer = setTimeout(() => {
    app.log.error({ signal }, "forced shutdown after timeout");
    process.exit(1);
  }, 15_000);
  timer.unref();
  try {
    await app.close();
    await db.close();
    clearTimeout(timer);
    process.exit(0);
  } catch (err) {
    app.log.error({ err }, "error during shutdown");
    clearTimeout(timer);
    process.exit(1);
  }
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

await app.listen({ host: config.HOST, port: config.PORT });
