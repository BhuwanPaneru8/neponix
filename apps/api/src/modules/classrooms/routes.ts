import {
  ClassroomAssignmentRecord,
  ClassroomDetail,
  ClassroomSummary,
  CreateClassroomAssignmentRequest,
  CreateClassroomRequest,
  StudentClassroom,
  StudentJoinClassroomRequest,
} from "@elearning/contracts";
import rateLimit, { type FastifyRateLimitStoreCtor } from "@fastify/rate-limit";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import {
  type AuthResolver,
  type AuthUser,
  requireStaff,
  requireUser,
  type StaffRole,
} from "../../lib/auth.js";
import type { ClassroomsService } from "./service.js";

const CLASSROOM_STAFF: readonly StaffRole[] = ["teacher", "academic_admin", "owner"];
const IdParam = z.object({ id: z.uuid() });
const AssignmentParam = z.object({ id: z.uuid(), assignmentId: z.uuid() });
const MemberParam = z.object({ id: z.uuid(), studentId: z.uuid() });

/** Staff & Teacher classroom routes, mounted under `/v1/studio`. */
export function classroomStudioRoutes(service: ClassroomsService, auth: AuthResolver): FastifyPluginAsyncZod {
  const tags = ["studio: classrooms"];
  return async (app) => {
    const guard = { onRequest: requireStaff(auth, CLASSROOM_STAFF) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("staff guard did not run");
      return request.user;
    };

    app.get(
      "/classrooms",
      { ...guard, schema: { tags, response: { 200: z.array(ClassroomSummary) } } },
      (req) => service.listForStaff(actor(req)),
    );

    app.post(
      "/classrooms",
      { ...guard, schema: { tags, body: CreateClassroomRequest, response: { 201: ClassroomSummary } } },
      async (req, reply) => reply.code(201).send(await service.create(actor(req), req.body)),
    );

    app.get(
      "/classrooms/:id",
      { ...guard, schema: { tags, params: IdParam, response: { 200: ClassroomDetail } } },
      (req) => service.detail(actor(req), req.params.id),
    );

    app.post(
      "/classrooms/:id/assignments",
      {
        ...guard,
        schema: {
          tags,
          params: IdParam,
          body: CreateClassroomAssignmentRequest,
          response: { 201: ClassroomAssignmentRecord },
        },
      },
      async (req, reply) =>
        reply.code(201).send(await service.createAssignment(actor(req), req.params.id, req.body)),
    );

    app.delete(
      "/classrooms/:id/assignments/:assignmentId",
      { ...guard, schema: { tags, params: AssignmentParam } },
      async (req, reply) => {
        await service.deleteAssignment(actor(req), req.params.id, req.params.assignmentId);
        return reply.code(204).send();
      },
    );

    app.delete(
      "/classrooms/:id/members/:studentId",
      { ...guard, schema: { tags, params: MemberParam } },
      async (req, reply) => {
        await service.removeMember(actor(req), req.params.id, req.params.studentId);
        return reply.code(204).send();
      },
    );

    app.post(
      "/classrooms/:id/archive",
      { ...guard, schema: { tags, params: IdParam, response: { 200: ClassroomSummary } } },
      (req) => service.archive(actor(req), req.params.id),
    );
  };
}

/** Learner classroom join & assignments routes, mounted under `/v1`. */
export function classroomStudentRoutes(
  service: ClassroomsService,
  auth: AuthResolver,
  rateLimitStore?: FastifyRateLimitStoreCtor,
): FastifyPluginAsyncZod {
  const tags = ["classrooms"];
  return async (app) => {
    // Join codes are short, so guesses are limited per learner (not per IP: a whole school shares one).
    await app.register(rateLimit, {
      global: false,
      skipOnError: true,
      hook: "preHandler",
      keyGenerator: (request) => request.user?.id ?? request.ip,
      ...(rateLimitStore ? { store: rateLimitStore } : {}),
    });
    const authed = { onRequest: requireUser(auth) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("user guard did not run");
      return request.user;
    };

    app.addHook("onSend", async (_request, reply, payload) => {
      if (!reply.hasHeader("cache-control")) reply.header("cache-control", "no-store");
      return payload;
    });

    app.get(
      "/classrooms/mine",
      { ...authed, schema: { tags, response: { 200: z.array(StudentClassroom) } } },
      (req) => service.listMine(actor(req).id),
    );

    app.post(
      "/classrooms/join",
      {
        ...authed,
        config: { rateLimit: { max: 10, timeWindow: "1 minute" } },
        schema: { tags, body: StudentJoinClassroomRequest, response: { 200: z.array(StudentClassroom) } },
      },
      (req) => service.joinByCode(actor(req).id, req.body.joinCode),
    );

    app.delete(
      "/classrooms/:id/leave",
      { ...authed, schema: { tags, params: IdParam } },
      async (req, reply) => {
        await service.leave(actor(req).id, req.params.id);
        return reply.code(204).send();
      },
    );
  };
}
