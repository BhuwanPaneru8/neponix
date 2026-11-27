import type {
  Catalog,
  CheckResult,
  ContentReportReason,
  NodePage,
  Outline,
  PracticeQuestion,
  PracticeSet,
  StudentAnswer,
} from "@elearning/contracts";

/**
 * Student API calls. Types come from the shared contracts, but only as types: the student bundle
 * leaves out the schema library to stay inside the 150 KB budget, and trusts its own API (D-047).
 */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(path, signal ? { signal } : {});
  if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
  return (await res.json()) as T;
}

export const api = {
  catalog: (signal?: AbortSignal) => get<Catalog>("/v1/catalog", signal),
  outline: (curriculumId: string, signal?: AbortSignal) =>
    get<Outline>(`/v1/curricula/${curriculumId}/outline`, signal),
  node: (id: string, signal?: AbortSignal) => get<NodePage>(`/v1/nodes/${id}`, signal),
  practiceSet: (nodeId: string, signal?: AbortSignal) =>
    get<PracticeSet>(`/v1/nodes/${nodeId}/practice`, signal),
  practiceItems: (itemIds: string[], signal?: AbortSignal) =>
    get<{ questions: Omit<PracticeQuestion, "nodeId">[] }>(
      `/v1/practice/items?ids=${itemIds.join(",")}`,
      signal,
    ),
  check: async (versionId: string, answer: StudentAnswer): Promise<CheckResult> => {
    const res = await fetch("/v1/practice/check", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ versionId, answer }),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as CheckResult;
  },
  report: async (itemVersionId: string, reason: ContentReportReason, note: string) => {
    const res = await fetch("/v1/reports", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ itemVersionId, reason, ...(note.trim() ? { note: note.trim() } : {}) }),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
  },
};
