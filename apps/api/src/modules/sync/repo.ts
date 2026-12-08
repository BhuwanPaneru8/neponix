import type {
  SyncPracticeResponse,
  SyncPracticeSession,
  SyncPrefs,
  SyncPullResponse,
  SyncSavedItem,
  SyncTopicCompletion,
} from "@elearning/contracts";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { Queryable, Tx } from "../../db/client.js";
import {
  learnerResponses,
  learnerSaved,
  learnerSessions,
  learnerTopicProgress,
  profiles,
} from "../../db/schema/index.js";

const MAX_PULL_SESSIONS = 100;

export async function upsertSessionsAndResponses(
  tx: Tx,
  userId: string,
  sessions: readonly SyncPracticeSession[],
): Promise<{ acceptedSessions: number; acceptedResponses: number }> {
  if (sessions.length === 0) return { acceptedSessions: 0, acceptedResponses: 0 };

  let acceptedSessions = 0;
  const now = new Date();

  for (const s of sessions) {
    const inserted = await tx
      .insert(learnerSessions)
      .values({
        id: s.id,
        userId,
        kind: s.kind,
        nodeId: s.nodeId,
        mockPaperId: s.mockPaperId ?? null,
        durationSec: s.durationSec ?? null,
        titleNe: s.titleNe,
        titleEn: s.titleEn,
        startedAt: new Date(s.startedAt),
        finishedAt: s.finishedAt ? new Date(s.finishedAt) : null,
        syncedAt: now,
      })
      .onConflictDoNothing({ target: learnerSessions.id })
      .returning({ id: learnerSessions.id });
    acceptedSessions += inserted.length;

    if (inserted.length === 0 && (s.finishedAt !== null || s.durationSec !== undefined)) {
      await tx
        .update(learnerSessions)
        .set({
          ...(s.finishedAt !== null ? { finishedAt: new Date(s.finishedAt) } : {}),
          ...(s.durationSec !== undefined ? { durationSec: s.durationSec } : {}),
          syncedAt: now,
        })
        .where(and(eq(learnerSessions.id, s.id), eq(learnerSessions.userId, userId)));
    }
  }

  // Only accept responses targeting sessions owned by this user (prevents cross-user UUID spoofing).
  const candidateIds = sessions.map((s) => s.id);
  const ownedRows = await tx
    .select({ id: learnerSessions.id })
    .from(learnerSessions)
    .where(and(inArray(learnerSessions.id, candidateIds), eq(learnerSessions.userId, userId)));
  const ownedSet = new Set(ownedRows.map((r) => r.id));

  const responseRows = sessions
    .filter((s) => ownedSet.has(s.id))
    .flatMap((s) =>
      s.responses.map((r) => ({
        id: r.id,
        sessionId: s.id,
        userId,
        itemId: r.itemId,
        itemVersionId: r.versionId,
        nodeId: r.nodeId,
        questionType: r.questionType,
        scoreX2: Math.round(r.score * 2),
        maxScoreX2: Math.round(r.maxScore * 2),
        marking: r.marking,
        answeredAt: new Date(r.answeredAt),
      })),
    );

  if (responseRows.length === 0) return { acceptedSessions, acceptedResponses: 0 };

  const insertedResponses = await tx
    .insert(learnerResponses)
    .values(responseRows)
    .onConflictDoNothing({ target: learnerResponses.id })
    .returning({ id: learnerResponses.id });

  return { acceptedSessions, acceptedResponses: insertedResponses.length };
}

/** Saved topics and chapters (D-080): the newest change (save or un-save) wins, as for completions. */
export async function upsertSaved(tx: Tx, userId: string, items: readonly SyncSavedItem[]): Promise<number> {
  let accepted = 0;
  const now = new Date();
  for (const item of items) {
    const savedDate = new Date(item.savedAt);
    const removedDate = item.removedAt ? new Date(item.removedAt) : null;
    const incoming = removedDate && removedDate > savedDate ? removedDate : savedDate;
    const rows = await tx
      .insert(learnerSaved)
      .values({
        userId,
        nodeId: item.nodeId,
        kind: item.kind,
        savedAt: savedDate,
        removedAt: removedDate,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: [learnerSaved.userId, learnerSaved.nodeId],
        set: { kind: item.kind, savedAt: savedDate, removedAt: removedDate, updatedAt: now },
        setWhere: sql`${incoming.toISOString()}::timestamptz >= GREATEST(${learnerSaved.savedAt}, COALESCE(${learnerSaved.removedAt}, ${learnerSaved.savedAt}))`,
      })
      .returning({ nodeId: learnerSaved.nodeId });
    accepted += rows.length;
  }
  return accepted;
}

export async function upsertTopicCompletions(
  tx: Tx,
  userId: string,
  completions: readonly SyncTopicCompletion[],
): Promise<number> {
  let acceptedCompletions = 0;
  const now = new Date();

  for (const c of completions) {
    const completedDate = new Date(c.completedAt);
    const removedDate = c.removedAt ? new Date(c.removedAt) : null;
    const incomingEffective = removedDate && removedDate > completedDate ? removedDate : completedDate;

    const rows = await tx
      .insert(learnerTopicProgress)
      .values({
        userId,
        nodeId: c.nodeId,
        completedAt: completedDate,
        removedAt: removedDate,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: [learnerTopicProgress.userId, learnerTopicProgress.nodeId],
        set: {
          completedAt: completedDate,
          removedAt: removedDate,
          updatedAt: now,
        },
        setWhere: sql`${incomingEffective.toISOString()}::timestamptz >= GREATEST(${learnerTopicProgress.completedAt}, COALESCE(${learnerTopicProgress.removedAt}, ${learnerTopicProgress.completedAt}))`,
      })
      .returning({ nodeId: learnerTopicProgress.nodeId });
    acceptedCompletions += rows.length;
  }

  return acceptedCompletions;
}

export async function upsertProfilePrefs(tx: Tx, userId: string, prefs: SyncPrefs): Promise<void> {
  if (
    prefs.preferredLocale === undefined &&
    prefs.schoolName === undefined &&
    prefs.districtCode === undefined
  ) {
    return;
  }
  const updateSet: Record<string, unknown> = { updatedAt: new Date() };
  if (prefs.preferredLocale !== undefined) updateSet.preferredLocale = prefs.preferredLocale;
  if (prefs.schoolName !== undefined) updateSet.schoolName = prefs.schoolName || null;
  if (prefs.districtCode !== undefined) updateSet.districtCode = prefs.districtCode || null;

  await tx
    .insert(profiles)
    .values({
      userId,
      preferredLocale: prefs.preferredLocale ?? "ne",
      schoolName: prefs.schoolName || null,
      districtCode: prefs.districtCode || null,
    })
    .onConflictDoUpdate({
      target: profiles.userId,
      set: updateSet,
    });
}

/** A learner's synced state. `limit: null` returns every session (used by the data export, D-066). */
export async function pullUserState(
  q: Queryable,
  userId: string,
  { limit = MAX_PULL_SESSIONS }: { limit?: number | null } = {},
): Promise<SyncPullResponse> {
  const sessionQuery = q
    .select()
    .from(learnerSessions)
    .where(eq(learnerSessions.userId, userId))
    .orderBy(desc(learnerSessions.startedAt));
  const sessionRows = limit === null ? await sessionQuery : await sessionQuery.limit(limit);

  const sessionIds = sessionRows.map((s) => s.id);
  const responseRows =
    sessionIds.length > 0
      ? await q
          .select()
          .from(learnerResponses)
          .where(and(inArray(learnerResponses.sessionId, sessionIds), eq(learnerResponses.userId, userId)))
          .orderBy(asc(learnerResponses.answeredAt))
      : [];

  const responsesBySession = new Map<string, SyncPracticeResponse[]>();
  for (const r of responseRows) {
    const list = responsesBySession.get(r.sessionId) ?? [];
    list.push({
      id: r.id,
      itemId: r.itemId,
      versionId: r.itemVersionId,
      questionType: r.questionType as SyncPracticeResponse["questionType"],
      score: r.scoreX2 / 2,
      maxScore: r.maxScoreX2 / 2,
      marking: r.marking as SyncPracticeResponse["marking"],
      answeredAt: r.answeredAt.toISOString(),
      nodeId: r.nodeId,
    });
    responsesBySession.set(r.sessionId, list);
  }

  const sessions: SyncPracticeSession[] = sessionRows.map((s) => ({
    id: s.id,
    kind: s.kind as SyncPracticeSession["kind"],
    nodeId: s.nodeId,
    ...(s.mockPaperId !== null ? { mockPaperId: s.mockPaperId } : {}),
    ...(s.durationSec !== null ? { durationSec: s.durationSec } : {}),
    titleNe: s.titleNe,
    titleEn: s.titleEn,
    startedAt: s.startedAt.toISOString(),
    finishedAt: s.finishedAt ? s.finishedAt.toISOString() : null,
    responses: responsesBySession.get(s.id) ?? [],
  }));

  const progressRows = await q
    .select()
    .from(learnerTopicProgress)
    .where(eq(learnerTopicProgress.userId, userId));

  const topicCompletions: SyncTopicCompletion[] = progressRows.map((p) => ({
    nodeId: p.nodeId,
    completedAt: p.completedAt.toISOString(),
    ...(p.removedAt !== null ? { removedAt: p.removedAt.toISOString() } : {}),
  }));

  const savedRows = await q.select().from(learnerSaved).where(eq(learnerSaved.userId, userId));
  const saved: SyncSavedItem[] = savedRows.map((s) => ({
    nodeId: s.nodeId,
    kind: s.kind as SyncSavedItem["kind"],
    savedAt: s.savedAt.toISOString(),
    ...(s.removedAt !== null ? { removedAt: s.removedAt.toISOString() } : {}),
  }));

  return {
    serverTime: new Date().toISOString(),
    sessions,
    topicCompletions,
    saved,
  };
}

/**
 * How learners have answered each question (D-138): auto-marked answers only, since self-marked
 * written answers say less about a question's difficulty. Used to calibrate difficulty, never to
 * identify anyone: only counts leave this function.
 */
export async function crowdStats(
  t: Queryable,
  itemIds: readonly string[],
): Promise<Map<string, { attempts: number; correct: number }>> {
  const out = new Map<string, { attempts: number; correct: number }>();
  for (let i = 0; i < itemIds.length; i += 5000) {
    const chunk = itemIds.slice(i, i + 5000);
    const rows = await t
      .select({
        itemId: learnerResponses.itemId,
        attempts: sql<number>`count(*)::int`,
        correct: sql<number>`count(*) filter (where ${learnerResponses.scoreX2} = ${learnerResponses.maxScoreX2})::int`,
      })
      .from(learnerResponses)
      .where(and(inArray(learnerResponses.itemId, chunk), eq(learnerResponses.marking, "auto")))
      .groupBy(learnerResponses.itemId);
    for (const r of rows) out.set(r.itemId, { attempts: r.attempts, correct: r.correct });
  }
  return out;
}
