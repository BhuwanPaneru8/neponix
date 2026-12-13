import type { OutlineNode } from "@elearning/contracts";
import { computeTopicMastery, dueTopics } from "@elearning/contracts/mastery";
import { useOutline } from "./data.js";
import { hasLearning, topicsInOrder } from "./outline.js";
import { allResponses, mistakesOf, type PracticeSession, usePractice } from "./practice.js";
import { usePrefs } from "./prefs.js";

/**
 * Today's practice (D-078): one short daily set chosen for this learner, so a student who opens
 * the app knows exactly what to do in ten minutes. In order of value:
 *   1. a few questions they got wrong, to try again;
 *   2. topics due for spaced revision (they are about to forget them);
 *   3. weak topics;
 *   4. what they are learning now, or have just finished.
 * A learner with no history practises the first topics of their subjects.
 */

/** About ten minutes on a phone. */
export const TODAY_SIZE = 8;
const MAX_MISTAKES = 3;
const MAX_NODES = 6;

export interface TodayPlan {
  /** Questions to try again, by item. */
  mistakeIds: string[];
  /** Topics to draw the rest from, best first. */
  nodeIds: string[];
  counts: { mistakes: number; due: number; weak: number; current: number };
}

export interface TodayInput {
  sessions: readonly PracticeSession[];
  /** The learner's readable topics with practice, in syllabus order. */
  practiceTopics: readonly string[];
  doneTopics: readonly string[];
  /** The topic the learner is on now, if any. */
  currentTopic: string | null;
  now?: Date;
}

export function planToday({
  sessions,
  practiceTopics,
  doneTopics,
  currentTopic,
  now = new Date(),
}: TodayInput): TodayPlan {
  const responses = allResponses([...sessions]);
  const masteries = computeTopicMastery(responses);
  const available = new Set(practiceTopics);
  const nodeIds: string[] = [];
  const add = (id: string | null | undefined) => {
    if (id && available.has(id) && !nodeIds.includes(id) && nodeIds.length < MAX_NODES) {
      nodeIds.push(id);
      return true;
    }
    return false;
  };

  const due = dueTopics(masteries, now)
    .slice(0, 3)
    .filter((m) => add(m.nodeId)).length;
  const weak = masteries
    .filter((m) => m.status === "weak")
    .sort((a, b) => a.score - b.score)
    .slice(0, 2)
    .filter((m) => add(m.nodeId)).length;

  // What they are reading now, then the topics they finished most recently.
  const done = new Set(doneTopics);
  const recent = [...practiceTopics].reverse().filter((id) => done.has(id));
  let current = 0;
  for (const id of [currentTopic, ...recent]) if (current < 2 && add(id)) current++;
  // Nothing yet: start at the beginning of their subjects.
  if (nodeIds.length === 0) for (const id of practiceTopics.slice(0, 2)) if (add(id)) current++;

  const mistakeIds = mistakesOf([...sessions])
    .slice(0, MAX_MISTAKES)
    .map((r) => r.itemId);
  return { mistakeIds, nodeIds, counts: { mistakes: mistakeIds.length, due, weak, current } };
}

const localDay = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Whether the learner already finished today's practice, by the phone's own calendar day. */
export function doneToday(sessions: readonly PracticeSession[], now = new Date()): boolean {
  const today = localDay(now);
  return sessions.some(
    (s) => s.kind === "today" && s.finishedAt && localDay(new Date(s.finishedAt)) === today,
  );
}

/** Mistakes first, then topic questions, without repeats, up to the daily size. */
export function mergeToday<Q extends { itemId: string }>(mistakes: readonly Q[], topics: readonly Q[]): Q[] {
  const seen = new Set<string>();
  const out: Q[] = [];
  for (const q of [...mistakes, ...topics]) {
    if (seen.has(q.itemId) || out.length >= TODAY_SIZE) continue;
    seen.add(q.itemId);
    out.push(q);
  }
  return out;
}

/** The learner's topics with practice and their current topic, from the outline and their choices. */
export function todayInputFrom(
  subjects: readonly OutlineNode[],
  prefs: { subjects: readonly string[]; doneTopics: readonly string[]; lastTopic: { id: string } | null },
): Omit<TodayInput, "sessions" | "now"> {
  const mine = prefs.subjects.length > 0 ? subjects.filter((s) => prefs.subjects.includes(s.id)) : subjects;
  const topics = topicsInOrder([...mine]).map(({ topic }) => topic);
  const done = new Set(prefs.doneTopics);
  const current =
    prefs.lastTopic && !done.has(prefs.lastTopic.id)
      ? prefs.lastTopic.id
      : (topics.find((t) => hasLearning(t) && !done.has(t.id))?.id ?? null);
  return {
    practiceTopics: topics.filter((t) => t.counts.practice > 0).map((t) => t.id),
    doneTopics: prefs.doneTopics,
    currentTopic: current,
  };
}

/**
 * Today's plan for this learner, or null while their syllabus loads. Visitors who have not started
 * pass `enabled: false`, so Home does not download a whole class outline for them (D-154).
 */
export function useTodayPlan(enabled = true): { plan: TodayPlan | null; done: boolean } {
  const { outline } = useOutline(enabled);
  const prefs = usePrefs();
  const { sessions } = usePractice();
  const subjects = outline.data?.subjects;
  return {
    plan: subjects ? planToday({ sessions, ...todayInputFrom(subjects, prefs) }) : null,
    done: doneToday(sessions),
  };
}
