import {
  ContributionReport,
  type CreateExam,
  type CreateItem,
  type CreateNode,
  type CreatePlacement,
  type CreateProgram,
  Curriculum,
  Exam,
  type ImportQuestionsRequest,
  ImportQuestionsResult,
  ItemCounts,
  ItemDetail,
  ItemList,
  type ItemListQuery,
  ItemSummary,
  ItemVersion,
  MediaAsset,
  MediaList,
  Node,
  NodePlacement,
  NodeTree,
  Placement,
  type PlacementRole,
  Program,
  Review,
  SpecRow,
  type SpecRow as SpecRowType,
  StaffMe,
  StaffMember,
  type SubmitReview,
  type UpdateVersion,
} from "@elearning/contracts";
import { z } from "zod";
import { download, request, upload } from "./client.js";

const S = "/v1/studio";

/** Typed calls to the Studio API; every response is validated against the shared contracts. */
export const api = {
  // Auth (Better Auth endpoints)
  signIn: (email: string, password: string) =>
    request("POST", "/v1/auth/sign-in/email", null, { email, password }),
  signOut: () => request("POST", "/v1/auth/sign-out", null, {}),
  me: () => request("GET", `${S}/me`, StaffMe),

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
  items: (query: Partial<ItemListQuery>) => {
    const entries = Object.entries(query).filter((e): e is [string, string | number] => e[1] !== undefined);
    const params = new URLSearchParams(entries.map(([k, v]) => [k, String(v)]));
    return request("GET", `${S}/items?${params}`, ItemList);
  },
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
  reviewQueue: () => request("GET", `${S}/review-queue`, z.array(ItemSummary)),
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

  // Import, media, reports
  importQuestions: (input: ImportQuestionsRequest) =>
    request("POST", `${S}/imports/questions`, ImportQuestionsResult, input),
  uploadImage: (file: Blob) => upload(`${S}/media/images`, file, MediaAsset),
  images: () => request("GET", `${S}/media/images`, MediaList),
  media: (id: string) => request("GET", `${S}/media/${id}`, MediaAsset),
  contributions: (from: string, to: string) =>
    request("GET", `${S}/reports/contributions?${new URLSearchParams({ from, to })}`, ContributionReport),
  downloadContributions: (from: string, to: string, view: "summary" | "lines") =>
    download(
      `${S}/reports/contributions.csv?${new URLSearchParams({ from, to, view })}`,
      `contributions-${view}.csv`,
    ),
};
