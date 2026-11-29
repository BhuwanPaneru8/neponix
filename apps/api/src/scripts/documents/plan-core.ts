import type { DocumentLanguage, DocumentType, OutlineNode } from "@elearning/contracts";
import { MAX_DOCUMENT_BYTES } from "@elearning/contracts";

/**
 * Proposes where each file in a folder of resources belongs (D-077): its class, subject or
 * chapter, what it is, its language and a title. Pure functions, so the guesses are tested; the
 * founder checks and edits the resulting spreadsheet before anything is imported.
 */

export type PlanStatus =
  | "ready"
  | "needs_node"
  | "too_big"
  | "convert_to_pdf"
  | "not_a_document"
  | "duplicate"
  | "internal"
  | "check_rights";

export interface ProgramOutline {
  code: string;
  subjects: readonly OutlineNode[];
}

export interface PlanInput {
  /** Path relative to the folder being planned, with "/" separators. */
  file: string;
  bytes: number;
  sha256: string;
}

export interface PlanRow {
  file: string;
  status: PlanStatus;
  program: string;
  nodeCode: string;
  nodeTitle: string;
  type: DocumentType;
  language: DocumentLanguage;
  title: string;
  sizeMb: string;
  sha256: string;
  notes: string;
}

// ── Words ──────────────────────────────────────────────────────────────────

const CANONICAL: Record<string, string> = {
  math: "mathematics",
  maths: "mathematics",
  mathematic: "mathematics",
  opt: "optional",
  account: "account",
  accounts: "account",
  accountancy: "account",
  accounting: "account",
  eco: "economics",
  chem: "chemistry",
  phy: "physics",
  bio: "biology",
  comp: "computer",
  sci: "science",
};

/** Words that never decide a subject or chapter. */
const STOP = new Set([
  "a",
  "an",
  "and",
  "the",
  "of",
  "in",
  "to",
  "for",
  "class",
  "grade",
  "see",
  "neb",
  "faculty",
  "common",
  "subjects",
  "compulsory",
  "technology",
  "studies",
  "management",
  "office",
  "medium",
  "chapter",
  "unit",
  "pdf",
  "set",
]);

/** Words in English or Nepali (Devanagari), without numbers or punctuation. */
export function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter((w) => w && !/^[\d०-९]+$/.test(w))
    .map((w) => CANONICAL[w] ?? w)
    .filter((w) => !STOP.has(w));
}

const SUBJECT_WORDS = new Set([
  "mathematics",
  "optional",
  "science",
  "english",
  "nepali",
  "social",
  "economics",
  "account",
  "computer",
  "physics",
  "chemistry",
  "biology",
  "health",
  "population",
]);

// ── Class, type and language ───────────────────────────────────────────────

const PROGRAM_BY_CLASS: Record<string, string> = {
  "10": "see-grade-10",
  "11": "neb-grade-11",
  "12": "neb-grade-12",
};

/** The class named deepest in the path wins ("Class 11/Class 12 Physics" is Class 12). */
export function programOf(segments: readonly string[]): string {
  let program = "";
  for (const s of segments) {
    const m = /\b(?:class|grade)[\s_-]*(10|11|12)\b/i.exec(s);
    if (m?.[1]) program = PROGRAM_BY_CLASS[m[1]] ?? program;
  }
  return program;
}

export function typeOf(segments: readonly string[]): DocumentType {
  const path = segments.join("/").toLowerCase();
  const last = segments.slice(0, -1).map((s) => s.toLowerCase());
  if (/model[\s_-]*(paper|question)/.test(path)) return "model_paper";
  if (/formula/.test(path)) return "formula_sheet";
  if (/\bpyqs?\b|past[\s_-]*paper|previous[\s_-]*year|old[\s_-]*question/.test(path)) return "past_paper";
  if (
    last.some((s) => /^solutions?$/.test(s.trim())) ||
    /\bsolutions?\b/.test(segments.at(-1)?.toLowerCase() ?? "")
  )
    return "solutions";
  if (/\bdpps?\b|worksheet|practice[\s_-]*sheet/.test(path)) return "worksheet";
  if (/syllabus|curriculum|specification[\s_-]*grid/.test(path)) return "syllabus";
  return "notes";
}

/**
 * "Nepali" names the language when it qualifies another subject ("Mathematics Nepali",
 * "Class 10 Nepali Medium"); on its own it is the Nepali subject, which is also in Nepali.
 */
export function languageOf(segments: readonly string[]): {
  language: DocumentLanguage;
  nepaliIsSubject: boolean;
} {
  let marker = false;
  let subject = false;
  for (const s of segments) {
    const w = s
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter(Boolean);
    if (!w.includes("nepali")) continue;
    const others = w.filter((x) => x !== "nepali" && SUBJECT_WORDS.has(CANONICAL[x] ?? x));
    if (w.includes("medium") || others.length > 0) marker = true;
    else subject = true;
  }
  return { language: marker || subject ? "ne" : "en", nepaliIsSubject: subject && !marker };
}

// ── Subject and chapter ────────────────────────────────────────────────────

function subjectWords(s: OutlineNode): Set<string> {
  const w = new Set(words(s.titleEn).filter((x) => SUBJECT_WORDS.has(x)));
  // Folders say "Computer", not "Computer Science"; "Science" alone is Science and Technology.
  if (w.has("computer")) w.delete("science");
  return w;
}

const sameWords = (a: Set<string>, b: Set<string>) => a.size === b.size && [...a].every((x) => b.has(x));

/**
 * "Optional" is needed only to tell two subjects apart (Optional and Compulsory Mathematics); a
 * folder named "Economics" means Optional Economics when that is the only economics.
 */
function requiredWords(subject: OutlineNode, all: readonly OutlineNode[]): Set<string> {
  const need = subjectWords(subject);
  if (!need.has("optional")) return need;
  const rest = new Set([...need].filter((w) => w !== "optional"));
  return all.some((o) => o !== subject && sameWords(subjectWords(o), rest)) ? need : rest;
}

/** The subject whose words are all in the path, preferring the most specific (Optional Mathematics). */
export function subjectOf(
  subjects: readonly OutlineNode[],
  segments: readonly string[],
  nepaliIsSubject: boolean,
): OutlineNode | undefined {
  const pathWords = new Set(segments.slice(0, -1).flatMap(words));
  if (!nepaliIsSubject) pathWords.delete("nepali");
  let best: OutlineNode | undefined;
  let bestSize = 0;
  for (const subject of subjects) {
    const need = requiredWords(subject, subjects);
    if (need.size === 0) continue;
    if ([...need].every((w) => pathWords.has(w)) && need.size > bestSize) {
      best = subject;
      bestSize = need.size;
    }
  }
  return best;
}

function chapters(node: OutlineNode): OutlineNode[] {
  return node.children.flatMap((c) => (c.kind === "chapter" || c.kind === "unit" ? [c, ...chapters(c)] : []));
}

/**
 * A chapter whose English or Nepali title shares most words with the file name (at least half),
 * or nothing. "Chapter", class names and numbers in file names are ignored.
 */
export function chapterOf(subject: OutlineNode, fileName: string): OutlineNode | undefined {
  const fileWords = new Set(
    words(fileName.replace(/\.[a-z0-9]+$/i, "")).filter((w) => !SUBJECT_WORDS.has(w)),
  );
  if (fileWords.size === 0) return undefined;
  let best: OutlineNode | undefined;
  let bestScore = 0;
  for (const chapter of chapters(subject)) {
    for (const title of [chapter.titleEn, chapter.titleNe]) {
      const titleWords = new Set(words(title));
      if (titleWords.size === 0) continue;
      const shared = [...titleWords].filter((w) => fileWords.has(w)).length;
      const score = shared / new Set([...titleWords, ...fileWords]).size;
      if (score > bestScore) {
        best = chapter;
        bestScore = score;
      }
    }
  }
  return bestScore >= 0.5 ? best : undefined;
}

/** A readable title from a file name: "Class-10-Model-Question-SET-1.pdf" → "Class 10 Model Question SET 1". */
export function titleOf(fileName: string, type: DocumentType): string {
  const base = fileName
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const title = base.charAt(0).toUpperCase() + base.slice(1);
  return type === "solutions" && !/solution/i.test(title) ? `${title} (solutions)` : title;
}

// ── Plan ───────────────────────────────────────────────────────────────────

const INTERNAL = /content[\s_-]*master[\s_-]*sheet/i;
const RIGHTS = /(^|\/)books?(\/|$)/i;

export function planFiles(inputs: readonly PlanInput[], programs: readonly ProgramOutline[]): PlanRow[] {
  const byCode = new Map(programs.map((p) => [p.code, p]));
  const seen = new Map<string, string>();
  return [...inputs]
    .sort((a, b) => a.file.localeCompare(b.file))
    .map((input): PlanRow => {
      const segments = input.file.split("/");
      const fileName = segments.at(-1) ?? input.file;
      const ext = /\.([a-z0-9]+)$/i.exec(fileName)?.[1]?.toLowerCase() ?? "";
      const type = typeOf(segments);
      const { language, nepaliIsSubject } = languageOf(segments);
      const program = programOf(segments);
      const outline = byCode.get(program);
      const subject = outline ? subjectOf(outline.subjects, segments, nepaliIsSubject) : undefined;
      const chapter = subject ? chapterOf(subject, fileName) : undefined;
      const node = chapter ?? subject;
      const notes: string[] = [];
      let status: PlanStatus = "ready";
      const first = seen.get(input.sha256);
      if (ext !== "pdf") {
        status = ["doc", "docx", "ppt", "pptx", "odt"].includes(ext) ? "convert_to_pdf" : "not_a_document";
      } else if (first) {
        status = "duplicate";
        notes.push(`same file as ${first}`);
      } else if (INTERNAL.test(input.file)) {
        status = "internal";
        notes.push("planning sheet for staff, not for students");
      } else if (input.bytes > MAX_DOCUMENT_BYTES) {
        status = "too_big";
        notes.push("compress to 25 MB or less (scans: 150 dpi greyscale is enough)");
      } else if (RIGHTS.test(input.file)) {
        status = "check_rights";
        notes.push("a book: confirm we may share it, then set status to ready");
      } else if (!node) {
        status = "needs_node";
        notes.push(
          !program
            ? "choose the class and subject"
            : outline
              ? "no matching subject in this class's syllabus: add it in Studio, or choose a node code"
              : `class ${program} is not in the catalog yet`,
        );
      }
      if (ext === "pdf" && !first) seen.set(input.sha256, input.file);
      if (node && !chapter)
        notes.push("placed on the whole subject; use a chapter code if it is about one chapter");
      return {
        file: input.file,
        status,
        program,
        nodeCode: node?.code ?? "",
        nodeTitle: node?.titleEn ?? "",
        type,
        language,
        title: titleOf(fileName, type),
        sizeMb: (input.bytes / (1024 * 1024)).toFixed(1),
        sha256: input.sha256,
        notes: notes.join("; "),
      };
    });
}

export const PLAN_HEADERS = [
  "file",
  "status",
  "program",
  "node_code",
  "node_title",
  "type",
  "language",
  "title",
  "size_mb",
  "sha256",
  "notes",
] as const;

export const planRowCells = (r: PlanRow) => [
  r.file,
  r.status,
  r.program,
  r.nodeCode,
  r.nodeTitle,
  r.type,
  r.language,
  r.title,
  r.sizeMb,
  r.sha256,
  r.notes,
];
