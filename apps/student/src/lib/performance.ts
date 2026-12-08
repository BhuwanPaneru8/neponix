import type { DifficultyBand, OutlineNode } from "@elearning/contracts";
import { computeStudyActivity, nepalDayKey } from "./activity.js";
import type { ItemRecord } from "./ledger.js";
import type { PracticeSession } from "./practice.js";

/**
 * The learner's performance (D-138), from what they answered: how much, how well, how steadily,
 * at which difficulty, and in which subjects and chapters. Pure, so every number is tested.
 * Counts are of answers (or questions), never of time spent (charter Part C).
 */

const DAY_S = 86_400;
const INTERVALS = [600, 1 * DAY_S, 3 * DAY_S, 7 * DAY_S, 16 * DAY_S, 35 * DAY_S];
const BANDS: readonly DifficultyBand[] = ["easy", "medium", "hard"];

export interface SubjectPerformance {
  subject: OutlineNode;
  /** Questions in the bank under this subject, and how many of them the learner answered. */
  total: number;
  practised: number;
  /** Share of answers fully right, or null before any. */
  accuracy: number | null;
}

export interface ChapterPerformance {
  chapter: OutlineNode;
  subject: OutlineNode;
  right: number;
  answers: number;
  accuracy: number;
}

export interface Performance {
  answered: number;
  accuracy: number | null;
  streak: number;
  /** Answers and accuracy in the last 7 days and the 7 before (for "+5 points on last week"). */
  week: { answered: number; accuracy: number | null; previous: number | null };
  /** The last 84 days, oldest first: answers per Nepal day. */
  days: { day: string; answers: number }[];
  byLevel: { band: DifficultyBand; right: number; answers: number }[];
  subjects: SubjectPerformance[];
  /** Chapters with at least 3 answers, weakest first. */
  chapters: ChapterPerformance[];
  /** Questions whose latest answer was wrong, and right answers due for review again. */
  mistakes: number;
  due: number;
}

/** Every node under each subject, mapped to its subject and to the chapter it sits in. */
function placesOf(subjects: readonly OutlineNode[]) {
  const map = new Map<string, { subject: OutlineNode; chapter: OutlineNode | null }>();
  for (const subject of subjects) {
    map.set(subject.id, { subject, chapter: null });
    for (const chapter of subject.children) {
      const stack = [chapter];
      while (stack.length > 0) {
        const node = stack.pop() as OutlineNode;
        map.set(node.id, { subject, chapter });
        stack.push(...node.children);
      }
    }
  }
  return map;
}

export function computePerformance(
  items: Readonly<Record<string, ItemRecord>>,
  sessions: readonly PracticeSession[],
  subjects: readonly OutlineNode[],
  now = new Date(),
): Performance {
  const records = Object.values(items);
  const nowS = Math.floor(now.getTime() / 1000);
  const answered = records.reduce((n, r) => n + r.a, 0);
  const right = records.reduce((n, r) => n + Math.min(r.c, r.a), 0);

  // Days and weeks come from the sessions on this phone: every answer, with its time.
  const responses = sessions.flatMap((s) => s.responses).filter((r) => r.maxScore > 0);
  const perDay = new Map<string, number>();
  for (const r of responses) {
    const key = nepalDayKey(r.answeredAt);
    perDay.set(key, (perDay.get(key) ?? 0) + 1);
  }
  const days = Array.from({ length: 84 }, (_, i) => {
    const day = nepalDayKey(new Date(now.getTime() - (83 - i) * DAY_S * 1000));
    return { day, answers: perDay.get(day) ?? 0 };
  });
  const within = (from: number, to: number) => {
    const rs = responses.filter((r) => {
      const age = nowS - Date.parse(r.answeredAt) / 1000;
      return age >= from * DAY_S && age < to * DAY_S;
    });
    const ok = rs.filter((r) => r.score >= r.maxScore).length;
    return { answered: rs.length, accuracy: rs.length > 0 ? ok / rs.length : null };
  };
  const thisWeek = within(0, 7);
  const lastWeek = within(7, 14);

  const byLevel = BANDS.map((band) => {
    const rs = records.filter((r) => r.d === band);
    return {
      band,
      right: rs.reduce((n, r) => n + Math.min(r.c, r.a), 0),
      answers: rs.reduce((n, r) => n + r.a, 0),
    };
  }).filter((l) => l.answers > 0);

  const places = placesOf(subjects);
  const perSubject = new Map<string, { practised: number; right: number; answers: number }>();
  const perChapter = new Map<
    string,
    { chapter: OutlineNode; subject: OutlineNode; right: number; answers: number }
  >();
  for (const r of records) {
    const place = r.n ? places.get(r.n) : undefined;
    if (!place) continue;
    const s = perSubject.get(place.subject.id) ?? { practised: 0, right: 0, answers: 0 };
    s.practised += 1;
    s.right += Math.min(r.c, r.a);
    s.answers += r.a;
    perSubject.set(place.subject.id, s);
    if (place.chapter) {
      const c = perChapter.get(place.chapter.id) ?? {
        chapter: place.chapter,
        subject: place.subject,
        right: 0,
        answers: 0,
      };
      c.right += Math.min(r.c, r.a);
      c.answers += r.a;
      perChapter.set(place.chapter.id, c);
    }
  }

  return {
    answered,
    accuracy: answered > 0 ? right / answered : null,
    streak: computeStudyActivity(sessions as PracticeSession[], now).streakDays,
    week: { answered: thisWeek.answered, accuracy: thisWeek.accuracy, previous: lastWeek.accuracy },
    days,
    byLevel,
    subjects: subjects
      .filter((s) => s.counts.practice > 0)
      .map((subject) => {
        const s = perSubject.get(subject.id);
        return {
          subject,
          total: subject.counts.practice,
          practised: Math.min(s?.practised ?? 0, subject.counts.practice),
          accuracy: s && s.answers > 0 ? s.right / s.answers : null,
        };
      }),
    chapters: [...perChapter.values()]
      .filter((c) => c.answers >= 3)
      .map((c) => ({ ...c, accuracy: c.right / c.answers }))
      .sort((a, b) => a.accuracy - b.accuracy || b.answers - a.answers),
    mistakes: records.filter((r) => r.l === 0).length,
    due: records.filter((r) => r.l === 1 && nowS - r.t >= (INTERVALS[Math.min(r.s, 5)] ?? 35 * DAY_S)).length,
  };
}
