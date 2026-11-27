import { timestamp } from "drizzle-orm/pg-core";

/** created_at / updated_at columns used by every table (UTC timestamptz). */
export const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/** Postgres enum values from a Zod enum, so contracts stay the single source of truth. */
export function enumValues<T extends string>(schema: { options: readonly T[] }): [T, ...T[]] {
  const [first, ...rest] = schema.options;
  if (first === undefined) throw new Error("enum must have at least one value");
  return [first, ...rest];
}
