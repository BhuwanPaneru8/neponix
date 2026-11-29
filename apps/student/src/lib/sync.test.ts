import type { SyncPushResponse } from "@elearning/contracts";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearPractice,
  getPracticeSessions,
  recordResponse,
  reloadPractice,
  startSession,
} from "./practice.js";
import {
  getPrefs,
  reloadPrefs,
  resetPrefs,
  savedList,
  toggleSaved,
  toggleTopicDone,
  updatePrefs,
} from "./prefs.js";
import {
  clearSyncMeta,
  getLastSyncedAt,
  localToSyncPayload,
  mergeLocalAndRemoteSessions,
  syncNow,
} from "./sync.js";

const SESSION_LOCAL = "11111111-1111-4111-8111-111111111111";
const SESSION_REMOTE = "22222222-2222-4222-8222-222222222222";
const RESP_LOCAL = "33333333-3333-4333-8333-333333333333";
const RESP_REMOTE = "44444444-4444-4444-8444-444444444444";
const NODE_A = "55555555-5555-4555-8555-555555555555";
const NODE_B = "66666666-6666-4666-8666-666666666666";
const ITEM_1 = "77777777-7777-4777-8777-777777777777";
const VER_1 = "88888888-8888-4888-8888-888888888888";

describe("student sync client", () => {
  beforeEach(() => {
    localStorage.clear();
    clearSyncMeta();
    resetPrefs();
    clearPractice();
    reloadPrefs();
    reloadPractice();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("maps local sessions and both logged & legacy topic completions into SyncPushRequest", () => {
    updatePrefs({ locale: "en", school: "Durbar High", district: "ktm", doneTopics: [NODE_A] });
    toggleTopicDone(NODE_B, true);
    startSession({
      id: SESSION_LOCAL,
      kind: "topic",
      nodeId: NODE_A,
      title: { ne: "समुच्चय", en: "Sets" },
      startedAt: "2026-01-12T08:00:00.000Z",
    });
    recordResponse(SESSION_LOCAL, {
      id: RESP_LOCAL,
      itemId: ITEM_1,
      versionId: VER_1,
      questionType: "written_saq",
      score: 1.5,
      maxScore: 2,
      marking: "self",
      answeredAt: "2026-01-12T08:02:00.000Z",
      preview: { en: [{ t: "text", v: "Keep me local" }] },
      nodeId: NODE_A,
    });

    const payload = localToSyncPayload(getPracticeSessions(), getPrefs());
    expect(payload.sessions).toHaveLength(1);
    expect(payload.sessions[0]?.titleEn).toBe("Sets");
    expect(payload.sessions[0]?.responses[0]?.score).toBe(1.5);
    expect(payload.topicCompletions.map((c) => c.nodeId).sort()).toEqual([NODE_A, NODE_B].sort());
    expect(payload.prefs).toEqual({
      preferredLocale: "en",
      schoolName: "Durbar High",
      districtCode: "ktm",
    });
  });

  it("preserves local inline question previews when merging overlapping remote sessions", () => {
    const merged = mergeLocalAndRemoteSessions(
      [
        {
          id: SESSION_LOCAL,
          kind: "topic",
          nodeId: NODE_A,
          title: { ne: "समुच्चय", en: "Sets" },
          startedAt: "2026-01-12T08:00:00.000Z",
          finishedAt: null,
          responses: [
            {
              id: RESP_LOCAL,
              itemId: ITEM_1,
              versionId: VER_1,
              questionType: "mcq",
              score: 1,
              maxScore: 1,
              marking: "auto",
              answeredAt: "2026-01-12T08:01:00.000Z",
              preview: { en: [{ t: "text", v: "Local inline preview" }] },
              nodeId: NODE_A,
            },
          ],
        },
      ],
      [
        {
          id: SESSION_LOCAL,
          kind: "topic",
          nodeId: NODE_A,
          titleNe: "समुच्चय",
          titleEn: "Sets",
          startedAt: "2026-01-12T08:00:00.000Z",
          finishedAt: "2026-01-12T08:05:00.000Z",
          durationSec: 300,
          responses: [
            {
              id: RESP_LOCAL,
              itemId: ITEM_1,
              versionId: VER_1,
              questionType: "mcq",
              score: 1,
              maxScore: 1,
              marking: "auto",
              answeredAt: "2026-01-12T08:01:00.000Z",
              nodeId: NODE_A,
            },
          ],
        },
        {
          id: SESSION_REMOTE,
          kind: "topic",
          nodeId: NODE_B,
          titleNe: "क्षेत्रमिति",
          titleEn: "Mensuration",
          startedAt: "2026-01-13T09:00:00.000Z",
          finishedAt: "2026-01-13T09:04:00.000Z",
          responses: [
            {
              id: RESP_REMOTE,
              itemId: ITEM_1,
              versionId: VER_1,
              questionType: "numeric",
              score: 2,
              maxScore: 2,
              marking: "auto",
              answeredAt: "2026-01-13T09:02:00.000Z",
              nodeId: NODE_B,
            },
          ],
        },
      ],
    );

    expect(merged.map((s) => s.id)).toEqual([SESSION_REMOTE, SESSION_LOCAL]);
    expect(merged[1]?.finishedAt).toBe("2026-01-12T08:05:00.000Z");
    expect(merged[1]?.responses[0]?.preview.en).toEqual([{ t: "text", v: "Local inline preview" }]);
  });

  it("pushes local state via POST /v1/sync and applies merged server state", async () => {
    toggleTopicDone(NODE_A, true);
    const serverResponse: SyncPushResponse = {
      acceptedSessions: 0,
      acceptedResponses: 0,
      acceptedCompletions: 1,
      serverTime: "2026-01-14T10:00:00.000Z",
      state: {
        serverTime: "2026-01-14T10:00:00.000Z",
        sessions: [
          {
            id: SESSION_REMOTE,
            kind: "topic",
            nodeId: NODE_B,
            titleNe: "बीजगणित",
            titleEn: "Algebra",
            startedAt: "2026-01-14T09:50:00.000Z",
            finishedAt: "2026-01-14T09:55:00.000Z",
            responses: [],
          },
        ],
        topicCompletions: [{ nodeId: NODE_B, completedAt: "2026-01-14T09:55:00.000Z" }],
        // Saved on another phone (D-080).
        saved: [{ nodeId: NODE_B, kind: "chapter", savedAt: "2026-01-14T09:56:00.000Z" }],
      },
    };

    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(serverResponse), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    toggleSaved(NODE_A, "topic", true);
    const result = await syncNow();
    expect(result.acceptedCompletions).toBe(1);
    expect(getLastSyncedAt()).toBe("2026-01-14T10:00:00.000Z");
    expect(getPracticeSessions().map((s) => s.id)).toEqual([SESSION_REMOTE]);
    expect(getPrefs().doneTopics.sort()).toEqual([NODE_A, NODE_B].sort());
    // Saved items go up and come back merged from every phone.
    expect(
      savedList(getPrefs())
        .map((s) => s.nodeId)
        .sort(),
    ).toEqual([NODE_A, NODE_B].sort());
    const sent = JSON.parse(String((fetchMock.mock.calls[0]?.[1] as RequestInit | undefined)?.body));
    expect(sent.saved).toEqual([expect.objectContaining({ nodeId: NODE_A, kind: "topic", removedAt: null })]);

    const callInit = fetchMock.mock.calls[0]?.[1] as RequestInit | undefined;
    expect(callInit?.method).toBe("POST");
    expect(callInit?.credentials).toBe("include");
  });
});
