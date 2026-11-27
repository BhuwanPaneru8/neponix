import { parseArgs } from "node:util";
import type { StaffRole } from "@elearning/contracts";
import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createOrUpdateStaff } from "../modules/identity/staff.js";

// Usage: npm run staff:create -w apps/api -- --email you@example.com --name "Your Name" --role owner
// Optional: set STAFF_PASSWORD in the environment; otherwise a random password is printed once.
const { values } = parseArgs({
  options: {
    email: { type: "string" },
    name: { type: "string" },
    role: { type: "string", multiple: true },
  },
});

if (!values.email || !values.name || !values.role?.length) {
  console.error('Usage: --email <email> --name "<name>" --role <role> [--role <role>]');
  console.error("Roles: author, reviewer, academic_admin, support, owner");
  process.exit(1);
}

const config = loadConfig();
const db = createDatabase(config.DATABASE_URL);
try {
  const result = await createOrUpdateStaff(db, {
    email: values.email,
    name: values.name,
    roles: values.role as StaffRole[],
    ...(process.env.STAFF_PASSWORD ? { password: process.env.STAFF_PASSWORD } : {}),
  });
  console.log(result.created ? `Created staff account ${result.userId}` : `Added roles to ${result.userId}`);
  if (result.generatedPassword) {
    console.log(
      `Temporary password (shown once; change it after first sign-in): ${result.generatedPassword}`,
    );
  }
} finally {
  await db.close();
}
