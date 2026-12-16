import type {
  BlogIndex,
  BlogPost,
  BuildTestInput,
  BuildTestResponse,
  Catalog,
  CatalogSubjects,
  ChapterPack,
  ChapterResources,
  CheckResult,
  ConsentRecord,
  ConsentStatus,
  ContentReportReason,
  FilePage,
  FileSearch,
  GeneratePaperInput,
  GeneratePaperResponse,
  LearnerProfile,
  ModelPapers,
  NodeFiles,
  NodePage,
  Outline,
  PaperPoolRequest,
  PaperPoolResponse,
  PracticeQuestion,
  PracticeSet,
  PublicMockDetail,
  PublicMockPaper,
  RecordConsentRequest,
  StudentAnswer,
  StudentClassroom,
  SubmitMockAnswer,
  SubmitMockResult,
  SwapPaperQuestionInput,
  SwapPaperQuestionResponse,
  SyncPullResponse,
  SyncPushRequest,
  SyncPushResponse,
  UpdateLearnerProfileInput,
} from "@elearning/contracts";
import { uuidv7 } from "./uuid.js";

export interface AuthSessionUser {
  id: string;
  name: string;
  email: string;
  emailVerified?: boolean;
  /** Required for learners (D-131); Google sign-ins add it on the "Complete your account" step. */
  phoneNumber?: string | null;
}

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

async function get<T>(path: string, signal?: AbortSignal, credentials?: RequestCredentials): Promise<T> {
  const init: RequestInit = {
    ...(signal ? { signal } : {}),
    ...(credentials ? { credentials } : {}),
  };
  const res = await fetch(path, init);
  if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
  return (await res.json()) as T;
}

export const api = {
  catalog: (signal?: AbortSignal) => get<Catalog>("/v1/catalog", signal),
  /** The blog (D-162): every post's summary, and one post with its quicklinks. */
  blog: (signal?: AbortSignal) => get<BlogIndex>("/v1/blog", signal),
  blogPost: (slug: string, signal?: AbortSignal) =>
    get<BlogPost>(`/v1/blog/${encodeURIComponent(slug)}`, signal),
  /** Every class's subjects with counts, without chapter trees: what Home lists (D-154). */
  catalogSubjects: (signal?: AbortSignal) => get<CatalogSubjects>("/v1/catalog/subjects", signal),
  outline: (curriculumId: string, signal?: AbortSignal) =>
    get<Outline>(`/v1/curricula/${curriculumId}/outline`, signal),
  node: (id: string, signal?: AbortSignal) => get<NodePage>(`/v1/nodes/${id}`, signal),
  chapter: (chapterId: string, signal?: AbortSignal) =>
    get<ChapterResources>(`/v1/chapters/${chapterId}`, signal),
  file: (itemId: string, signal?: AbortSignal) => get<FilePage>(`/v1/files/${itemId}`, signal),
  /** Every file under a subject, grouped by chapter (D-130). */
  nodeFiles: (id: string, signal?: AbortSignal) => get<NodeFiles>(`/v1/nodes/${id}/files`, signal),
  /** Every model paper by class and subject (D-133). */
  modelPapers: (signal?: AbortSignal) => get<ModelPapers>("/v1/model-papers", signal),
  /** A student-built test from chosen chapters (D-133). */
  /** A smart test for this learner, or with `count: 0` only what is available (D-138). */
  buildTest: async (input: BuildTestInput, signal?: AbortSignal): Promise<BuildTestResponse> => {
    const res = await fetch("/v1/practice/build", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
      ...(signal ? { signal } : {}),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as BuildTestResponse;
  },
  customTest: (nodeIds: readonly string[], count: number, signal?: AbortSignal) =>
    get<PracticeSet>(`/v1/practice/custom?nodes=${nodeIds.join(",")}&count=${count}`, signal),
  searchFiles: (q: string, signal?: AbortSignal) =>
    get<FileSearch>(`/v1/search/files?q=${encodeURIComponent(q)}`, signal),
  chapterPack: (chapterId: string, signal?: AbortSignal) =>
    get<ChapterPack>(`/v1/packs/chapters/${chapterId}`, signal),
  practiceSet: (nodeId: string, signal?: AbortSignal) =>
    get<PracticeSet>(`/v1/nodes/${nodeId}/practice`, signal),
  revisionSet: (nodeIds: string[], signal?: AbortSignal) =>
    get<PracticeSet>(`/v1/practice/revision?nodes=${encodeURIComponent(nodeIds.join(","))}`, signal),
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
  paperPool: async (body: PaperPoolRequest, signal?: AbortSignal): Promise<PaperPoolResponse> => {
    const res = await fetch("/v1/paper-generator/pool", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      ...(signal ? { signal } : {}),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as PaperPoolResponse;
  },
  generatePaper: async (body: GeneratePaperInput, signal?: AbortSignal): Promise<GeneratePaperResponse> => {
    const res = await fetch("/v1/paper-generator/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      ...(signal ? { signal } : {}),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as GeneratePaperResponse;
  },
  swapPaperQuestion: async (
    body: SwapPaperQuestionInput,
    signal?: AbortSignal,
  ): Promise<SwapPaperQuestionResponse> => {
    const res = await fetch("/v1/paper-generator/swap", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      ...(signal ? { signal } : {}),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as SwapPaperQuestionResponse;
  },
  report: async (itemVersionId: string, reason: ContentReportReason, note: string) => {
    const res = await fetch("/v1/reports", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ itemVersionId, reason, ...(note.trim() ? { note: note.trim() } : {}) }),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
  },
  mocks: (subjectNodeId?: string, signal?: AbortSignal) =>
    get<PublicMockPaper[]>(
      `/v1/mocks${subjectNodeId ? `?subjectNodeId=${encodeURIComponent(subjectNodeId)}` : ""}`,
      signal,
    ),
  mock: (id: string, signal?: AbortSignal) => get<PublicMockDetail>(`/v1/mocks/${id}`, signal),
  submitMock: async (id: string, answers: SubmitMockAnswer[]): Promise<SubmitMockResult> => {
    const res = await fetch(`/v1/mocks/${id}/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as SubmitMockResult;
  },
  authSession: async (signal?: AbortSignal): Promise<{ user: AuthSessionUser } | null> => {
    try {
      const res = await fetch("/v1/auth/get-session", {
        credentials: "include",
        ...(signal ? { signal } : {}),
      });
      if (!res.ok) return null;
      const body = (await res.json()) as { user?: AuthSessionUser | null } | null;
      return body?.user ? { user: body.user } : null;
    } catch {
      return null;
    }
  },
  signOut: async (): Promise<void> => {
    await fetch("/v1/auth/sign-out", {
      method: "POST",
      credentials: "include",
    });
  },
  /** The signed-in learner's profile (D-136). */
  profile: (signal?: AbortSignal) => get<LearnerProfile>("/v1/me/profile", signal, "include"),
  /** Saves profile changes; a 400 carries a stable `code` such as `invalid_phone_number`. */
  updateProfile: async (changes: UpdateLearnerProfileInput): Promise<LearnerProfile> => {
    const res = await fetch("/v1/me/profile", {
      method: "PATCH",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(changes),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { code?: string } | null;
      throw new HttpError(res.status, body?.code ?? `Request failed (${res.status})`);
    }
    return (await res.json()) as LearnerProfile;
  },
  /** Everything the server holds about the signed-in learner, as a JSON file to save (D-066). */
  downloadMyData: async (): Promise<{ blob: Blob; filename: string }> => {
    const res = await fetch("/v1/me/export", { credentials: "include" });
    if (!res.ok) throw new HttpError(res.status, `Export failed (${res.status})`);
    const match = /filename="([^"]+)"/.exec(res.headers.get("content-disposition") ?? "");
    return { blob: await res.blob(), filename: match?.[1] ?? "neponix-my-data.json" };
  },
  /** Permanently deletes the account and its server data; always needs the current password. */
  deleteAccount: async (password: string): Promise<void> => {
    const res = await fetch("/v1/auth/delete-user", {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) throw new HttpError(res.status, `Delete failed (${res.status})`);
  },
  consentStatus: (signal?: AbortSignal) => get<ConsentStatus>("/v1/consents", signal, "include"),
  recordConsent: async (payload: RecordConsentRequest): Promise<ConsentRecord> => {
    const res = await fetch("/v1/consents", {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new HttpError(res.status, `Consent save failed (${res.status})`);
    return (await res.json()) as ConsentRecord;
  },
  myClassrooms: (signal?: AbortSignal) => get<StudentClassroom[]>("/v1/classrooms/mine", signal, "include"),
  joinClassroom: async (joinCode: string): Promise<StudentClassroom[]> => {
    const res = await fetch("/v1/classrooms/join", {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ joinCode }),
    });
    if (!res.ok) throw new HttpError(res.status, `Join failed (${res.status})`);
    return (await res.json()) as StudentClassroom[];
  },
  leaveClassroom: async (id: string): Promise<void> => {
    const res = await fetch(`/v1/classrooms/${id}/leave`, { method: "DELETE", credentials: "include" });
    if (!res.ok) throw new HttpError(res.status, `Leave failed (${res.status})`);
  },
  syncPull: (signal?: AbortSignal) => get<SyncPullResponse>("/v1/sync", signal, "include"),
  syncPush: async (payload: SyncPushRequest): Promise<SyncPushResponse> => {
    const res = await fetch("/v1/sync", {
      method: "POST",
      credentials: "include",
      headers: {
        "content-type": "application/json",
        "idempotency-key": uuidv7(),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);
    return (await res.json()) as SyncPushResponse;
  },
};
