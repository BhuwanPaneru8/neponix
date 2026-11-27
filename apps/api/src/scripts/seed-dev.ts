import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createOrUpdateStaff } from "../modules/identity/staff.js";

/**
 * Local development seed: three staff accounts for trying the Studio workflow end to end.
 * These passwords are for local development databases only. The script refuses to run in production.
 *
 *   admin@studio.test     academic_admin   dev-admin-password-1
 *   author@studio.test    author           dev-author-password-1
 *   reviewer@studio.test  reviewer         dev-reviewer-password-1
 */
const DEV_STAFF = [
  {
    email: "admin@studio.test",
    name: "Dev Admin",
    roles: ["academic_admin"],
    password: "dev-admin-password-1",
  },
  { email: "author@studio.test", name: "Dev Author", roles: ["author"], password: "dev-author-password-1" },
  {
    email: "reviewer@studio.test",
    name: "Dev Reviewer",
    roles: ["reviewer"],
    password: "dev-reviewer-password-1",
  },
] as const;

const config = loadConfig();
if (config.NODE_ENV === "production") {
  console.error("seed-dev refuses to run with NODE_ENV=production");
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
