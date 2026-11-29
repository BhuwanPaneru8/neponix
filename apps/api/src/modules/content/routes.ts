import {
  ContentReportCounts,
  ContentReportDetail,
  ContentReportQuery,
  ContributionCsvQuery,
  ContributionQuery,
  ContributionReport,
  CreateItem,
  CreatePlacement,
  ImportQuestionsRequest,
  ImportQuestionsResult,
  ItemCounts,
  ItemDetail,
  ItemKind,
  ItemList,
  ItemListQuery,
  ItemSummary,
  ItemVersion,
  NodePlacement,
  Placement,
  PlacementRole,
  Review,
  SubmitReview,
  UpdateContentReport,
  UpdateVersion,
} from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { ANY_STAFF, type AuthResolver, type AuthUser, requireStaff } from "../../lib/auth.js";
import { contributionsCsv } from "./report-csv.js";
import type { ContentService } from "./service.js";

const IdParam = z.object({ id: z.uuid() });
const tags = ["studio: content"];

/** Studio routes for content items, versions, review and placements. Mounted under /v1/studio. */
export function contentRoutes(service: ContentService, auth: AuthResolver): FastifyPluginAsyncZod {
  return async (app) => {
    // Fine-grained permissions (author vs reviewer vs admin) are decided by the workflow rules.
    const staff = { onRequest: requireStaff(auth, ANY_STAFF) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("staff guard did not run");
      return request.user;
    };

    app.post(
      "/items",
      { ...staff, schema: { tags, body: CreateItem, response: { 201: ItemVersion } } },
      async (req, reply) => reply.code(201).send(await service.createItem(actor(req), req.body)),
    );
    app.get(
      "/items",
      { ...staff, schema: { tags, querystring: ItemListQuery, response: { 200: ItemList } } },
      (req) => service.listItems(req.query),
    );
    app.get(
      "/items/:id",
      { ...staff, schema: { tags, params: IdParam, response: { 200: ItemDetail } } },
      (req) => service.getItem(req.params.id),
    );
    app.post(
      "/items/:id/versions",
      { ...staff, schema: { tags, params: IdParam, response: { 201: ItemVersion } } },
      async (req, reply) => reply.code(201).send(await service.newVersion(actor(req), req.params.id)),
    );
    app.post(
      "/items/:id/archive",
      { ...staff, schema: { tags, params: IdParam, response: { 200: ItemSummary } } },
      (req) => service.archiveItem(actor(req), req.params.id),
    );

    app.get(
      "/versions/:id",
      { ...staff, schema: { tags, params: IdParam, response: { 200: ItemVersion } } },
      (req) => service.getVersion(req.params.id),
    );
    app.patch(
      "/versions/:id",
      { ...staff, schema: { tags, params: IdParam, body: UpdateVersion, response: { 200: ItemVersion } } },
      (req) => service.updateVersion(actor(req), req.params.id, req.body),
    );
    app.post(
      "/versions/:id/submit",
      { ...staff, schema: { tags, params: IdParam, response: { 200: ItemVersion } } },
      (req) => service.submit(actor(req), req.params.id),
    );
    app.post(
      "/versions/:id/review",
      { ...staff, schema: { tags, params: IdParam, body: SubmitReview, response: { 200: ItemVersion } } },
      (req) => service.review(actor(req), req.params.id, req.body),
    );
    app.get(
      "/versions/:id/reviews",
      { ...staff, schema: { tags, params: IdParam, response: { 200: z.array(Review) } } },
      (req) => service.listReviews(req.params.id),
    );
    app.post(
      "/versions/:id/publish",
      { ...staff, schema: { tags, params: IdParam, response: { 200: ItemVersion } } },
      (req) => service.publish(actor(req), req.params.id),
    );

    app.get(
      "/review-queue",
      {
        ...staff,
        schema: {
          tags,
          querystring: z.object({ kind: ItemKind.optional() }),
          response: { 200: z.array(ItemSummary) },
        },
      },
      (req) => service.reviewQueue(actor(req), req.query.kind),
    );

    app.post(
      "/items/:id/placements",
      { ...staff, schema: { tags, params: IdParam, body: CreatePlacement, response: { 201: Placement } } },
      async (req, reply) => reply.code(201).send(await service.place(actor(req), req.params.id, req.body)),
    );
    app.get(
      "/items/:id/placements",
      { ...staff, schema: { tags, params: IdParam, response: { 200: z.array(Placement) } } },
      (req) => service.placementsOfItem(req.params.id),
    );
    app.delete(
      "/items/:id/placements/:nodeId/:role",
      { ...staff, schema: { tags, params: IdParam.extend({ nodeId: z.uuid(), role: PlacementRole }) } },
      async (req, reply) => {
        await service.unplace(actor(req), req.params.id, req.params.nodeId, req.params.role);
        return reply.code(204).send();
      },
    );
    app.get(
      "/nodes/:id/placements",
      { ...staff, schema: { tags, params: IdParam, response: { 200: z.array(NodePlacement) } } },
      (req) => service.placementsOfNode(req.params.id),
    );

    app.get("/items/counts", { ...staff, schema: { tags, response: { 200: ItemCounts } } }, (req) =>
      service.counts(actor(req)),
    );

    app.get(
      "/content-reports",
      {
        ...staff,
        schema: { tags, querystring: ContentReportQuery, response: { 200: z.array(ContentReportDetail) } },
      },
      (req) => service.listReports(req.query),
    );
    app.get(
      "/content-reports/counts",
      { ...staff, schema: { tags, response: { 200: ContentReportCounts } } },
      () => service.reportCounts(),
    );
    app.patch(
      "/content-reports/:id",
      {
        ...staff,
        schema: { tags, params: IdParam, body: UpdateContentReport, response: { 200: ContentReportDetail } },
      },
      (req) => service.triageReport(actor(req), req.params.id, req.body),
    );

    app.post(
      "/imports/questions",
      {
        ...staff,
        // 500 rows of bilingual content with maths fits comfortably in 5 MB.
        bodyLimit: 5 * 1024 * 1024,
        schema: { tags, body: ImportQuestionsRequest, response: { 201: ImportQuestionsResult } },
      },
      async (req, reply) => reply.code(201).send(await service.importQuestions(actor(req), req.body)),
    );

    app.get(
      "/reports/contributions",
      { ...staff, schema: { tags, querystring: ContributionQuery, response: { 200: ContributionReport } } },
      (req) => service.contributions(actor(req), req.query),
    );
    app.get(
      "/reports/contributions.csv",
      {
        ...staff,
        schema: {
          tags,
          querystring: ContributionCsvQuery,
        },
      },
      async (req, reply) => {
        const report = await service.contributions(actor(req), req.query);
        const view = req.query.view;
        return reply
          .header("content-type", "text/csv; charset=utf-8")
          .header(
            "content-disposition",
            `attachment; filename="contributions-${view}-${report.from}-to-${report.to}.csv"`,
          )
          .header("cache-control", "no-store")
          .send(contributionsCsv(report, view));
      },
    );
  };
}
