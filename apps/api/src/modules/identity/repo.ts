import type { StaffRole } from "@elearning/contracts";
import { asc, eq, inArray } from "drizzle-orm";
import type { Orm } from "../../db/client.js";
import { staffRoles, users } from "../../db/schema/index.js";

type Reader = Pick<Orm, "select">;

// Data access for the identity module. Only this module reads or writes these tables.
export const identityRepo = {
  async rolesOf(db: Reader, userId: string): Promise<StaffRole[]> {
    const rows = await db
      .select({ role: staffRoles.role })
      .from(staffRoles)
      .where(eq(staffRoles.userId, userId));
    return rows.map((r) => r.role);
  },

  async findUser(db: Reader, userId: string) {
    const [row] = await db
      .select({ id: users.id, name: users.name, email: users.email })
      .from(users)
      .where(eq(users.id, userId));
    return row;
  },

  usersByIds: (db: Reader, ids: readonly string[]) =>
    ids.length === 0
      ? Promise.resolve([])
      : db
          .select({ id: users.id, name: users.name, email: users.email })
          .from(users)
          .where(inArray(users.id, [...ids])),

  /** Everyone with at least one staff role, with their roles, ordered by name. */
  async staffDirectory(db: Reader): Promise<{ id: string; name: string; roles: StaffRole[] }[]> {
    const rows = await db
      .select({ id: users.id, name: users.name, role: staffRoles.role })
      .from(staffRoles)
      .innerJoin(users, eq(users.id, staffRoles.userId))
      .orderBy(asc(users.name), asc(staffRoles.role));
    const byId = new Map<string, { id: string; name: string; roles: StaffRole[] }>();
    for (const r of rows) {
      const entry = byId.get(r.id) ?? { id: r.id, name: r.name, roles: [] };
      entry.roles.push(r.role);
      byId.set(r.id, entry);
    }
    return [...byId.values()];
  },
};
