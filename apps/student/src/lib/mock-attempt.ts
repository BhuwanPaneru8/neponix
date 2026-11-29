/**
 * An unfinished mock exam, saved on the phone as the learner goes (D-069), so closing the app,
 * a reload or a dropped connection never loses the attempt. One attempt per paper; the timer is
 * wall-clock (`endsAt`), so it keeps running while the learner is away, as in a real exam.
 */
export interface MockAttempt {
  mockId: string;
  sessionId: string;
  startedAt: string;
  endsAt: string;
  index: number;
  mcqChoices: Record<string, string>;
  textInputs: Record<string, string>;
  writtenDone: Record<string, boolean>;
}

const KEY = "learn.mock-attempts.v1";
/** An attempt older than this after its end time is stale and quietly dropped. */
const KEEP_AFTER_END_MS = 24 * 60 * 60 * 1000;

function readAll(): Record<string, MockAttempt> {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}") as unknown;
    return raw && typeof raw === "object" ? (raw as Record<string, MockAttempt>) : {};
  } catch {
    return {};
  }
}

function writeAll(all: Record<string, MockAttempt>) {
  try {
    if (Object.keys(all).length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // Storage full or blocked: the exam still works, it just can't be resumed.
  }
}

export function loadMockAttempt(mockId: string, now = Date.now()): MockAttempt | null {
  const attempt = readAll()[mockId];
  if (!attempt || attempt.mockId !== mockId) return null;
  if (now - Date.parse(attempt.endsAt) > KEEP_AFTER_END_MS) {
    clearMockAttempt(mockId);
    return null;
  }
  return attempt;
}

export function saveMockAttempt(attempt: MockAttempt) {
  writeAll({ ...readAll(), [attempt.mockId]: attempt });
}

export function clearMockAttempt(mockId: string) {
  const all = readAll();
  delete all[mockId];
  writeAll(all);
}

/** Whole seconds left, never negative. */
export function secondsLeft(endsAt: string, now = Date.now()): number {
  return Math.max(0, Math.ceil((Date.parse(endsAt) - now) / 1000));
}
