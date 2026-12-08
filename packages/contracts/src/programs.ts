/**
 * How each program is named and ordered across the site and in search results (D-130). Shared by
 * the student app and the API's server-rendered pages, so both say "Class 12 (NEB)" the same way.
 * Short names a student would type into Google ("Class 12"), the board in small print, and one line
 * on what is inside. No schema library here, because the student's first download imports it.
 */
export interface ProgramInfo {
  /** Short name used in menus, cards and page titles. */
  name: string;
  /** Board or level, shown small. */
  board: string;
  /** One line on what the program holds. */
  blurb: string;
  /** The three main classes come first and get their own menu items. */
  main: boolean;
}

const INFO: Record<string, ProgramInfo> = {
  "neb-grade-12": {
    name: "Class 12",
    board: "NEB",
    blurb: "Science and Management notes, model papers and tests",
    main: true,
  },
  "neb-grade-11": {
    name: "Class 11",
    board: "NEB",
    blurb: "Science and Management notes, model papers and tests",
    main: true,
  },
  "see-grade-10": {
    name: "Class 10",
    board: "SEE",
    blurb: "Chapter-wise notes, practice and model papers",
    main: true,
  },
  "foundations-school": {
    name: "Class 6–9",
    board: "BLE",
    blurb: "Maths, Science and English foundations",
    main: false,
  },
  "primary-basic-school": {
    name: "Class 1–5",
    board: "Primary",
    blurb: "First lessons in maths, reading and the world around us",
    main: false,
  },
  "nepal-entrance-loksewa": {
    name: "Loksewa & Entrance",
    board: "Exams",
    blurb: "Loksewa, IOE, CEE and CMAT preparation",
    main: false,
  },
  "english-communication": {
    name: "English",
    board: "Skills",
    blurb: "Grammar, writing and speaking",
    main: false,
  },
  "programming-digital-skills": {
    name: "Coding & Digital Skills",
    board: "Skills",
    blurb: "Programming, the web and everyday computing",
    main: false,
  },
  "bachelor-career-skills": {
    name: "Bachelor & Career",
    board: "Skills",
    blurb: "CSIT, BBS and career readiness",
    main: false,
  },
};

const ORDER = Object.keys(INFO);

/** Name and order for a program; unknown programs fall back to their own English name. */
export function programInfo(program: { code: string; nameEn: string }): ProgramInfo {
  return INFO[program.code] ?? { name: program.nameEn, board: "", blurb: "", main: false };
}

/** Programs in site order: Class 12, 11, 10, then the rest; unknown ones last, by name. */
export function sortPrograms<T extends { code: string; nameEn: string }>(programs: readonly T[]): T[] {
  const rank = (p: T) => {
    const i = ORDER.indexOf(p.code);
    return i === -1 ? ORDER.length : i;
  };
  return [...programs].sort((a, b) => rank(a) - rank(b) || a.nameEn.localeCompare(b.nameEn));
}

/**
 * A subject's name without the class it belongs to ("Physics (Class 12)" → "Physics"), for pages
 * that already say which class they are in.
 */
export function shortName(title: string): string {
  return (
    title
      .replace(/\s*\((?:Class|Grade)s?\s*[\d–-]+\)\s*$/i, "")
      .replace(/\s+कक्षा\s*[०-९\d]+(?:\s*[–-]\s*[०-९\d]+)?\s*$/, "")
      .trim() || title
  );
}

/** "Class 12 (NEB)" for the three main classes; the short name for the rest. */
export function programLabel(program: { code: string; nameEn: string }): string {
  const info = programInfo(program);
  return info.main && info.board ? `${info.name} (${info.board})` : info.name;
}

/**
 * The syllabus line on a class page: "CDC 2078 syllabus" for the board's curricula; nothing for
 * Neponix's own courses ("Open-2082"), whose label is an internal version, not a syllabus.
 */
export function syllabusLabel(versionLabel: string): string | null {
  const label = versionLabel.trim();
  if (!/^CDC\b/i.test(label)) return null;
  const year = label.match(/(\d{4})/)?.[1];
  return year ? `CDC ${year} syllabus` : `${label} syllabus`;
}
