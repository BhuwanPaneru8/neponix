import { randomBytes } from "node:crypto";
import { StaffRole } from "@elearning/contracts";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import type { Database } from "../../db/client.js";
import { accounts, staffRoles, users } from "../../db/schema/index.js";
import { recordAudit } from "../ops/audit.js";

export interface CreateStaffInput {
  email: string;
  name: string;
  roles: StaffRole[];
  /** If omitted for a new account, a strong random password is generated and returned once. */
  password?: string;
}

export interface CreateStaffResult {
  userId: string;
  created: boolean;
  generatedPassword?: string;
}

/**
 * Creates a staff account with an email/password credential, or adds roles to an existing one.
 * Existing passwords are never changed here. Used by the bootstrap script (sign-up is disabled).
 */
export async function createOrUpdateStaff(db: Database, input: CreateStaffInput): Promise<CreateStaffResult> {
  const roles = input.roles.map((r) => StaffRole.parse(r));
  if (roles.length === 0) throw new Error("at least one role is required");
  if (input.password !== undefined && input.password.length < 12) {
    throw new Error("password must be at least 12 characters");
  }
  const email = input.email.trim().toLowerCase();

  return db.orm.transaction(async (tx) => {
    const [existing] = await tx.select({ id: users.id }).from(users).where(eq(users.email, email));
    let userId = existing?.id;
    let generatedPassword: string | undefined;

    if (!userId) {
      const password = input.password ?? randomBytes(18).toString("base64url");
      if (input.password === undefined) generatedPassword = password;
      const [user] = await tx
        .insert(users)
        .values({ email, name: input.name, emailVerified: true })
        .returning({ id: users.id });
      if (!user) throw new Error("user insert failed");
      userId = user.id;
      await tx.insert(accounts).values({
        userId,
        accountId: userId,
        providerId: "credential",
        password: await hashPassword(password),
      });
    }

    await tx
      .insert(staffRoles)
      .values(roles.map((role) => ({ userId, role })))
      .onConflictDoNothing();
    await recordAudit(tx, {
      actorUserId: null,
      action: existing ? "staff.roles_added" : "staff.created",
      targetType: "user",
      targetId: userId,
      metadata: { roles },
    });
    return { userId, created: !existing, ...(generatedPassword ? { generatedPassword } : {}) };
  });
}
