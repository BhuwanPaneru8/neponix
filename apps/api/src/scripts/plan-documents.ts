import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readdir, stat, writeFile } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import { toCsv } from "@elearning/contracts";
import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createAcademicsService } from "../modules/academics/service.js";
import { createContentService } from "../modules/content/service.js";
import { createIdentityService } from "../modules/identity/service.js";
import { createLearnService } from "../modules/learn/service.js";
import { PLAN_HEADERS, type PlanInput, planFiles, planRowCells } from "./documents/plan-core.js";

/**
 * Step 1 of the bulk import (D-077): reads a folder of resources and writes a spreadsheet that
 * proposes, for every file, its class, subject or chapter, type, language and title. Nothing is
 * uploaded or changed. Check and edit the spreadsheet, then run import-documents.
 *
 *   npm run documents:plan -w apps/api -- "/path/to/Academic_Resources" --out plan.csv
 */

const args = process.argv.slice(2);
const folder = args.find((a) => !a.startsWith("--"));
const outIndex = args.indexOf("--out");
const out = resolve(outIndex >= 0 ? (args[outIndex + 1] ?? "documents-plan.csv") : "documents-plan.csv");
if (!folder) {
  console.error('Usage: npm run documents:plan -w apps/api -- "<folder>" [--out plan.csv]');
  process.exit(1);
}
const root = resolve(folder);

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

const sha256Of = (path: string) =>
  new Promise<string>((done, fail) => {
    const hash = createHash("sha256");
    createReadStream(path)
      .on("data", (chunk) => hash.update(chunk))
      .on("error", fail)
      .on("end", () => done(hash.digest("hex")));
  });

const config = loadConfig();
const db = createDatabase(config.DATABASE_URL);
try {
  const academics = createAcademicsService(db);
  const identity = createIdentityService(db);
  const content = createContentService(db, {
    resolveNodeCodes: academics.resolveNodeCodes,
    usersByIds: identity.usersByIds,
  });
  const learn = createLearnService(academics, content);
  const programs = await Promise.all(
    (await academics.catalog()).map(async (p) => ({
      code: p.code,
      subjects: (await learn.outline(p.curriculumId)).subjects,
    })),
  );
  const paths = await walk(root);
  console.log(`reading ${paths.length} files…`);
  const inputs: PlanInput[] = [];
  for (const path of paths) {
    inputs.push({
      file: relative(root, path).split(sep).join("/"),
      bytes: (await stat(path)).size,
      sha256: await sha256Of(path),
    });
  }
  const rows = planFiles(inputs, programs);
  await writeFile(out, toCsv([[...PLAN_HEADERS], ...rows.map(planRowCells)]));
  const counts = new Map<string, number>();
  for (const r of rows) counts.set(r.status, (counts.get(r.status) ?? 0) + 1);
  console.log(`wrote ${out}`);
  for (const [status, n] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`  ${status}: ${n}`);
} finally {
  await db.close();
}
