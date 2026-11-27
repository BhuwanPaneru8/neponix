import {
  CreateCurriculum,
  CreateExam,
  CreateNode,
  CreateProgram,
  Curriculum,
  Exam,
  MoveNode,
  Node,
  NodeTree,
  Program,
  ReplaceSpecGrid,
  SpecRow,
  UpdateNode,
} from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { ANY_STAFF, type AuthResolver, CURRICULUM_EDITORS, requireStaff } from "../../lib/auth.js";
import type { AcademicsService } from "./service.js";

const IdParam = z.object({ id: z.uuid() });
const ProgramParam = z.object({ programId: z.uuid() });
const tags = ["studio: academics"];

/** Studio routes for programs, curricula, the syllabus tree and exams. Mounted under /v1/studio. */
export function academicsRoutes(service: AcademicsService, auth: AuthResolver): FastifyPluginAsyncZod {
  return async (app) => {
    const read = { preHandler: requireStaff(auth, ANY_STAFF) };
    const write = { preHandler: requireStaff(auth, CURRICULUM_EDITORS) };
    const actor = (request: { user?: { id: string } }): string => {
      // requireStaff always sets request.user before a handler runs.
      if (!request.user) throw new Error("staff guard did not run");
      return request.user.id;
    };

    app.get("/programs", { ...read, schema: { tags, response: { 200: z.array(Program) } } }, () =>
      service.listPrograms(),
    );
    app.post(
      "/programs",
      { ...write, schema: { tags, body: CreateProgram, response: { 201: Program } } },
      async (req, reply) => reply.code(201).send(await service.createProgram(actor(req), req.body)),
    );

    app.get(
      "/programs/:programId/curricula",
      { ...read, schema: { tags, params: ProgramParam, response: { 200: z.array(Curriculum) } } },
      (req) => service.listCurricula(req.params.programId),
    );
    app.post(
      "/programs/:programId/curricula",
      {
        ...write,
        schema: { tags, params: ProgramParam, body: CreateCurriculum, response: { 201: Curriculum } },
      },
      async (req, reply) =>
        reply.code(201).send(await service.createCurriculum(actor(req), req.params.programId, req.body)),
    );
    app.post(
      "/curricula/:id/activate",
      { ...write, schema: { tags, params: IdParam, response: { 200: Curriculum } } },
      (req) => service.activateCurriculum(actor(req), req.params.id),
    );

    app.get(
      "/curricula/:id/tree",
      { ...read, schema: { tags, params: IdParam, response: { 200: z.array(NodeTree) } } },
      (req) => service.getTree(req.params.id),
    );
    app.post(
      "/curricula/:id/nodes",
      { ...write, schema: { tags, params: IdParam, body: CreateNode, response: { 201: Node } } },
      async (req, reply) =>
        reply.code(201).send(await service.createNode(actor(req), req.params.id, req.body)),
    );
    app.patch(
      "/nodes/:id",
      { ...write, schema: { tags, params: IdParam, body: UpdateNode, response: { 200: Node } } },
      (req) => service.updateNode(actor(req), req.params.id, req.body),
    );
    app.post(
      "/nodes/:id/move",
      { ...write, schema: { tags, params: IdParam, body: MoveNode, response: { 200: Node } } },
      (req) => service.moveNode(actor(req), req.params.id, req.body),
    );
    app.delete("/nodes/:id", { ...write, schema: { tags, params: IdParam } }, async (req, reply) => {
      await service.deleteNode(actor(req), req.params.id);
      return reply.code(204).send();
    });

    app.get(
      "/programs/:programId/exams",
      { ...read, schema: { tags, params: ProgramParam, response: { 200: z.array(Exam) } } },
      (req) => service.listExams(req.params.programId),
    );
    app.post(
      "/programs/:programId/exams",
      { ...write, schema: { tags, params: ProgramParam, body: CreateExam, response: { 201: Exam } } },
      async (req, reply) =>
        reply.code(201).send(await service.createExam(actor(req), req.params.programId, req.body)),
    );
    app.get(
      "/exams/:id/spec-grid",
      { ...read, schema: { tags, params: IdParam, response: { 200: z.array(SpecRow) } } },
      (req) => service.getSpecGrid(req.params.id),
    );
    app.put(
      "/exams/:id/spec-grid",
      {
        ...write,
        schema: { tags, params: IdParam, body: ReplaceSpecGrid, response: { 200: z.array(SpecRow) } },
      },
      (req) => service.replaceSpecGrid(actor(req), req.params.id, req.body),
    );
  };
}
