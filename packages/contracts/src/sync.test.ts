import { describe, expect, it } from "vitest";
import { mergeSyncState, type SyncPracticeSession, SyncPushRequest } from "./sync.js";

const SESSION_A = "11111111-1111-4111-8111-111111111111";
const SESSION_B = "22222222-2222-4222-8222-222222222222";
const RESP_1 = "33333333-3333-4333-8333-333333333333";
const RESP_2 = "44444444-4444-4444-8444-444444444444";
const ITEM_1 = "55555555-5555-4555-8555-555555555555";
const ITEM_2 = "66666666-6666-4666-8666-666666666666";
const VER_1 = "77777777-7777-4777-8777-777777777777";
const NODE_1 = "88888888-8888-4888-8888-888888888888";

function baseSession(overrides: Partial<SyncPracticeSession> = {}): SyncPracticeSession {
  return {
    id: SESSION_A,
    kind: "topic",
    nodeId: NODE_1,
    titleNe: "समुच्चय",
    titleEn: "Sets",
    startedAt: "2026-01-10T09:00:00.000Z",
    finishedAt: null,
    responses: [
      {
        id: RESP_1,
        itemId: ITEM_1,
        versionId: VER_1,
        questionType: "mcq",
        score: 1,
        maxScore: 1,
        marking: "auto",
        answeredAt: "2026-01-10T09:01:00.000Z",
        nodeId: NODE_1,
      },
    ],
    ...overrides,
  };
}

describe("sync contracts & mergeSyncState", () => {
  it("validates half-mark sync payloads and rejects invalid score bounds", () => {
    const valid = SyncPushRequest.parse({
      sessions: [
        baseSession({
          responses: [
            {
              id: RESP_1,
              itemId: ITEM_1,
              versionId: VER_1,
              questionType: "written_saq",
              score: 1.5,
              maxScore: 2,
              marking: "self",
              answeredAt: "2026-01-10T09:01:00.000Z",
              nodeId: NODE_1,
            },
          ],
        }),
      ],
      topicCompletions: [{ nodeId: NODE_1, completedAt: "2026-01-10T09:05:00.000Z" }],
      prefs: { preferredLocale: "ne", districtCode: "ktm" },
    });
    expect(valid.sessions).toHaveLength(1);

    expect(() =>
      SyncPushRequest.parse({
        sessions: [
          baseSession({
            responses: [
              {
                id: RESP_1,
                itemId: ITEM_1,
                versionId: VER_1,
                questionType: "mcq",
                score: 0.3,
                maxScore: 1,
                marking: "auto",
                answeredAt: "2026-01-10T09:01:00.000Z",
                nodeId: NODE_1,
              },
            ],
          }),
        ],
        topicCompletions: [],
      }),
    ).toThrow();
  });

  it("merges sessions idempotently by UUIDv7, unions responses, and applies LWW completions", () => {
    const merged = mergeSyncState(
      {
        sessions: [
          baseSession({
            finishedAt: "2026-01-10T09:10:00.000Z",
            durationSec: 600,
            responses: [
              {
                id: RESP_2,
                itemId: ITEM_2,
                versionId: VER_1,
                questionType: "numeric",
                score: 1,
                maxScore: 1,
                marking: "auto",
                answeredAt: "2026-01-10T09:05:00.000Z",
                nodeId: NODE_1,
              },
            ],
          }),
        ],
        topicCompletions: [
          { nodeId: NODE_1, completedAt: "2026-01-10T09:05:00.000Z", removedAt: "2026-01-10T10:00:00.000Z" },
        ],
      },
      {
        sessions: [
          baseSession(),
          baseSession({
            id: SESSION_B,
            startedAt: "2026-01-11T08:00:00.000Z",
            finishedAt: "2026-01-11T08:04:00.000Z",
            responses: [],
          }),
        ],
        topicCompletions: [{ nodeId: NODE_1, completedAt: "2026-01-10T09:05:00.000Z" }],
      },
    );

    expect(merged.sessions.map((s) => s.id)).toEqual([SESSION_B, SESSION_A]);
    const sessionA = merged.sessions.find((s) => s.id === SESSION_A);
    expect(sessionA?.finishedAt).toBe("2026-01-10T09:10:00.000Z");
    expect(sessionA?.durationSec).toBe(600);
    expect(sessionA?.responses.map((r) => r.id)).toEqual([RESP_1, RESP_2]);
    expect(merged.topicCompletions[0]?.removedAt).toBe("2026-01-10T10:00:00.000Z");
  });
});
