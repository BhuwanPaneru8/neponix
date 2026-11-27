import { execFileSync } from "node:child_process";
import postgres from "postgres";
import { runMigrations } from "../apps/api/src/db/migrate.js";
import { e2eDatabaseUrl } from "./env.js";

/**
 * A clean database for every run: drop everything, migrate, then seed the dev staff accounts and
 * the published demo chapter through the real services.
 */
export default async function globalSetup(): Promise<void> {
  const sql = postgres(e2eDatabaseUrl, { max: 1, onnotice: () => {} });
  await sql.unsafe(
    "DROP SCHEMA IF EXISTS public CASCADE; DROP SCHEMA IF EXISTS drizzle CASCADE; CREATE SCHEMA public;",
  );
  await sql.end();
  await runMigrations(e2eDatabaseUrl);
  for (const script of ["seed:dev", "seed:demo"]) {
    execFileSync("npm", ["run", script, "-w", "apps/api"], {
      stdio: "inherit",
      env: { ...process.env, DATABASE_URL: e2eDatabaseUrl, NODE_ENV: "development" },
    });
  }
}
