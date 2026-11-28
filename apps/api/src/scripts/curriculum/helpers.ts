import {
  type Block,
  type CreateItem,
  type NodeKind,
  paragraphsToBlocks,
  parseInlineText,
  submitProblems,
} from "@elearning/contracts";
import type { Database } from "../../db/client.js";
import type { AuthUser } from "../../lib/auth.js";
import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import { createOrUpdateStaff } from "../../modules/identity/staff.js";

export interface StaffPool {
  author: AuthUser;
  reviewer: AuthUser;
  admin: AuthUser;
}

export interface SeedStats {
  nodesCreated: number;
  nodesExisting: number;
  itemsCreated: number;
  itemsSkipped: number;
  mocksCreated: number;
  mocksSkipped: number;
}

export function createSeedStats(): SeedStats {
  return {
    nodesCreated: 0,
    nodesExisting: 0,
    itemsCreated: 0,
    itemsSkipped: 0,
    mocksCreated: 0,
    mocksSkipped: 0,
  };
}

// ── Block builders ────────────────────────────────────────────────────────────

export const h = (text: string, level: 2 | 3 = 2): Block => ({ type: "heading", level, text });

export const p = (text: string): Block => ({ type: "paragraph", inlines: parseInlineText(text) });

export const m = (latex: string): Block => ({ type: "math", latex });

export const list = (items: string[], ordered = false): Block => ({
  type: "list",
  ordered,
  items: items.map(parseInlineText),
});

export const table = (headers: string[], rows: string[][], caption?: string): Block => ({
  type: "table",
  headers: headers.map(parseInlineText),
  rows: rows.map((row) => row.map(parseInlineText)),
  ...(caption !== undefined ? { caption: parseInlineText(caption) } : {}),
});

export const callout = (
  variant: "note" | "tip" | "commonMistake" | "keyPoint" | "warning",
  text: string,
): Block => ({
  type: "callout",
  variant,
  blocks: paragraphsToBlocks(text),
});

export const step = (n: number, text: string): Block => ({
  type: "workedStep",
  n,
  blocks: paragraphsToBlocks(text),
});

export const opt = (id: string, ne: string, en: string) => ({
  id,
  ne: parseInlineText(ne),
  en: parseInlineText(en),
});

export function whyWrong(
  entries: Record<string, { ne: string; en: string }>,
): Record<string, { ne: Block[]; en: Block[] }> {
  const out: Record<string, { ne: Block[]; en: Block[] }> = {};
  for (const [id, text] of Object.entries(entries)) {
    out[id] = { ne: paragraphsToBlocks(text.ne), en: paragraphsToBlocks(text.en) };
  }
  return out;
}

export const schemeStep = (marks: number, ne: string, en: string) => ({
  marks,
  step: { ne: paragraphsToBlocks(ne), en: paragraphsToBlocks(en) },
});

// ── Staff & editorial workflow helpers ────────────────────────────────────────

async function ensureStaffUser(
  db: Database,
  email: string,
  name: string,
  role: "author" | "reviewer" | "academic_admin",
): Promise<AuthUser> {
  await createOrUpdateStaff(db, { email, name, roles: [role] });
  const [row] = await db.sql<{ id: string }[]>`select id from users where email = ${email}`;
  if (!row) throw new Error(`missing ${email}; run seed:dev first`);
  return { id: row.id, roles: [role] };
}

export async function getDevStaff(db: Database): Promise<StaffPool> {
  const [author, reviewer, admin] = await Promise.all([
    ensureStaffUser(db, "author@studio.test", "Curriculum Author", "author"),
    ensureStaffUser(db, "reviewer@studio.test", "Curriculum Reviewer", "reviewer"),
    ensureStaffUser(db, "admin@studio.test", "Academic Admin", "academic_admin"),
  ]);
  return { author, reviewer, admin };
}

export async function ensureNode(
  academics: AcademicsService,
  admin: AuthUser,
  curriculumId: string,
  parentId: string | null,
  kind: NodeKind,
  code: string,
  titleNe: string,
  titleEn: string,
  stats: SeedStats,
): Promise<string> {
  const found = await academics.resolveNodeCodes(curriculumId, [code]);
  const existing = found.get(code);
  if (existing) {
    stats.nodesExisting += 1;
    return existing;
  }
  const node = await academics.createNode(admin.id, curriculumId, {
    parentId,
    kind,
    code,
    titleNe,
    titleEn,
  });
  stats.nodesCreated += 1;
  return node.id;
}

export async function loadExistingItemTitles(db: Database): Promise<Map<string, string>> {
  const rows = await db.sql<{ id: string; title: string | null }[]>`
    select i.id, iv.meta->>'title' as title
    from items i
    join item_versions iv on iv.id = i.latest_version_id
  `;
  const map = new Map<string, string>();
  for (const r of rows) {
    if (r.title) map.set(r.title, r.id);
  }
  return map;
}

/**
 * Publishes an academic item through real author -> reviewer -> admin workflow and places it
 * under a syllabus node. Idempotent by exact `meta.title` match; returns the itemId.
 */
export async function publishItemIfMissing(
  content: ContentService,
  people: StaffPool,
  nodeId: string,
  role: "lesson" | "note" | "example" | "practice",
  item: CreateItem,
  stats: SeedStats,
  existingTitles?: Map<string, string>,
): Promise<string> {
  const title = item.meta.title?.trim() ?? "";
  if (!title) throw new Error("Curriculum items require a unique non-empty meta.title");

  if (existingTitles?.has(title)) {
    stats.itemsSkipped += 1;
    return existingTitles.get(title) as string;
  }
  if (!existingTitles) {
    const existingList = await content.listItems({ q: title.slice(0, 100), limit: 50 });
    const match = existingList.items.find((i) => i.latest.title === title);
    if (match) {
      stats.itemsSkipped += 1;
      return match.id;
    }
  }

  const problems = submitProblems(item.kind, item.questionType, item.body, item.answer, item.meta);
  if (problems.length > 0) {
    throw new Error(`Item "${title}" failed submit validation: ${problems.join("; ")}`);
  }

  const v = await content.createItem(people.author, item);
  await content.submit(people.author, v.id);
  await content.review(people.reviewer, v.id, {
    decision: "approve",
    checklist: { accurate: true, aligned: true, clear: true, solutionVerified: true, bilingual: true },
  });
  await content.publish(people.admin, v.id);
  await content.place(people.author, v.itemId, { nodeId, role });
  existingTitles?.set(title, v.itemId);
  stats.itemsCreated += 1;
  return v.itemId;
}
