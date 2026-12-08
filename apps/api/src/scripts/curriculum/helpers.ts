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
  // Option ids are lowercase in the published shape (D-133); "A" in a seed file becomes "a".
  id: id.toLowerCase(),
  ne: parseInlineText(ne),
  en: parseInlineText(en),
});

export function whyWrong(
  entries: Record<string, { ne: string; en: string }>,
): Record<string, { ne: Block[]; en: Block[] }> {
  const out: Record<string, { ne: Block[]; en: Block[] }> = {};
  for (const [id, text] of Object.entries(entries)) {
    out[id.toLowerCase()] = { ne: paragraphsToBlocks(text.ne), en: paragraphsToBlocks(text.en) };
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

  // Seed files sometimes write the correct option as "A"; ids are lowercase (D-133).
  if (item.answer?.type === "mcq")
    item.answer = { ...item.answer, correct: item.answer.correct.toLowerCase() };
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

export interface DigitalTopicSpec {
  parentCode: string;
  code: string;
  titleNe: string;
  titleEn: string;
  /** Unique human/SEO prefix, e.g. "SEE Math Ch2 — Annual & Half-Yearly CI". */
  prefix: string;
  lessonNe: Block[];
  lessonEn: Block[];
  noteNe: Block[];
  noteEn: Block[];
  exampleNe: Block[];
  exampleEn: Block[];
  practice: {
    questionType: "mcq" | "numeric";
    marks?: number;
    difficulty?: 1 | 2 | 3;
    ne: Block[];
    en: Block[];
    options?: ReturnType<typeof opt>[];
    answer: NonNullable<CreateItem["answer"]>;
  };
}

/**
 * Ensures each `topic` node under its chapter and publishes a complete bilingual 4-item kit:
 * Lesson + Key Points Note + Worked Example + Interactive Practice question.
 */
export async function publishDigitalTopics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  curriculumId: string,
  nodes: Map<string, string>,
  specs: readonly DigitalTopicSpec[],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  for (const t of specs) {
    const parentId = nodes.get(t.parentCode);
    if (!parentId) throw new Error(`Missing chapter parent node "${t.parentCode}" for topic "${t.code}"`);
    const topicId = await ensureNode(
      academics,
      people.admin,
      curriculumId,
      parentId,
      "topic",
      t.code,
      t.titleNe,
      t.titleEn,
      stats,
    );
    nodes.set(t.code, topicId);

    await publishItemIfMissing(
      content,
      people,
      topicId,
      "lesson",
      {
        kind: "lesson",
        questionType: null,
        answer: null,
        meta: { title: `${t.prefix} — Lesson` },
        body: { ne: t.lessonNe, en: t.lessonEn },
      },
      stats,
      existingTitles,
    );

    await publishItemIfMissing(
      content,
      people,
      topicId,
      "note",
      {
        kind: "note",
        questionType: null,
        answer: null,
        meta: { title: `${t.prefix} — Key Points` },
        body: { ne: t.noteNe, en: t.noteEn },
      },
      stats,
      existingTitles,
    );

    await publishItemIfMissing(
      content,
      people,
      topicId,
      "example",
      {
        kind: "lesson",
        questionType: null,
        answer: null,
        meta: { title: `${t.prefix} — Worked Example` },
        body: { ne: t.exampleNe, en: t.exampleEn },
      },
      stats,
      existingTitles,
    );

    await publishItemIfMissing(
      content,
      people,
      topicId,
      "practice",
      {
        kind: "question",
        questionType: t.practice.questionType,
        meta: {
          title: `${t.prefix} — Practice`,
          marks: t.practice.marks ?? (t.practice.questionType === "mcq" ? 1 : 2),
          difficulty: t.practice.difficulty ?? 2,
        },
        body: {
          ne: t.practice.ne,
          en: t.practice.en,
          ...(t.practice.options ? { options: t.practice.options } : {}),
        },
        answer: t.practice.answer,
      },
      stats,
      existingTitles,
    );
  }
}
