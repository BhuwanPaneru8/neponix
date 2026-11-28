import { runMigrations } from "../db/migrate.js";

// Production migration runner (ADR-0002): `node dist/scripts/migrate.js`. Needs only DATABASE_URL,
// so it works without drizzle-kit (a dev dependency) in the production image.
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}
await runMigrations(url);
console.log("migrations applied");
