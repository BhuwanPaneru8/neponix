import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/index.js";

export type Orm = ReturnType<typeof drizzle<typeof schema>>;
/** A transaction handle; services run their writes (and related reads) inside one. */
export type Tx = Parameters<Parameters<Orm["transaction"]>[0]>[0];
/** Either the root pool handle (for read-only queries) or an active transaction (for writes). */
export type Queryable = Orm | Tx;

export interface Database {
  /** Drizzle query builder bound to the application schema. */
  orm: Orm;
  /** Raw SQL client, for transactions and statements the query builder cannot express. */
  sql: postgres.Sql;
  /** Returns true when the database answers a trivial query. */
  ping(): Promise<boolean>;
  close(): Promise<void>;
}

export function createDatabase(
  url: string,
  options?: { max?: number; statementTimeoutMs?: number },
): Database {
  const sql = postgres(url, {
    max: options?.max ?? 20,
    idle_timeout: 30,
    connect_timeout: 5,
    connection: { statement_timeout: options?.statementTimeoutMs ?? 10_000 },
    onnotice: () => {},
  });
  const orm = drizzle(sql, { schema });
  return {
    orm,
    sql,
    async ping() {
      try {
        await sql`select 1`;
        return true;
      } catch {
        return false;
      }
    },
    close: () => sql.end({ timeout: 5 }),
  };
}
