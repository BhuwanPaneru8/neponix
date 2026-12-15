import type { CatalogProgram, OutlineNode, PathNode } from "@elearning/contracts";
import { idFromSegment } from "@elearning/contracts/paths";
import { programInfo, programLabel, shortName, syllabusLabel } from "@elearning/contracts/programs";
import sharp from "sharp";
import { AppError } from "../../lib/errors.js";
import type { LearnService } from "../learn/service.js";
import { clip, escapeHtml } from "./html.js";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export interface ChallengeBeat {
  score: string;
  max: string;
  percent: number;
}

export interface OgCardSpec {
  badge: string;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  footer?: string;
  tone?: "brand" | "challenge";
  challengeScore?: ChallengeBeat;
}

export type OgLearn = Pick<LearnService, "catalog" | "outline" | "nodePage" | "chapterResources">;

export interface PracticeChallengeInfo {
  target: string;
  title: string;
  eyebrow: string;
  nodes: string[];
  beat: ChallengeBeat | null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PERSONAL_MODES = new Set(["mistakes", "revision", "today"]);

const MARK_PATHS = [
  '<path d="M0 0H142L432 380V0H552V592H432L128 195V592H0Z"/>',
  '<path d="M574 0V292H848Z"/>',
  '<path d="M574 300V592H848Z"/>',
].join("");

const FONT_STACK =
  "'DejaVu Sans', 'Inter', 'Helvetica Neue', Arial, 'Noto Sans Devanagari', 'Lohit Devanagari', sans-serif";

const en = (n: Pick<PathNode | OutlineNode, "titleNe" | "titleEn">) => n.titleEn || n.titleNe;
const isNotFound = (e: unknown) => e instanceof AppError && e.status === 404;

function stripControlChars(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= 32 && code !== 127) out += input[i];
  }
  return out;
}

function cleanText(input: string): string {
  return stripControlChars(input.replace(/\s+/g, " ")).trim();
}

function formatMark(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1)));
}

/** Validates numeric `beat=<score>/<max>` pairs so arbitrary strings never render onto cards. */
export function parseChallengeBeat(raw: string | null | undefined): ChallengeBeat | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  const match = /^(\d{1,3}(?:\.\d)?)\/(\d{1,3}(?:\.\d)?)$/.exec(trimmed);
  if (!match) return null;
  const score = Number(match[1]);
  const max = Number(match[2]);
  if (!Number.isFinite(score) || !Number.isFinite(max) || max <= 0 || max > 500 || score < 0 || score > max) {
    return null;
  }
  return {
    score: formatMark(score),
    max: formatMark(max),
    percent: Math.round((score / max) * 100),
  };
}

/** Extracts unique valid UUIDs from a comma-separated `nodes` query value (capped at 20). */
export function parseNodeList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const part of raw.split(",")) {
    const candidate = part.trim();
    if (!UUID.test(candidate) || seen.has(candidate)) continue;
    seen.add(candidate);
    out.push(candidate);
    if (out.length >= 20) break;
  }
  return out;
}

/** Builds the canonical `/v1/seo/og.png` URL path for SSR tags and server-side cache keys. */
export function ogImagePath(pagePath: string, extra?: { beat?: string; nodes?: string }): string {
  const params = new URLSearchParams({ path: pagePath });
  if (extra?.nodes) params.set("nodes", extra.nodes);
  if (extra?.beat) params.set("beat", extra.beat);
  return `/v1/seo/og.png?${params.toString()}`;
}

/** Word-wraps text into at most `maxLines` lines, adding `…` when truncated. */
export function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const clean = cleanText(text);
  if (!clean || maxLines <= 0 || maxChars <= 0) return [];

  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";
  let truncated = false;

  for (let i = 0; i < words.length; i += 1) {
    let word = words[i] ?? "";
    if (!word) continue;

    if (!current) {
      if (word.length > maxChars) {
        if (lines.length === maxLines - 1) {
          lines.push(`${word.slice(0, Math.max(1, maxChars - 1))}…`);
          truncated = true;
          break;
        }
        lines.push(word.slice(0, maxChars));
        word = word.slice(maxChars);
        words[i] = word;
        i -= 1;
        continue;
      }
      current = word;
      continue;
    }

    const combined = `${current} ${word}`;
    if (combined.length <= maxChars) {
      current = combined;
      continue;
    }

    if (lines.length >= maxLines - 1) {
      truncated = true;
      break;
    }
    lines.push(current);
    current = "";
    i -= 1;
  }

  if (current && lines.length < maxLines) {
    if (truncated) {
      const cut = current.slice(0, Math.max(1, maxChars - 1)).trimEnd();
      const space = cut.lastIndexOf(" ");
      const nice = space >= Math.floor(maxChars * 0.5) ? cut.slice(0, space).trimEnd() : cut;
      lines.push(nice.endsWith("…") ? nice : `${nice}…`);
    } else {
      lines.push(current);
    }
  } else if (truncated && lines.length > 0) {
    const last = lines[lines.length - 1] ?? "";
    if (!last.endsWith("…")) {
      lines[lines.length - 1] = `${last.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
    }
  }

  return lines.slice(0, maxLines);
}

/** Renders a 1200x630 high-contrast social preview card SVG using Neponix design tokens. */
export function renderOgSvg(card: OgCardSpec): string {
  const isChallenge = card.tone === "challenge";
  const accent = isChallenge ? "#d86207" : "#111111";
  const badgeBg = isChallenge ? "#fff8eb" : "#f5f5f7";
  const badgeInk = isChallenge ? "#b3440a" : "#111111";

  const badgeText = cleanText(card.badge).toUpperCase();
  const badgeWidth = Math.max(150, Math.min(360, badgeText.length * 13 + 52));
  const badgeX = 1128 - badgeWidth;

  const hasScoreCard = Boolean(card.challengeScore);
  const titleMaxChars = hasScoreCard ? 24 : 34;
  const titleLines = wrapLines(card.title, titleMaxChars, 2);
  const rawTitleLen = cleanText(card.title).length;
  const titleFontSize = hasScoreCard
    ? titleLines.length > 1 || rawTitleLen > 20
      ? 42
      : 50
    : titleLines.length === 1 && rawTitleLen <= 28
      ? 56
      : 48;
  const titleLineHeight = Math.round(titleFontSize * 1.24);

  const eyebrowLine = card.eyebrow ? (wrapLines(card.eyebrow, hasScoreCard ? 36 : 56, 1)[0] ?? "") : "";
  const subtitleLine = card.subtitle ? (wrapLines(card.subtitle, hasScoreCard ? 42 : 66, 1)[0] ?? "") : "";
  const footerLine = wrapLines(card.footer || "Free · नेपाली & English · CDC Syllabus", 62, 1)[0] ?? "";

  const eyebrowY = eyebrowLine ? 222 : 0;
  const firstTitleY = eyebrowLine ? 286 : 254;
  const lastTitleY = firstTitleY + Math.max(0, titleLines.length - 1) * titleLineHeight;
  const subtitleY = lastTitleY + 56;

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="72" y="${firstTitleY + idx * titleLineHeight}" font-family="${FONT_STACK}" font-size="${titleFontSize}" font-weight="800" fill="#151518" letter-spacing="-1">${escapeHtml(line)}</text>`,
    )
    .join("");

  const scoreCardSvg = card.challengeScore
    ? `<g>
        <rect x="835" y="182" width="293" height="292" rx="22" fill="#fff8eb" stroke="#fed98a" stroke-width="2"/>
        <text x="981" y="236" text-anchor="middle" font-family="${FONT_STACK}" font-size="20" font-weight="700" fill="#b3440a" letter-spacing="1.2">TARGET SCORE</text>
        <text x="981" y="338" text-anchor="middle" font-family="${FONT_STACK}" font-size="64" font-weight="800" fill="#151518" letter-spacing="-1">${escapeHtml(`${card.challengeScore.score} / ${card.challengeScore.max}`)}</text>
        <rect x="891" y="382" width="180" height="44" rx="22" fill="#d86207"/>
        <text x="981" y="411" text-anchor="middle" font-family="${FONT_STACK}" font-size="22" font-weight="700" fill="#ffffff">${escapeHtml(`${card.challengeScore.percent}% to beat`)}</text>
      </g>`
    : "";

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">`,
    `<rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="#fbfbfc"/>`,
    `<rect width="${OG_WIDTH}" height="12" fill="${accent}"/>`,
    '<g fill="#1d1d1f" transform="translate(72 64) scale(0.088)">',
    MARK_PATHS,
    "</g>",
    `<text x="164" y="106" font-family="${FONT_STACK}" font-size="38" font-weight="800" fill="#151518" letter-spacing="-0.8">Neponix</text>`,
    `<rect x="${badgeX}" y="66" width="${badgeWidth}" height="46" rx="23" fill="${badgeBg}"/>`,
    `<text x="${badgeX + badgeWidth / 2}" y="96" text-anchor="middle" font-family="${FONT_STACK}" font-size="18" font-weight="700" fill="${badgeInk}" letter-spacing="0.8">${escapeHtml(badgeText)}</text>`,
    '<line x1="72" y1="142" x2="1128" y2="142" stroke="#e2e2e7" stroke-width="2"/>',
    eyebrowLine
      ? `<text x="72" y="${eyebrowY}" font-family="${FONT_STACK}" font-size="26" font-weight="600" fill="#50505a">${escapeHtml(eyebrowLine)}</text>`
      : "",
    titleSvg,
    subtitleLine
      ? `<text x="72" y="${subtitleY}" font-family="${FONT_STACK}" font-size="28" font-weight="500" fill="#50505a">${escapeHtml(subtitleLine)}</text>`
      : "",
    scoreCardSvg,
    '<line x1="72" y1="520" x2="1128" y2="520" stroke="#e2e2e7" stroke-width="2"/>',
    `<text x="72" y="572" font-family="${FONT_STACK}" font-size="24" font-weight="600" fill="#50505a">${escapeHtml(footerLine)}</text>`,
    `<text x="1128" y="572" text-anchor="end" font-family="${FONT_STACK}" font-size="26" font-weight="700" fill="${accent}">neponix.com</text>`,
    "</svg>",
  ].join("");
}

/** Rasterizes an `OgCardSpec` into a 1200x630 PNG buffer. */
export async function renderOgPng(card: OgCardSpec): Promise<Buffer> {
  return sharp(Buffer.from(renderOgSvg(card), "utf8"))
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function programOf(learn: OgLearn, curriculumId: string): Promise<CatalogProgram | undefined> {
  return (await learn.catalog()).programs.find((p) => p.curriculumId === curriculumId);
}

/** Resolves published metadata for `/practice/:nodeId` or `/practice/custom?nodes=...` without reading arbitrary query titles. */
export async function resolvePracticeChallenge(
  learn: OgLearn,
  target: string,
  query?: URLSearchParams,
): Promise<PracticeChallengeInfo | null> {
  if (!target || PERSONAL_MODES.has(target)) return null;
  const beat = parseChallengeBeat(query?.get("beat"));

  if (target === "custom") {
    const nodes = parseNodeList(query?.get("nodes"));
    const firstId = nodes[0];
    if (!firstId) return null;
    try {
      const first = await learn.nodePage(firstId);
      const program = await programOf(learn, first.node.curriculumId);
      const subject = first.path[0] ?? (first.node.kind === "subject" ? first.node : undefined);
      const title = nodes.length > 1 ? `${en(first.node)} + ${nodes.length - 1} more` : en(first.node);
      const eyebrow =
        [program ? programInfo(program).name : "", subject ? shortName(en(subject)) : ""]
          .filter(Boolean)
          .join(" · ") || "Custom Practice Quiz";
      return { target: "custom", title, eyebrow, nodes, beat };
    } catch (e) {
      if (isNotFound(e)) return null;
      throw e;
    }
  }

  if (!UUID.test(target)) return null;
  try {
    const page = await learn.nodePage(target);
    const program = await programOf(learn, page.node.curriculumId);
    const subject = page.path[0];
    const eyebrow = [program ? programInfo(program).name : "", subject ? shortName(en(subject)) : ""]
      .filter(Boolean)
      .join(" · ");
    return { target, title: en(page.node), eyebrow, nodes: [], beat };
  } catch (e) {
    if (isNotFound(e)) return null;
    throw e;
  }
}

const STATIC_CARDS: Record<string, OgCardSpec> = {
  "/gpa-calculator": {
    badge: "GPA CALCULATOR",
    eyebrow: "CDC 2078 Letter Grading",
    title: "SEE & NEB GPA Calculator",
    subtitle: "Instant GPA & NG check (35% Theory / 40% Practical)",
    footer: "Free · Works offline",
  },
  "/exam-calendar": {
    badge: "EXAM CALENDAR",
    eyebrow: "BS 2075–2086 Converter",
    title: "Nepal Exam Calendar & BS–AD Dates",
    subtitle: "Live countdowns for SEE, NEB, IOE, CEE, CMAT & Loksewa",
    footer: "Free · Offline BS–AD calendar",
  },
  "/model-papers": {
    badge: "MODEL PAPERS",
    eyebrow: "SEE · Class 11 · Class 12",
    title: "Board Model Question Papers",
    subtitle: "Model papers with full solutions by class and subject",
    footer: "Free PDFs & online reader",
  },
  "/exams": {
    badge: "MOCK TESTS",
    eyebrow: "Board Exam Pattern",
    title: "Timed Mock Tests for SEE & NEB",
    subtitle: "Instant marking with step-by-step explanations",
    footer: "Free · SEE, NEB, IOE, CEE & Loksewa",
  },
  "/tests": {
    badge: "PRACTICE TESTS",
    eyebrow: "Chapter-wise & Custom Quizzes",
    title: "Practice Tests for Class 10, 11 & 12",
    subtitle: "Build custom tests, track mistakes & challenge friends",
    footer: "Free · नेपाली & English",
  },
};

/** Resolves an OG card spec strictly from published DB entities, static tools, or validated challenge targets. */
export async function resolveOgCard(
  learn: OgLearn,
  rawPath: string,
  query?: URLSearchParams,
): Promise<OgCardSpec | null> {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const staticCard = STATIC_CARDS[path];
  if (staticCard) return staticCard;

  const [, section, rawId, extra] = path.split("/");
  if (extra !== undefined || !rawId) return null;

  let id: string;
  try {
    id = decodeURIComponent(rawId);
  } catch {
    return null;
  }

  if (section === "practice") {
    const challenge = await resolvePracticeChallenge(learn, id, query);
    if (!challenge) return null;
    const isCustom = challenge.target === "custom";
    return {
      tone: "challenge",
      badge: challenge.beat ? "QUIZ CHALLENGE" : isCustom ? "CUSTOM QUIZ" : "PRACTICE QUIZ",
      eyebrow: challenge.eyebrow,
      title: challenge.title,
      subtitle: challenge.beat
        ? "A friend challenged you — can you beat their score?"
        : isCustom
          ? "Take this custom practice quiz on Neponix"
          : "Test yourself with instant answers and explanations",
      footer: "Free · Instant answers & explanations",
      ...(challenge.beat ? { challengeScore: challenge.beat } : {}),
    };
  }

  try {
    if (section === "classes") {
      const program = (await learn.catalog()).programs.find((p) => p.code === id);
      if (!program) return null;
      const outline = await learn.outline(program.curriculumId);
      const count = outline.subjects.length;
      return {
        badge: "CLASS HUB",
        eyebrow: syllabusLabel(program.versionLabel) || "Nepal Curriculum",
        title: programLabel(program),
        subtitle: clip(outline.subjects.map(en).join(", "), 64),
        footer: `${count} ${count === 1 ? "subject" : "subjects"} · Free notes, model papers & practice`,
      };
    }

    const uuid = idFromSegment(id);
    if (!uuid || !UUID.test(uuid)) return null;

    if (section === "subjects") {
      const page = await learn.nodePage(uuid);
      const program = await programOf(learn, page.node.curriculumId);
      if (!program) return null;
      const titleEn = en(page.node);
      const chapterCount = page.children.length;
      return {
        badge: "SUBJECT",
        eyebrow: programLabel(program),
        title: titleEn,
        ...(page.node.titleNe && page.node.titleNe !== titleEn ? { subtitle: page.node.titleNe } : {}),
        footer: `${chapterCount} ${chapterCount === 1 ? "chapter" : "chapters"} · Free notes & practice`,
      };
    }

    if (section === "chapters") {
      const res = await learn.chapterResources(uuid);
      const program = await programOf(learn, res.chapter.curriculumId);
      if (!program) return null;
      const subject = res.path[0];
      const titleEn = en(res.chapter);
      const stats = [
        res.notes.length > 0 ? `${res.notes.length} ${res.notes.length === 1 ? "note" : "notes"}` : "",
        res.examples.length > 0
          ? `${res.examples.length} solved ${res.examples.length === 1 ? "example" : "examples"}`
          : "",
        res.files.length > 0 ? `${res.files.length} ${res.files.length === 1 ? "PDF" : "PDFs"}` : "",
        res.practice.total > 0 ? `${res.practice.total} questions` : "",
      ].filter(Boolean);
      return {
        badge: "CHAPTER NOTES",
        eyebrow: [programInfo(program).name, subject ? shortName(en(subject)) : ""]
          .filter(Boolean)
          .join(" · "),
        title: titleEn,
        ...(res.chapter.titleNe && res.chapter.titleNe !== titleEn ? { subtitle: res.chapter.titleNe } : {}),
        footer: stats.length > 0 ? `${stats.join(" · ")} · Free` : "Free chapter notes & practice",
      };
    }

    if (section === "learn") {
      const page = await learn.nodePage(uuid);
      const program = await programOf(learn, page.node.curriculumId);
      if (!program) return null;
      const [subject, ...rest] = page.path;
      const chapter = rest.find((n) => n.kind === "chapter" || n.kind === "unit");
      const titleEn = en(page.node);
      return {
        badge: "TOPIC LESSON",
        eyebrow: [
          programInfo(program).name,
          subject ? shortName(en(subject)) : "",
          chapter ? en(chapter) : "",
        ]
          .filter(Boolean)
          .join(" · "),
        title: titleEn,
        ...(page.node.titleNe && page.node.titleNe !== titleEn ? { subtitle: page.node.titleNe } : {}),
        footer: "Free lesson, key points & practice",
      };
    }
  } catch (e) {
    if (isNotFound(e)) return null;
    throw e;
  }

  return null;
}
