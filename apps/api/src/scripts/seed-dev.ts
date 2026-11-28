import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createOrUpdateStaff } from "../modules/identity/staff.js";

/**
 * Local development seed: six role-based accounts covering the entire Studio RBAC matrix.
 * These passwords are for local development databases only. The script refuses to run in production.
 *
 *   superadmin@studio.test  owner           dev-superadmin-password-1
 *   admin@studio.test       academic_admin  dev-admin-password-1
 *   teacher@studio.test     teacher         dev-teacher-password-1
 *   author@studio.test      author          dev-author-password-1
 *   reviewer@studio.test    reviewer        dev-reviewer-password-1
 *   support@studio.test     support         dev-support-password-1
 */
const DEV_STAFF = [
  {
    email: "superadmin@studio.test",
    name: "Super Admin",
    roles: ["owner"],
    password: "dev-superadmin-password-1",
  },
  {
    email: "admin@studio.test",
    name: "Dev Admin",
    roles: ["academic_admin"],
    password: "dev-admin-password-1",
  },
  {
    email: "teacher@studio.test",
    name: "Senior Teacher",
    roles: ["teacher"],
    password: "dev-teacher-password-1",
  },
  { email: "author@studio.test", name: "Dev Author", roles: ["author"], password: "dev-author-password-1" },
  {
    email: "reviewer@studio.test",
    name: "Dev Reviewer",
    roles: ["reviewer"],
    password: "dev-reviewer-password-1",
  },
  {
    email: "support@studio.test",
    name: "Operations Support",
    roles: ["support"],
    password: "dev-support-password-1",
  },
] as const;

const config = loadConfig();
if (config.NODE_ENV === "production") {
  console.error("seed-dev refuses to run with NODE_ENV=production");
  process.exit(1);
}
// Its accounts and passwords are public fixtures, so it only ever touches a database on this machine.
const dbHost = new URL(config.DATABASE_URL).hostname;
if (!["localhost", "127.0.0.1", "::1", "[::1]"].includes(dbHost)) {
  console.error(`seed-dev only runs against a local database (got host "${dbHost}")`);
  process.exit(1);
}

const db = createDatabase(config.DATABASE_URL);
try {
  for (const staff of DEV_STAFF) {
    const result = await createOrUpdateStaff(db, { ...staff, roles: [...staff.roles] });
    console.log(`${result.created ? "created" : "exists "}  ${staff.email}  (${staff.roles.join(", ")})`);
  }
} finally {
  await db.close();
}
