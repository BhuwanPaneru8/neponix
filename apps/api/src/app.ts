import type { ProblemDetails } from "@elearning/contracts";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import swagger from "@fastify/swagger";
import type { FastifyPluginAsync } from "fastify";
import Fastify, { type FastifyError, type FastifyInstance } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import type { AppConfig } from "./config/env.js";
import type { Database } from "./db/client.js";
import type { AuthResolver } from "./lib/auth.js";
import { AppError } from "./lib/errors.js";
import { academicsRoutes } from "./modules/academics/routes.js";
import { createAcademicsService } from "./modules/academics/service.js";
import { contentRoutes } from "./modules/content/routes.js";
import { createContentService } from "./modules/content/service.js";
import { healthRoutes } from "./modules/health/routes.js";
import { identityRoutes } from "./modules/identity/routes.js";
import { createIdentityService } from "./modules/identity/service.js";
import { learnRoutes } from "./modules/learn/routes.js";
import { createLearnService } from "./modules/learn/service.js";
import { mediaPublicRoutes, mediaStudioRoutes } from "./modules/media/routes.js";
import { createMediaService } from "./modules/media/service.js";
import type { MediaStorage } from "./modules/media/storage.js";

export interface AppDeps {
  config: Pick<AppConfig, "LOG_LEVEL" | "CORS_ORIGINS" | "APP_VERSION" | "NODE_ENV">;
  db: Database;
  auth: AuthResolver;
  /** Where processed media files are stored (local disk in development and tests). */
  mediaStorage: MediaStorage;
  /** Better Auth endpoints, mounted at /v1/auth/*. Omitted in tests that fake authentication. */
  authRoutes?: FastifyPluginAsync;
}

export async function buildApp({
  config,
  db,
  auth,
  authRoutes,
  mediaStorage,
}: AppDeps): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: config.LOG_LEVEL,
      // Never log credentials or personal data (engineering standards §9).
      redact: ["req.headers.authorization", "req.headers.cookie", "res.headers['set-cookie']"],
    },
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(helmet);
  await app.register(cors, { origin: config.CORS_ORIGINS, credentials: true });
  await app.register(swagger, {
    openapi: { info: { title: "E-Learning Platform API", version: config.APP_VERSION } },
    transform: jsonSchemaTransform,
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
    if (status >= 500) request.log.error(error);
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
      const identity = createIdentityService(db);
      const academics = createAcademicsService(db);
      const content = createContentService(db, {
        resolveNodeCodes: academics.resolveNodeCodes,
        usersByIds: identity.usersByIds,
      });
      const media = createMediaService(db, mediaStorage);

      await v1.register(mediaPublicRoutes(media));
      await v1.register(learnRoutes(createLearnService(academics, content)));
      await v1.register(identityRoutes(db, identity, auth), { prefix: "/studio" });
      await v1.register(academicsRoutes(academics, auth), { prefix: "/studio" });
      await v1.register(contentRoutes(content, auth), { prefix: "/studio" });
      await v1.register(mediaStudioRoutes(media, auth), { prefix: "/studio" });
    },
    { prefix: "/v1" },
  );

  return app;
}
