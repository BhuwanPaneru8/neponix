import {
  type Block,
  type CreateItem,
  type DiagramSpec,
  type ExplorerKind,
  type Inline,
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
  itemsUpdated: number;
  itemsSkipped: number;
  mocksCreated: number;
  mocksSkipped: number;
}

export function createSeedStats(): SeedStats {
  return {
    nodesCreated: 0,
    nodesExisting: 0,
    itemsCreated: 0,
    itemsUpdated: 0,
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

export const formulaCard = (
  title: string,
  latex: string,
  variables?: Array<{ symbol: string; meaning: string }>,
  whenToUse?: string,
): Block => ({
  type: "formulaCard",
  title,
  latex,
  ...(variables ? { variables } : {}),
  ...(whenToUse ? { whenToUse } : {}),
});

export const diagram = (spec: DiagramSpec, title?: string, caption?: string): Block => ({
  type: "diagram",
  ...(title ? { title } : {}),
  ...(caption ? { caption: parseInlineText(caption) } : {}),
  spec,
});

export const quickCheck = (
  prompt: string,
  options: Array<{ id: string; text: string }>,
  correct: string,
  explanation: string,
  hint?: string,
): Block => ({
  type: "quickCheck",
  prompt: parseInlineText(prompt),
  options: options.map((o) => ({ id: o.id.toLowerCase(), text: parseInlineText(o.text) })),
  correct: correct.toLowerCase(),
  explanation: parseInlineText(explanation),
  ...(hint ? { hint: parseInlineText(hint) } : {}),
});

export const explorer = (kind: ExplorerKind, title: string, description?: string): Block => ({
  type: "explorer",
  kind,
  title,
  ...(description ? { description } : {}),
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

/**
 * Strips credentials/roles and suspends synthetic seed staff accounts when seeding in production,
 * leaving authored items intact while keeping seed identities non-loginable (operations runbook).
 */
export async function cleanupSeedStaffInProduction(db: Database): Promise<void> {
  const seedEmails = ["author@studio.test", "reviewer@studio.test", "admin@studio.test"];
  await db.sql`
    delete from staff_roles
    where user_id in (select id from users where email = any(${seedEmails}))
  `;
  await db.sql`
    delete from accounts
    where user_id in (select id from users where email = any(${seedEmails}))
  `;
  await db.sql`
    update users
    set suspended_at = coalesce(suspended_at, now()),
        suspended_reason = coalesce(suspended_reason, 'Seed identity disabled in production')
    where email = any(${seedEmails})
  `;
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

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => a.localeCompare(b));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

/**
 * Publishes an academic item through real author -> reviewer -> admin workflow and places it
 * under a syllabus node. Idempotent by exact `meta.title` match; returns the itemId.
 * When `UPDATE_LESSONS=1`, existing published `lesson` items whose body changed receive a new
 * approved & published version (existing `document` PDFs are never modified).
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

  let existingId = existingTitles?.get(title);
  if (!existingId && !existingTitles) {
    const existingList = await content.listItems({ q: title.slice(0, 100), limit: 50 });
    existingId = existingList.items.find((i) => i.latest.title === title)?.id;
  }

  if (existingId) {
    if (process.env.UPDATE_LESSONS === "1" && item.kind === "lesson") {
      const detail = await content.getItem(existingId);
      const publishedId = detail.item.publishedVersionId;
      const latestState = detail.item.latest.state;
      if (publishedId && (latestState === "published" || latestState === "archived")) {
        const current = await content.getVersion(publishedId);
        if (stableStringify(current.body) !== stableStringify(item.body)) {
          const problems = submitProblems(item.kind, item.questionType, item.body, item.answer, item.meta);
          if (problems.length > 0) {
            throw new Error(`Item "${title}" failed submit validation: ${problems.join("; ")}`);
          }
          const v = await content.newVersion(people.author, existingId);
          await content.updateVersion(people.author, v.id, { body: item.body, meta: item.meta });
          await content.submit(people.author, v.id);
          await content.review(people.reviewer, v.id, {
            decision: "approve",
            checklist: {
              accurate: true,
              aligned: true,
              clear: true,
              solutionVerified: true,
              bilingual: true,
            },
          });
          await content.publish(people.admin, v.id);
          stats.itemsUpdated += 1;
          return existingId;
        }
      }
    }
    stats.itemsSkipped += 1;
    return existingId;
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

function extractInlines(blocks: readonly Block[]): Inline[] {
  for (const b of blocks) {
    if (b.type === "paragraph" && b.inlines.some((n) => n.v.trim().length > 0)) return b.inlines;
    if (b.type === "list") {
      const first = b.items.find((item) => item.some((n) => n.v.trim().length > 0));
      if (first) return first;
    }
    if (b.type === "math" && b.latex.trim().length > 0) return [{ t: "math", v: b.latex }];
    if (b.type === "callout" || b.type === "workedStep") {
      const inner = extractInlines(b.blocks);
      if (inner.length > 0) return inner;
    }
  }
  return [];
}

function stableCodeHash(code: string): number {
  let hash = 0;
  for (let i = 0; i < code.length; i += 1) {
    hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function formatNumericOption(n: number, unit?: string): string {
  const numStr = Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)));
  return unit ? `${numStr} ${unit}` : numStr;
}

function buildNumericDistractors(val: number, unit?: string): [string, string, string] {
  const isInt = Number.isInteger(val);
  const candidates: number[] = isInt
    ? [
        val * 2,
        val + 2,
        val - 2,
        val + 1,
        val - 1,
        Math.round(val / 2),
        val + 10,
        val - 10,
        val + 5,
        -val,
        1,
        2,
        3,
        4,
      ]
    : [val * 2, val + 0.5, val - 0.5, val / 2, val + 1, val - 1, val + 0.1, -val, 1.5, 2.5, 3.5];
  const seen = new Set<string>([formatNumericOption(val, unit)]);
  const out: string[] = [];
  for (const cand of candidates) {
    if (!Number.isFinite(cand)) continue;
    if (val >= 0 && cand < 0) continue;
    const formatted = formatNumericOption(cand, unit);
    if (!seen.has(formatted)) {
      seen.add(formatted);
      out.push(formatted);
      if (out.length === 3) break;
    }
  }
  let fallback = Math.ceil(Math.abs(val)) + 11;
  while (out.length < 3) {
    const formatted = formatNumericOption(fallback, unit);
    if (!seen.has(formatted)) {
      seen.add(formatted);
      out.push(formatted);
    }
    fallback += 1;
  }
  return [out[0] ?? "1", out[1] ?? "2", out[2] ?? "3"];
}

function enrichLocaleLesson(spec: DigitalTopicSpec, locale: "ne" | "en"): Block[] {
  const sourceBlocks = locale === "ne" ? spec.lessonNe : spec.lessonEn;
  const blocks = [...sourceBlocks];

  // Promote the first raw math block to a structured formulaCard when none exists yet.
  if (!blocks.some((b) => b.type === "formulaCard")) {
    const mathIdx = blocks.findIndex((b) => b.type === "math" && b.latex.trim().length > 0);
    if (mathIdx !== -1) {
      const mathBlock = blocks[mathIdx];
      if (mathBlock && mathBlock.type === "math") {
        const noteInlines = extractInlines(locale === "ne" ? spec.noteNe : spec.noteEn);
        const notePlain = noteInlines
          .map((n) => n.v)
          .join("")
          .trim()
          .slice(0, 380);
        const rawTitle = (locale === "ne" ? spec.titleNe : spec.titleEn).trim().slice(0, 195);
        blocks[mathIdx] = {
          type: "formulaCard",
          title: rawTitle || "Formula",
          latex: mathBlock.latex,
          ...(notePlain.length > 0 ? { whenToUse: notePlain } : {}),
        };
      }
    }
  }

  // Embed an interactive quickCheck at the end of the lesson when none exists yet.
  if (!blocks.some((b) => b.type === "quickCheck")) {
    const rawPrompt = extractInlines(locale === "ne" ? spec.practice.ne : spec.practice.en);
    const prompt =
      rawPrompt.length > 0
        ? rawPrompt
        : parseInlineText((locale === "ne" ? spec.titleNe : spec.titleEn).trim() || "Quick Check");

    const expSource = spec.practice.answer.explanation?.[locale] ?? [];
    const rawExp = extractInlines(expSource);
    const explanation =
      rawExp.length > 0
        ? rawExp
        : parseInlineText(
            locale === "ne"
              ? "माथिको अवधारणा र अभ्यास खण्ड पुन: जाँच गर्नुहोस्।"
              : "Review the formula and worked example above.",
          );

    if (
      spec.practice.questionType === "mcq" &&
      spec.practice.answer.type === "mcq" &&
      spec.practice.options &&
      spec.practice.options.length >= 2 &&
      spec.practice.options.length <= 6
    ) {
      const mappedOptions = spec.practice.options.map((o) => {
        const text = o[locale];
        return {
          id: o.id.toLowerCase(),
          text: text.some((n) => n.v.trim().length > 0) ? text : [{ t: "text" as const, v: o.id }],
        };
      });
      const correctId = spec.practice.answer.correct.toLowerCase();
      if (mappedOptions.some((o) => o.id === correctId)) {
        blocks.push({
          type: "quickCheck",
          prompt,
          options: mappedOptions,
          correct: correctId,
          explanation,
        });
      }
    } else if (spec.practice.questionType === "numeric" && spec.practice.answer.type === "numeric") {
      const unit = spec.practice.answer.unit;
      const correctText = formatNumericOption(spec.practice.answer.value, unit);
      const distractors = buildNumericDistractors(spec.practice.answer.value, unit);
      const letters = ["a", "b", "c", "d"] as const;
      const correctIdx = stableCodeHash(spec.code) % 4;
      let dIdx = 0;
      const options = letters.map((id, idx) => {
        const label = idx === correctIdx ? correctText : (distractors[dIdx++] ?? "0");
        return { id, text: parseInlineText(label) };
      });
      blocks.push({
        type: "quickCheck",
        prompt,
        options,
        correct: letters[correctIdx] ?? "a",
        explanation,
      });
    }
  }

  return blocks;
}

/**
 * Automatically promotes key math blocks to `formulaCard` and appends an interactive `quickCheck`
 * inside digital lesson notes when the lesson does not already include them.
 */
export function enrichDigitalTopicLesson(spec: DigitalTopicSpec): { ne: Block[]; en: Block[] } {
  return {
    ne: enrichLocaleLesson(spec, "ne"),
    en: enrichLocaleLesson(spec, "en"),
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

    const enrichedLesson = enrichDigitalTopicLesson(t);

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
        body: enrichedLesson,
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
