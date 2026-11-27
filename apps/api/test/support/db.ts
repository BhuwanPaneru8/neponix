import { afterAll, beforeEach } from "vitest";
import { createDatabase, type Database } from "../../src/db/client.js";
import { users } from "../../src/db/schema/index.js";

export const testDatabaseUrl = process.env.TEST_DATABASE_URL;

/**
 * Connects to the migrated test database and empties every table before each test.
 * Integration tests are skipped when TEST_DATABASE_URL is not set.
 */
export function useTestDatabase(): { get db(): Database } {
  let db: Database | undefined;
  beforeEach(async () => {
    db ??= createDatabase(testDatabaseUrl as string);
    const rows = await db.sql<{ tablename: string }[]>`
      select tablename from pg_tables where schemaname = 'public'`;
    const audit = rows.some((r) => r.tablename === "audit_log");
    // audit_log is append-only via trigger; disable triggers only for test cleanup.
    if (audit) await db.sql.unsafe("ALTER TABLE audit_log DISABLE TRIGGER audit_log_append_only_trg");
    await db.sql.unsafe(
      `TRUNCATE ${rows.map((r) => `"${r.tablename}"`).join(", ")} RESTART IDENTITY CASCADE`,
    );
    if (audit) await db.sql.unsafe("ALTER TABLE audit_log ENABLE TRIGGER audit_log_append_only_trg");
  });
  afterAll(async () => {
    await db?.close();
  });
  return {
    get db() {
      if (!db) throw new Error("test database not initialised");
      return db;
    },
  };
}

let counter = 0;
/** Inserts a user and returns its id. */
export async function createUser(db: Database, name = "Test User"): Promise<string> {
  counter += 1;
  const [row] = await db.orm
    .insert(users)
    .values({ name, email: `user${counter}-${Date.now()}@test.local` })
    .returning({ id: users.id });
  if (!row) throw new Error("user insert failed");
  return row.id;
}
