import type { ProblemDetails } from "@elearning/contracts";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import swagger from "@fastify/swagger";
import Fastify, { type FastifyError, type FastifyInstance } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import type { AppConfig } from "./config/env.js";
import { healthRoutes } from "./modules/health/routes.js";

export interface AppDeps {
  config: Pick<AppConfig, "LOG_LEVEL" | "CORS_ORIGINS" | "APP_VERSION" | "NODE_ENV">;
  db: { ping(): Promise<boolean> };
}

export async function buildApp({ config, db }: AppDeps): Promise<FastifyInstance> {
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

  app.setErrorHandler((error: FastifyError, request, reply) => {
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
    },
    { prefix: "/v1" },
  );

  return app;
}
