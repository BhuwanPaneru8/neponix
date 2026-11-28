import {
  CreateMockPaper,
  MockPaperDetail,
  MockPaperSummary,
  PublicMockDetail,
  PublicMockPaper,
  ReplaceMockPaperItems,
  SubmitMockRequest,
  SubmitMockResult,
  UpdateMockPaper,
} from "@elearning/contracts";
import rateLimit, { type FastifyRateLimitStoreCtor } from "@fastify/rate-limit";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import {
  ANY_STAFF,
  type AuthResolver,
  type AuthUser,
  CURRICULUM_EDITORS,
  requireStaff,
} from "../../lib/auth.js";
import { registerPublicEtagCache } from "../../lib/http-cache.js";
import type { AssessmentService } from "./service.js";

const IdParam = z.object({ id: z.uuid() });
const ExamFilterQuery = z.object({ examId: z.uuid().optional() });
const SubjectFilterQuery = z.object({ subjectNodeId: z.uuid().optional() });

/** Studio routes for mock paper assembly, spec validation, and publishing (C-07). Mounted under /v1/studio. */
export function assessmentStudioRoutes(
  service: AssessmentService,
  auth: AuthResolver,
): FastifyPluginAsyncZod {
  const tags = ["studio: assessment"];
  return async (app) => {
    const staff = { onRequest: requireStaff(auth, ANY_STAFF) };
    const editors = { onRequest: requireStaff(auth, CURRICULUM_EDITORS) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("staff guard did not run");
      return request.user;
    };

    app.get(
      "/mocks",
      {
        ...staff,
        schema: { tags, querystring: ExamFilterQuery, response: { 200: z.array(MockPaperSummary) } },
      },
      (req) => service.listMocks(req.query.examId),
    );
    app.get(
      "/mocks/:id",
      { ...staff, schema: { tags, params: IdParam, response: { 200: MockPaperDetail } } },
      (req) => service.getMock(req.params.id),
    );
    app.post(
      "/mocks",
      { ...editors, schema: { tags, body: CreateMockPaper, response: { 201: MockPaperDetail } } },
      async (req, reply) => reply.code(201).send(await service.createMock(actor(req), req.body)),
    );
    app.patch(
      "/mocks/:id",
      {
        ...editors,
        schema: { tags, params: IdParam, body: UpdateMockPaper, response: { 200: MockPaperDetail } },
      },
      (req) => service.updateMock(actor(req), req.params.id, req.body),
    );
    app.put(
      "/mocks/:id/items",
      {
        ...editors,
        schema: { tags, params: IdParam, body: ReplaceMockPaperItems, response: { 200: MockPaperDetail } },
      },
      (req) => service.replaceItems(actor(req), req.params.id, req.body),
    );
    app.post(
      "/mocks/:id/publish",
      { ...editors, schema: { tags, params: IdParam, response: { 200: MockPaperDetail } } },
      (req) => service.publishMock(actor(req), req.params.id),
    );
    app.post(
      "/mocks/:id/archive",
      { ...editors, schema: { tags, params: IdParam, response: { 200: MockPaperDetail } } },
      (req) => service.archiveMock(actor(req), req.params.id),
    );
  };
}

/** Public student routes for timed mock exams (P-08). Keys stay hidden until `POST /mocks/:id/submit`. */
export function assessmentPublicRoutes(
  service: AssessmentService,
  rateLimitStore?: FastifyRateLimitStoreCtor,
): FastifyPluginAsyncZod {
  const tags = ["assessment"];
  return async (app) => {
    await app.register(rateLimit, {
      global: false,
      skipOnError: true,
      ...(rateLimitStore ? { store: rateLimitStore } : {}),
    });

    registerPublicEtagCache(app);

    app.get(
      "/mocks",
      { schema: { tags, querystring: SubjectFilterQuery, response: { 200: z.array(PublicMockPaper) } } },
      (req) => service.listPublicMocks(req.query.subjectNodeId),
    );
    app.get("/mocks/:id", { schema: { tags, params: IdParam, response: { 200: PublicMockDetail } } }, (req) =>
      service.getPublicMock(req.params.id),
    );
    app.post(
      "/mocks/:id/submit",
      {
        config: { rateLimit: { max: 30, timeWindow: "1 minute" } },
        schema: { tags, params: IdParam, body: SubmitMockRequest, response: { 200: SubmitMockResult } },
      },
      (req) => service.submitMock(req.params.id, req.body),
    );
  };
}
