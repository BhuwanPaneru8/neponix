import {
  BuildTestRequest,
  BuildTestResponse,
  Catalog,
  CatalogSubjects,
  ChapterPack,
  ChapterResources,
  CheckAnswer,
  CheckResult,
  ContentReportCreated,
  CreateContentReport,
  CustomTestQuery,
  FilePage,
  FileSearch,
  FileSearchQuery,
  GeneratePaperRequest,
  GeneratePaperResponse,
  ModelPapers,
  NodeFiles,
  NodePage,
  Outline,
  PaperPoolRequest,
  PaperPoolResponse,
  PracticeItemsQuery,
  PracticeQuestion,
  PracticeSet,
  RevisionQuery,
  SwapPaperQuestionRequest,
  SwapPaperQuestionResponse,
} from "@elearning/contracts";
import rateLimit, { type FastifyRateLimitStoreCtor } from "@fastify/rate-limit";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { registerPublicEtagCache } from "../../lib/http-cache.js";
import type { LearnService } from "./service.js";

const tags = ["learn"];
const IdParam = z.object({ id: z.uuid() });

/** Public, read-only learning routes for students, mounted under /v1. No sign-in is needed (S-01). */
export function learnRoutes(
  service: LearnService,
  rateLimitStore?: FastifyRateLimitStoreCtor,
): FastifyPluginAsyncZod {
  return async (app) => {
    await app.register(rateLimit, {
      global: false,
      skipOnError: true,
      ...(rateLimitStore ? { store: rateLimitStore } : {}),
    });

    registerPublicEtagCache(app);

    app.get("/catalog", { schema: { tags, response: { 200: Catalog } } }, () => service.catalog());
    // Every class's subjects with their counts, for the home page (D-154).
    app.get("/catalog/subjects", { schema: { tags, response: { 200: CatalogSubjects } } }, () =>
      service.catalogSubjects(),
    );
    app.get(
      "/curricula/:id/outline",
      { schema: { tags, params: IdParam, response: { 200: Outline } } },
      (req) => service.outline(req.params.id),
    );
    app.get("/nodes/:id", { schema: { tags, params: IdParam, response: { 200: NodePage } } }, (req) =>
      service.nodePage(req.params.id),
    );
    app.get(
      "/packs/chapters/:id",
      { schema: { tags, params: IdParam, response: { 200: ChapterPack } } },
      (req) => service.chapterPack(req.params.id),
    );

    app.get(
      "/chapters/:id",
      { schema: { tags, params: IdParam, response: { 200: ChapterResources } } },
      (req) => service.chapterResources(req.params.id),
    );

    app.get("/nodes/:id/files", { schema: { tags, params: IdParam, response: { 200: NodeFiles } } }, (req) =>
      service.nodeFiles(req.params.id),
    );
    app.get("/files/:id", { schema: { tags, params: IdParam, response: { 200: FilePage } } }, (req) =>
      service.filePage(req.params.id),
    );

    // File search (D-085). Each search reads every published file, so it is rate limited.
    app.get(
      "/search/files",
      {
        schema: { tags, querystring: FileSearchQuery, response: { 200: FileSearch } },
        config: { rateLimit: { max: 60, timeWindow: "1 minute" } },
      },
      (req) => service.searchFiles(req.query.q),
    );

    app.get(
      "/nodes/:id/practice",
      { schema: { tags, params: IdParam, response: { 200: PracticeSet } } },
      (req) => service.practiceSet(req.params.id),
    );
    app.get(
      "/practice/custom",
      { schema: { tags, querystring: CustomTestQuery, response: { 200: PracticeSet } } },
      (req) => service.customTest(req.query.nodes, req.query.count),
    );
    // A smart test for this learner (D-138). POST because it carries the learner's history; the
    // history is used to choose and then forgotten: nothing about the learner is stored.
    app.post(
      "/practice/build",
      {
        bodyLimit: 600_000,
        config: { rateLimit: { max: 30, timeWindow: "1 minute" } },
        schema: { tags, body: BuildTestRequest, response: { 200: BuildTestResponse } },
      },
      (req) => service.buildTest(req.body),
    );
    app.get("/model-papers", { schema: { tags, response: { 200: ModelPapers } } }, () =>
      service.modelPapers(),
    );
    app.get(
      "/practice/revision",
      { schema: { tags, querystring: RevisionQuery, response: { 200: PracticeSet } } },
      (req) => service.revisionSet(req.query.nodes),
    );
    app.get(
      "/practice/items",
      {
        schema: {
          tags,
          querystring: PracticeItemsQuery,
          response: { 200: z.object({ questions: z.array(PracticeQuestion.omit({ nodeId: true })) }) },
        },
      },
      (req) => service.practiceItems(req.query.ids),
    );
    app.post(
      "/practice/check",
      {
        // Generous enough for a fast student, low enough to stop scripted key harvesting.
        config: { rateLimit: { max: 120, timeWindow: "1 minute" } },
        schema: { tags, body: CheckAnswer, response: { 200: CheckResult } },
      },
      (req) => service.check(req.body),
    );

    // Smart Question Paper Generator (D-163).
    app.post(
      "/paper-generator/pool",
      {
        config: { rateLimit: { max: 60, timeWindow: "1 minute" } },
        schema: { tags, body: PaperPoolRequest, response: { 200: PaperPoolResponse } },
      },
      (req) => service.paperPool(req.body),
    );
    app.post(
      "/paper-generator/generate",
      {
        config: { rateLimit: { max: 30, timeWindow: "1 minute" } },
        schema: { tags, body: GeneratePaperRequest, response: { 200: GeneratePaperResponse } },
      },
      (req) => service.generatePaper(req.body),
    );
    app.post(
      "/paper-generator/swap",
      {
        config: { rateLimit: { max: 60, timeWindow: "1 minute" } },
        schema: { tags, body: SwapPaperQuestionRequest, response: { 200: SwapPaperQuestionResponse } },
      },
      (req) => service.swapPaperQuestion(req.body),
    );

    app.post(
      "/reports",
      {
        // Anyone can report without an account, so limit how fast one client can do it.
        config: { rateLimit: { max: 10, timeWindow: "1 minute" } },
        schema: { tags, body: CreateContentReport, response: { 201: ContentReportCreated } },
      },
      async (req, reply) => reply.code(201).send(await service.report(req.body)),
    );
  };
}
