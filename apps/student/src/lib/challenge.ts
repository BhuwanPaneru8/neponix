export interface QuizChallenge {
  score: number;
  max: number;
  title?: string | undefined;
}

export type ChallengeOutcome = "beat" | "tied" | "behind";

const PERSONAL_MODES = new Set(["mistakes", "revision", "today"]);

function formatMark(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1)));
}

/** Parses `beat=<score>/<max>` and optional `title` from quiz URL search params. */
export function parseChallenge(params: URLSearchParams): QuizChallenge | null {
  const raw = params.get("beat")?.trim();
  if (!raw) return null;
  const match = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(raw);
  if (!match) return null;
  const score = Number(match[1]);
  const max = Number(match[2]);
  if (!Number.isFinite(score) || !Number.isFinite(max) || max <= 0 || score < 0 || score > max) {
    return null;
  }
  const title = params.get("title")?.trim().slice(0, 80);
  return title ? { score, max, title } : { score, max };
}

/** Builds a shareable practice or custom quiz URL (optionally carrying the sender's `beat` score). */
export function buildChallengeUrl(
  origin: string,
  opts: {
    nodeId: string;
    searchParams?: URLSearchParams | undefined;
    score?: number | undefined;
    max?: number | undefined;
    title?: string | undefined;
  },
): string | null {
  const baseOrigin = origin.replace(/\/+$/, "");
  if (!opts.nodeId || PERSONAL_MODES.has(opts.nodeId)) return null;

  const beatValid =
    opts.score !== undefined &&
    opts.max !== undefined &&
    Number.isFinite(opts.score) &&
    Number.isFinite(opts.max) &&
    opts.max > 0 &&
    opts.score >= 0 &&
    opts.score <= opts.max;
  const cleanTitle = opts.title?.trim().slice(0, 80);

  if (opts.nodeId === "custom") {
    const src = opts.searchParams;
    const nodes = (src?.get("nodes") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (nodes.length === 0) return null;
    const out = new URLSearchParams({
      nodes: nodes.join(","),
      count: src?.get("count")?.trim() || "20",
      minutes: src?.get("minutes")?.trim() || "0",
      focus: "all",
    });
    const diff = src?.get("difficulty")?.trim();
    if (diff) out.set("difficulty", diff);
    if (cleanTitle) out.set("title", cleanTitle);
    if (beatValid) out.set("beat", `${formatMark(opts.score as number)}/${formatMark(opts.max as number)}`);
    return `${baseOrigin}/practice/custom?${out.toString()}`;
  }

  const out = new URLSearchParams();
  if (cleanTitle) out.set("title", cleanTitle);
  if (beatValid) out.set("beat", `${formatMark(opts.score as number)}/${formatMark(opts.max as number)}`);
  const qs = out.toString();
  return `${baseOrigin}/practice/${encodeURIComponent(opts.nodeId)}${qs ? `?${qs}` : ""}`;
}

/** Compares the challenger's percentage against the target score in `challenge`. */
export function evaluateChallenge(challenge: QuizChallenge, score: number, max: number): ChallengeOutcome {
  if (max <= 0) return "behind";
  const actual = score / max;
  const target = challenge.score / challenge.max;
  if (Math.abs(actual - target) <= 1e-6) return "tied";
  return actual > target ? "beat" : "behind";
}
