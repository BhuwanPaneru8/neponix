import { readFile, writeFile } from "node:fs/promises";
import { csvRecords, toCsv } from "@elearning/contracts";
import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createAcademicsService } from "../modules/academics/service.js";
import { createContentService } from "../modules/content/service.js";
import { identityRepo } from "../modules/identity/repo.js";
import { createIdentityService } from "../modules/identity/service.js";
import { createMediaService } from "../modules/media/service.js";
import { createLocalStorage } from "../modules/media/storage.js";
import { importDocuments } from "./documents/import-core.js";

/**
 * Step 2 of the bulk import (D-077): turns the "ready" rows of a checked plan into draft document
 * items placed in the syllabus. Without --apply it only checks every row. Nothing is published;
 * review and publish in Studio. Safe to run again: imported files are skipped.
 *
 *   npm run documents:import -w apps/api -- plan.csv --root "/path/to/Academic_Resources" \
 *     --as author@example.com [--apply] [--submit]
 */

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const planPath = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.match(/^--(root|as)$/));
const root = option("root");
const email = option("as")?.trim().toLowerCase();
if (!planPath || !root || !email) {
  console.error(
    'Usage: npm run documents:import -w apps/api -- plan.csv --root "<folder>" --as <staff email> [--apply] [--submit]',
  );
  process.exit(1);
}

const config = loadConfig();
const db = createDatabase(config.DATABASE_URL);
try {
  console.log(
    `database: ${new URL(config.DATABASE_URL).hostname} · ${flag("apply") ? "IMPORTING" : "checking only"}`,
  );
  const [user] = await db.sql<{ id: string }[]>`select id from users where email = ${email}`;
  const state = user ? await identityRepo.activeAuthState(db.orm, user.id) : null;
  if (!state || state.roles.length === 0) throw new Error(`${email} is not an active staff account`);
  const academics = createAcademicsService(db);
  const identity = createIdentityService(db);
  const media = createMediaService(db, createLocalStorage(config.MEDIA_DIR));
  const content = createContentService(db, {
    resolveNodeCodes: academics.resolveNodeCodes,
    usersByIds: identity.usersByIds,
    documentFacts: media.documentFacts,
  });
  const { records } = csvRecords(await readFile(planPath, "utf8"));
  const results = await importDocuments({ academics, content, media }, state, records, {
    root,
    apply: flag("apply"),
    submit: flag("submit"),
  });
  const out = `${planPath.replace(/\.csv$/i, "")}.results.csv`;
  await writeFile(
    out,
    toCsv([
      ["row", "file", "outcome", "item_id", "message"],
      ...results.map((r) => [r.row, r.file, r.outcome, r.itemId, r.message]),
    ]),
  );
  const counts = new Map<string, number>();
  for (const r of results) counts.set(r.outcome, (counts.get(r.outcome) ?? 0) + 1);
  console.log(`wrote ${out}`);
  for (const [outcome, n] of counts) console.log(`  ${outcome}: ${n}`);
  if (!flag("apply")) console.log("Nothing was changed. Add --apply to import.");
} finally {
  await db.close();
}
