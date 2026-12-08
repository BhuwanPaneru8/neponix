import {
  type AdminStaffQuery,
  AdminStaffRecord,
  AuditLogListResponse,
  type AuditLogQuery,
  ClassroomAssignmentRecord,
  ClassroomDetail,
  ClassroomSummary,
  CompanyOverview,
  ContentReportCounts,
  ContentReportDetail,
  type ContentReportStatus,
  ContributionReport,
  type CreateClassroomAssignmentRequest,
  type CreateClassroomRequest,
  type CreateExam,
  type CreateItem,
  type CreateMockPaper,
  type CreateNode,
  type CreatePlacement,
  type CreatePlatformNotice,
  type CreateProgram,
  type CreateStaffAccountRequest,
  CreateStaffAccountResponse,
  Curriculum,
  Exam,
  type ImportQuestionsRequest,
  ImportQuestionsResult,
  ItemCounts,
  ItemDetail,
  type ItemKind,
  ItemList,
  type ItemListQuery,
  ItemSummary,
  ItemVersion,
  LearnerListResponse,
  type LearnerQuery,
  MaintenanceSweepResult,
  MediaAsset,
  MediaList,
  MockPaperDetail,
  MockPaperSummary,
  Node,
  NodePlacement,
  NodeTree,
  Placement,
  type PlacementRole,
  PlatformNotice,
  Program,
  type ReplaceMockPaperItems,
  type ResetStaffPasswordRequest,
  ResetStaffPasswordResponse,
  Review,
  RuntimeMetricsSnapshot,
  SpecRow,
  type SpecRow as SpecRowType,
  StaffMe,
  StaffMember,
  type StaffRole,
  StudioRegisterOptions,
  type StudioRegisterRequest,
  StudioRegisterResponse,
  type SubmitReview,
  type UpdateMockPaper,
  type UpdatePlatformNotice,
  type UpdateVersion,
} from "@elearning/contracts";
import { z } from "zod";
import { download, request, upload } from "./client.js";

const S = "/v1/studio";

function toQuery(params: Record<string, string | number | undefined>): string {
  const entries = Object.entries(params).filter((e): e is [string, string | number] => e[1] !== undefined);
  return entries.length > 0 ? `?${new URLSearchParams(entries.map(([k, v]) => [k, String(v)]))}` : "";
}

/** Typed calls to the Studio API; every response is validated against the shared contracts. */
export const api = {
  // Auth (Better Auth endpoints)
  signIn: (email: string, password: string) =>
    request("POST", "/v1/auth/sign-in/email", null, { email, password }),
  registerOptions: () => request("GET", `${S}/register-options`, StudioRegisterOptions),
  register: (body: StudioRegisterRequest) => request("POST", `${S}/register`, StudioRegisterResponse, body),
  signOut: () => request("POST", "/v1/auth/sign-out", null, {}),
  me: () => request("GET", `${S}/me`, StaffMe),

  // Enterprise Admin Staff & Learner Governance
  adminStaff: (query: AdminStaffQuery = {}) =>
    request("GET", `${S}/admin/staff${toQuery(query)}`, z.array(AdminStaffRecord)),
  createStaffAccount: (input: CreateStaffAccountRequest) =>
    request("POST", `${S}/admin/staff`, CreateStaffAccountResponse, input),
  updateStaffRoles: (id: string, roles: StaffRole[]) =>
    request("PATCH", `${S}/admin/staff/${id}/roles`, AdminStaffRecord, { roles }),
  suspendStaff: (id: string, reason: string) =>
    request("POST", `${S}/admin/staff/${id}/suspend`, AdminStaffRecord, { reason }),
  reactivateStaff: (id: string) => request("POST", `${S}/admin/staff/${id}/reactivate`, AdminStaffRecord),
  resetStaffPassword: (id: string, input: ResetStaffPasswordRequest = {}) =>
    request("POST", `${S}/admin/staff/${id}/reset-password`, ResetStaffPasswordResponse, input),
  revokeStaffSessions: (id: string) =>
    request(
      "POST",
      `${S}/admin/staff/${id}/revoke-sessions`,
      z.object({ revokedSessions: z.number().int().nonnegative() }),
    ),
  learners: (query: Partial<LearnerQuery> = {}) =>
    request("GET", `${S}/admin/learners${toQuery(query)}`, LearnerListResponse),

  // Classrooms & Assignments
  classrooms: () => request("GET", `${S}/classrooms`, z.array(ClassroomSummary)),
  classroom: (id: string) => request("GET", `${S}/classrooms/${id}`, ClassroomDetail),
  createClassroom: (input: CreateClassroomRequest) =>
    request("POST", `${S}/classrooms`, ClassroomSummary, input),
  createClassroomAssignment: (id: string, input: CreateClassroomAssignmentRequest) =>
    request("POST", `${S}/classrooms/${id}/assignments`, ClassroomAssignmentRecord, input),
  deleteClassroomAssignment: (id: string, assignmentId: string) =>
    request("DELETE", `${S}/classrooms/${id}/assignments/${assignmentId}`, null),
  removeClassroomMember: (id: string, studentId: string) =>
    request("DELETE", `${S}/classrooms/${id}/members/${studentId}`, null),
  archiveClassroom: (id: string) => request("POST", `${S}/classrooms/${id}/archive`, ClassroomSummary),

  // Operations, Overview, Audit & Platform Notices
  opsOverview: () => request("GET", `${S}/ops/overview`, CompanyOverview),
  opsAudit: (query: Partial<AuditLogQuery> = {}) =>
    request("GET", `${S}/ops/audit${toQuery(query)}`, AuditLogListResponse),
  opsMetrics: () => request("GET", `${S}/ops/metrics`, RuntimeMetricsSnapshot),
  opsMaintenanceSweep: () => request("POST", `${S}/ops/maintenance/sweep`, MaintenanceSweepResult, {}),
  opsNotices: () => request("GET", `${S}/ops/notices`, z.array(PlatformNotice)),
  createNotice: (input: CreatePlatformNotice) => request("POST", `${S}/ops/notices`, PlatformNotice, input),
  updateNotice: (id: string, input: UpdatePlatformNotice) =>
    request("PATCH", `${S}/ops/notices/${id}`, PlatformNotice, input),
  deleteNotice: (id: string) => request("DELETE", `${S}/ops/notices/${id}`, null),

  // Academics
  programs: () => request("GET", `${S}/programs`, z.array(Program)),
  createProgram: (input: CreateProgram) => request("POST", `${S}/programs`, Program, input),
  curricula: (programId: string) =>
    request("GET", `${S}/programs/${programId}/curricula`, z.array(Curriculum)),
  createCurriculum: (programId: string, versionLabel: string) =>
    request("POST", `${S}/programs/${programId}/curricula`, Curriculum, { versionLabel }),
  activateCurriculum: (id: string) => request("POST", `${S}/curricula/${id}/activate`, Curriculum),
  tree: (curriculumId: string) => request("GET", `${S}/curricula/${curriculumId}/tree`, z.array(NodeTree)),
  createNode: (curriculumId: string, input: CreateNode) =>
    request("POST", `${S}/curricula/${curriculumId}/nodes`, Node, input),
  renameNode: (id: string, titleNe: string, titleEn: string) =>
    request("PATCH", `${S}/nodes/${id}`, Node, { titleNe, titleEn }),
  moveNode: (id: string, parentId: string | null, position: number) =>
    request("POST", `${S}/nodes/${id}/move`, Node, { parentId, position }),
  deleteNode: (id: string) => request("DELETE", `${S}/nodes/${id}`, null),

  // Content
  items: (query: Partial<ItemListQuery>) => request("GET", `${S}/items${toQuery(query)}`, ItemList),
  item: (id: string) => request("GET", `${S}/items/${id}`, ItemDetail),
  createItem: (input: Pick<CreateItem, "kind" | "questionType">) =>
    request("POST", `${S}/items`, ItemVersion, input),
  version: (id: string) => request("GET", `${S}/versions/${id}`, ItemVersion),
  updateVersion: (id: string, input: UpdateVersion) =>
    request("PATCH", `${S}/versions/${id}`, ItemVersion, input),
  submit: (id: string) => request("POST", `${S}/versions/${id}/submit`, ItemVersion),
  review: (id: string, input: SubmitReview) =>
    request("POST", `${S}/versions/${id}/review`, ItemVersion, input),
  reviews: (id: string) => request("GET", `${S}/versions/${id}/reviews`, z.array(Review)),
  publish: (id: string) => request("POST", `${S}/versions/${id}/publish`, ItemVersion),
  newVersion: (itemId: string) => request("POST", `${S}/items/${itemId}/versions`, ItemVersion),
  archive: (itemId: string) => request("POST", `${S}/items/${itemId}/archive`, ItemSummary),
  reviewQueue: (kind?: ItemKind) =>
    request("GET", `${S}/review-queue${kind ? `?kind=${kind}` : ""}`, z.array(ItemSummary)),
  placementsOfItem: (itemId: string) => request("GET", `${S}/items/${itemId}/placements`, z.array(Placement)),
  placementsOfNode: (nodeId: string) =>
    request("GET", `${S}/nodes/${nodeId}/placements`, z.array(NodePlacement)),
  place: (itemId: string, input: CreatePlacement) =>
    request("POST", `${S}/items/${itemId}/placements`, Placement, input),
  unplace: (itemId: string, nodeId: string, role: PlacementRole) =>
    request("DELETE", `${S}/items/${itemId}/placements/${nodeId}/${role}`, null),
  counts: () => request("GET", `${S}/items/counts`, ItemCounts),
  staff: () => request("GET", `${S}/staff`, z.array(StaffMember)),

  // Account
  changePassword: (currentPassword: string, newPassword: string) =>
    request("POST", "/v1/auth/change-password", null, {
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    }),

  // Exams and specification grids
  exams: (programId: string) => request("GET", `${S}/programs/${programId}/exams`, z.array(Exam)),
  createExam: (programId: string, input: CreateExam) =>
    request("POST", `${S}/programs/${programId}/exams`, Exam, input),
  specGrid: (examId: string) => request("GET", `${S}/exams/${examId}/spec-grid`, z.array(SpecRow)),
  saveSpecGrid: (examId: string, rows: SpecRowType[]) =>
    request("PUT", `${S}/exams/${examId}/spec-grid`, z.array(SpecRow), { rows }),

  // Mock papers (C-07)
  mocks: (examId?: string) =>
    request(
      "GET",
      `${S}/mocks${examId ? `?${new URLSearchParams({ examId })}` : ""}`,
      z.array(MockPaperSummary),
    ),
  mock: (id: string) => request("GET", `${S}/mocks/${id}`, MockPaperDetail),
  createMock: (input: CreateMockPaper) => request("POST", `${S}/mocks`, MockPaperDetail, input),
  updateMock: (id: string, input: UpdateMockPaper) =>
    request("PATCH", `${S}/mocks/${id}`, MockPaperDetail, input),
  replaceMockItems: (id: string, items: ReplaceMockPaperItems["items"]) =>
    request("PUT", `${S}/mocks/${id}/items`, MockPaperDetail, { items }),
  publishMock: (id: string) => request("POST", `${S}/mocks/${id}/publish`, MockPaperDetail),
  archiveMock: (id: string) => request("POST", `${S}/mocks/${id}/archive`, MockPaperDetail),

  // Import, media, reports
  importQuestions: (input: ImportQuestionsRequest) =>
    request("POST", `${S}/imports/questions`, ImportQuestionsResult, input),
  uploadImage: (file: Blob) => upload(`${S}/media/images`, file, MediaAsset),
  uploadDocument: (file: Blob) => upload(`${S}/media/documents`, file, MediaAsset),
  images: () => request("GET", `${S}/media/images`, MediaList),
  media: (id: string) => request("GET", `${S}/media/${id}`, MediaAsset),
  contributions: (from: string, to: string) =>
    request("GET", `${S}/reports/contributions?${new URLSearchParams({ from, to })}`, ContributionReport),
  downloadContributions: (from: string, to: string, view: "summary" | "lines") =>
    download(
      `${S}/reports/contributions.csv?${new URLSearchParams({ from, to, view })}`,
      `contributions-${view}.csv`,
    ),

  // Student mistake reports triage (C-10)
  contentReports: (status?: ContentReportStatus) =>
    request(
      "GET",
      `${S}/content-reports${status ? `?${new URLSearchParams({ status })}` : ""}`,
      z.array(ContentReportDetail),
    ),
  contentReportCounts: () => request("GET", `${S}/content-reports/counts`, ContentReportCounts),
  triageReport: (id: string, status: ContentReportStatus) =>
    request("PATCH", `${S}/content-reports/${id}`, ContentReportDetail, { status }),
};
