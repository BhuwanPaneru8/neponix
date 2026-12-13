import type { ProblemDetails } from "@elearning/contracts";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import swagger from "@fastify/swagger";
import type { FastifyPluginAsync } from "fastify";
import Fastify, { type FastifyError, type FastifyInstance } from "fastify";
import {
  jsonSchemaTransform,
  jsonSchemaTransformObject,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import type { AppConfig } from "./config/env.js";
import type { Database } from "./db/client.js";
import type { AuthResolver } from "./lib/auth.js";
import { AppError, forbidden } from "./lib/errors.js";
import { registerIdempotency } from "./lib/idempotency.js";
import { createMetricsCollector, registerRequestMetrics } from "./lib/metrics.js";
import { createPostgresRateLimitStore } from "./lib/rate-limit-store.js";
import { academicsRoutes } from "./modules/academics/routes.js";
import { createAcademicsService } from "./modules/academics/service.js";
import { assessmentPublicRoutes, assessmentStudioRoutes } from "./modules/assessment/routes.js";
import { createAssessmentService } from "./modules/assessment/service.js";
import { blogRoutes } from "./modules/blog/routes.js";
import { createBlogService } from "./modules/blog/service.js";
import { classroomStudentRoutes, classroomStudioRoutes } from "./modules/classrooms/routes.js";
import { createClassroomsService } from "./modules/classrooms/service.js";
import { contentRoutes } from "./modules/content/routes.js";
import { createContentService } from "./modules/content/service.js";
import { healthRoutes } from "./modules/health/routes.js";
import { identityRoutes, learnerIdentityRoutes } from "./modules/identity/routes.js";
import { createIdentityService } from "./modules/identity/service.js";
import { learnRoutes } from "./modules/learn/routes.js";
import { createLearnService } from "./modules/learn/service.js";
import { mediaPublicRoutes, mediaStudioRoutes } from "./modules/media/routes.js";
import { createMediaService } from "./modules/media/service.js";
import type { MediaStorage } from "./modules/media/storage.js";
import { opsRoutes, publicOpsRoutes } from "./modules/ops/routes.js";
import { indexHtmlFromUrl, seoRoutes } from "./modules/seo/routes.js";
import { syncRoutes } from "./modules/sync/routes.js";
import { createCrowdStats, createSyncService } from "./modules/sync/service.js";

export interface AppDeps {
  config: Pick<AppConfig, "LOG_LEVEL" | "CORS_ORIGINS" | "APP_VERSION" | "NODE_ENV"> & {
    TRUST_PROXY?: boolean | string;
    RATE_LIMIT_STORE?: "memory" | "postgres";
    PUBLIC_SITE_URL?: string | undefined;
    SPA_INDEX_URL?: string | undefined;
    INDEXNOW_KEY?: string | undefined;
    BETTER_AUTH_URL?: string | undefined;
    STUDIO_SIGNUP_INVITE_CODE?: string | undefined;
  };
  db: Database;
  auth: AuthResolver;
  /** Where processed media files are stored (local disk in development and tests). */
  mediaStorage: MediaStorage;
  /** Better Auth endpoints, mounted at /v1/auth/*. Omitted in tests that fake authentication. */
  authRoutes?: FastifyPluginAsync;
  /** Reads the student app's index.html for rendered pages (D-084); tests pass a fixed one. */
  loadIndexHtml?: () => Promise<string>;
}

/**
 * API answers are data for the app, never search results (D-137): search engines may fetch the
 * public ones to show pages (robots.txt), but only the pages themselves are indexed. A PDF's one
 * indexed address is its file page, so the raw PDF is kept out too. Pictures stay indexable, and
 * the rendered pages, sitemap and robots.txt under /v1/seo are not touched.
 */
export function apiNotForResults(url: string): boolean {
  if (!url.startsWith("/v1/") || url.startsWith("/v1/seo/")) return false;
  if (url.startsWith("/v1/media/images/")) return false;
  return !/^\/v1\/media\/documents\/[^/]+\/preview-/.test(url);
}

export async function buildApp({
  config,
  db,
  auth,
  authRoutes,
  mediaStorage,
  loadIndexHtml,
}: AppDeps): Promise<FastifyInstance> {
  const app = Fastify({
    trustProxy: config.TRUST_PROXY ?? false,
    bodyLimit: 2 * 1024 * 1024,
    requestTimeout: 30_000,
    keepAliveTimeout: 65_000,
    logger: {
      level: config.LOG_LEVEL,
      // Never log credentials or personal data (engineering standards §9).
      redact: ["req.headers.authorization", "req.headers.cookie", "res.headers['set-cookie']"],
    },
  }).withTypeProvider<ZodTypeProvider>();

  const metrics = createMetricsCollector();
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  registerRequestMetrics(app, metrics);
  app.addHook("onSend", async (request, reply, payload) => {
    reply.header("x-request-id", request.id);
    if (!reply.hasHeader("x-robots-tag") && apiNotForResults(request.url))
      reply.header("x-robots-tag", "noindex");
    return payload;
  });

  // Caddy (deploy/Caddyfile) and Vite preview (deploy/csp.json) own Content-Security-Policy on web HTML.
  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(cors, { origin: config.CORS_ORIGINS, credentials: true });
  await app.register(swagger, {
    openapi: { info: { title: "E-Learning Platform API", version: config.APP_VERSION } },
    transform: jsonSchemaTransform,
    transformObject: jsonSchemaTransformObject,
  });

  app.setErrorHandler((error: FastifyError | AppError, request, reply) => {
    if (error instanceof AppError) {
      const problem: ProblemDetails = {
        type: "about:blank",
        title: error.message,
        status: error.status,
        code: error.code,
        ...(error.errors ? { errors: error.errors } : {}),
      };
      return reply.code(error.status).type("application/problem+json").send(problem);
    }
    const isValidation = error.validation !== undefined;
    const status = isValidation ? 400 : (error.statusCode ?? 500);
    // Log only structured error fields so Drizzle query parameters (report notes, staff PII) never reach logs.
    if (status >= 500) {
      request.log.error(
        { err: { name: error.name, message: error.message, code: error.code, stack: error.stack } },
        "Unhandled error",
      );
    }
    const problem: ProblemDetails = {
      type: "about:blank",
      title: isValidation ? "Invalid request" : status >= 500 ? "Internal error" : error.message,
      status,
      code: isValidation ? "validation_failed" : (error.code ?? "error"),
      ...(isValidation ? { detail: error.message } : {}),
    };
    return reply.code(status).type("application/problem+json").send(problem);
  });

  app.setNotFoundHandler((_request, reply) => {
    const problem: ProblemDetails = {
      type: "about:blank",
      title: "Not found",
      status: 404,
      code: "not_found",
    };
    return reply.code(404).type("application/problem+json").send(problem);
  });

  await app.register(
    async (v1) => {
      await v1.register(healthRoutes({ ping: () => db.ping(), version: config.APP_VERSION }));
      v1.get("/openapi.json", { schema: { hide: true } }, async () => app.swagger());
      if (authRoutes) await v1.register(authRoutes);
      // Modules talk to each other only through their services.
      let contentRef: ReturnType<typeof createContentService> | null = null;
      const identity = createIdentityService(db);
      const academics = createAcademicsService(db, {
        hasPlacementsInNodes: (nodeIds) =>
          contentRef ? contentRef.hasPlacementsInNodes(nodeIds) : Promise.resolve(false),
      });
      const media = createMediaService(db, mediaStorage);
      const content = createContentService(db, {
        resolveNodeCodes: academics.resolveNodeCodes,
        usersByIds: identity.usersByIds,
        documentFacts: media.documentFacts,
        describeNodes: academics.describeNodes,
      });
      contentRef = content;
      const assessment = createAssessmentService(db, { academics, content });
      const classrooms = createClassroomsService(db, {
        assertMayStoreLearningData: identity.assertMayStoreLearningData,
      });
      const rateLimitStore =
        config.RATE_LIMIT_STORE === "postgres" ? createPostgresRateLimitStore(db) : undefined;

      registerIdempotency(app, db);
      await v1.register(mediaPublicRoutes(media));
      await v1.register(publicOpsRoutes(db));
      // Difficulty is calibrated by how all learners answer each question (D-138).
      const learn = createLearnService(academics, content, media, createCrowdStats(db));
      await v1.register(learnRoutes(learn, rateLimitStore));
      // Study guides that link into the resources (D-162).
      const blog = createBlogService(learn);
      await v1.register(blogRoutes(blog));
      await v1.register(
        seoRoutes(learn, config.PUBLIC_SITE_URL ?? config.BETTER_AUTH_URL ?? "http://localhost:5183", {
          blog,
          ...(config.INDEXNOW_KEY ? { indexNowKey: config.INDEXNOW_KEY } : {}),
          ...(loadIndexHtml
            ? { loadIndexHtml }
            : config.SPA_INDEX_URL
              ? { loadIndexHtml: indexHtmlFromUrl(config.SPA_INDEX_URL) }
              : {}),
        }),
      );
      await v1.register(assessmentPublicRoutes(assessment, rateLimitStore));
      const sync = createSyncService(db, {
        assertMayStoreLearningData: identity.assertMayStoreLearningData,
        existingNodeIds: async (ids) => new Set((await academics.describeNodes(ids)).keys()),
      });
      await v1.register(
        learnerIdentityRoutes(
          identity,
          auth,
          { practice: sync.exportAll, classrooms: classrooms.listMine },
          rateLimitStore,
        ),
      );
      await v1.register(classroomStudentRoutes(classrooms, auth, rateLimitStore));
      await v1.register(syncRoutes(sync, auth, rateLimitStore));
      await v1.register(
        async (studio) => {
          studio.addHook("onRequest", async (request) => {
            if (
              (request.method === "POST" ||
                request.method === "PATCH" ||
                request.method === "PUT" ||
                request.method === "DELETE") &&
              request.headers.origin &&
              config.CORS_ORIGINS.length > 0 &&
              !config.CORS_ORIGINS.includes(request.headers.origin)
            ) {
              throw forbidden();
            }
          });
          studio.addHook("onSend", async (_request, reply, payload) => {
            if (!reply.hasHeader("cache-control")) reply.header("cache-control", "no-store");
            return payload;
          });
          await studio.register(
            identityRoutes(identity, auth, {
              ...(rateLimitStore ? { rateLimitStore } : {}),
              ...(config.STUDIO_SIGNUP_INVITE_CODE
                ? { signupInviteCode: config.STUDIO_SIGNUP_INVITE_CODE }
                : {}),
            }),
          );
          await studio.register(academicsRoutes(academics, auth));
          await studio.register(assessmentStudioRoutes(assessment, auth));
          await studio.register(classroomStudioRoutes(classrooms, auth));
          await studio.register(contentRoutes(content, auth));
          await studio.register(mediaStudioRoutes(media, auth));
          await studio.register(opsRoutes({ db, metrics, auth }));
        },
        { prefix: "/studio" },
      );
    },
    { prefix: "/v1" },
  );

  return app;
}
