import {
  DOCUMENT_MIME_TYPES,
  DOCUMENT_PREVIEW_WIDTHS,
  IMAGE_MIME_TYPES,
  IMAGE_WIDTHS,
  MAX_DOCUMENT_BYTES,
  MAX_IMAGE_BYTES,
  MediaAsset,
  MediaList,
} from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import sharp from "sharp";
import { z } from "zod";
import { ANY_STAFF, type AuthResolver, type AuthUser, requireStaff } from "../../lib/auth.js";
import { badRequest } from "../../lib/errors.js";
import { MEDIA_UPLOADERS, type MediaService } from "./service.js";

const tags = ["studio: media"];

/** Studio media routes, mounted under /v1/studio. Uploads are the raw image bytes. */
export function mediaStudioRoutes(service: MediaService, auth: AuthResolver): FastifyPluginAsyncZod {
  return async (app) => {
    const staff = { onRequest: requireStaff(auth, ANY_STAFF) };
    const uploader = { onRequest: requireStaff(auth, MEDIA_UPLOADERS) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("staff guard did not run");
      return request.user;
    };

    // Only this plugin accepts image bodies; everywhere else they are refused with 415.
    app.addContentTypeParser(
      [...IMAGE_MIME_TYPES],
      { parseAs: "buffer", bodyLimit: MAX_IMAGE_BYTES },
      (_req, body, done) => done(null, body),
    );
    app.addContentTypeParser(
      [...DOCUMENT_MIME_TYPES],
      { parseAs: "buffer", bodyLimit: MAX_DOCUMENT_BYTES },
      (_req, body, done) => done(null, body),
    );

    app.post(
      "/media/documents",
      { ...uploader, bodyLimit: MAX_DOCUMENT_BYTES, schema: { tags, response: { 201: MediaAsset } } },
      async (req, reply) => {
        if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
          throw badRequest("document_required", "Send the PDF file as the request body");
        }
        return reply.code(201).send(await service.uploadDocument(actor(req), req.body));
      },
    );
    app.get(
      "/media/documents",
      {
        ...staff,
        schema: {
          tags,
          querystring: z.object({ limit: z.coerce.number().int().min(1).max(200).default(60) }),
          response: { 200: MediaList },
        },
      },
      (req) => service.listDocuments(req.query.limit),
    );

    app.post(
      "/media/images",
      { ...uploader, bodyLimit: MAX_IMAGE_BYTES, schema: { tags, response: { 201: MediaAsset } } },
      async (req, reply) => {
        if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
          throw badRequest("image_required", "Send the image file as the request body");
        }
        return reply.code(201).send(await service.uploadImage(actor(req), req.body));
      },
    );
    app.get(
      "/media/images",
      {
        ...staff,
        schema: {
          tags,
          querystring: z.object({ limit: z.coerce.number().int().min(1).max(200).default(60) }),
          response: { 200: MediaList },
        },
      },
      (req) => service.listImages(req.query.limit),
    );
    app.get(
      "/media/:id",
      { ...staff, schema: { tags, params: z.object({ id: z.uuid() }), response: { 200: MediaAsset } } },
      (req) => service.get(req.params.id),
    );
  };
}

const WIDTH_FILES = new Map(IMAGE_WIDTHS.map((w) => [`${w}.webp`, w]));

const PREVIEW_FILES = new Map(DOCUMENT_PREVIEW_WIDTHS.map((w) => [`preview-${w}.webp`, w]));
/** For link previews only (D-086): made from the stored WebP when asked; CDNs keep it a year. */
const PREVIEW_JPEG = "preview-640.jpg";

const DOCUMENT_FILE = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.pdf$/;

/** Public image delivery, mounted under /v1. Renditions never change, so caches keep them a year. */
export function mediaPublicRoutes(service: MediaService): FastifyPluginAsyncZod {
  return async (app) => {
    app.get(
      "/media/images/:id/:file",
      {
        schema: {
          tags: ["media"],
          params: z.object({ id: z.uuid(), file: z.enum([...WIDTH_FILES.keys()] as [string, ...string[]]) }),
        },
      },
      async (req, reply) => {
        const width = WIDTH_FILES.get(req.params.file) ?? 0;
        const data = await service.rendition(req.params.id, width);
        if (!data) return reply.callNotFound();
        return (
          reply
            .header("content-type", "image/webp")
            .header("cache-control", "public, max-age=31536000, immutable")
            // The student app may be served from another origin than the API.
            .header("cross-origin-resource-policy", "cross-origin")
            .header("x-content-type-options", "nosniff")
            .send(data)
        );
      },
    );

    // A document's first-page preview (D-086): drawn once on upload, never changed.
    app.get(
      "/media/documents/:id/:file",
      {
        schema: {
          tags: ["media"],
          params: z.object({
            id: z.uuid(),
            file: z.enum([PREVIEW_JPEG, ...PREVIEW_FILES.keys()] as [string, ...string[]]),
          }),
        },
      },
      async (req, reply) => {
        const jpeg = req.params.file === PREVIEW_JPEG;
        const width = jpeg ? 640 : PREVIEW_FILES.get(req.params.file);
        const webp = width ? await service.documentPreviewFile(req.params.id, width) : null;
        if (!webp) return reply.callNotFound();
        const data = jpeg
          ? await sharp(webp).flatten({ background: "#ffffff" }).jpeg({ quality: 78 }).toBuffer()
          : webp;
        return reply
          .header("content-type", jpeg ? "image/jpeg" : "image/webp")
          .header("cache-control", "public, max-age=31536000, immutable")
          .header("cross-origin-resource-policy", "cross-origin")
          .header("x-content-type-options", "nosniff")
          .send(data);
      },
    );

    // A document's PDF (D-076). Files never change, so caches keep them a year. Shown in the
    // browser's own PDF viewer; the student app's "Download" link names the saved file.
    app.get(
      "/media/documents/:file",
      { schema: { tags: ["media"], params: z.object({ file: z.string().regex(DOCUMENT_FILE) }) } },
      async (req, reply) => {
        const id = DOCUMENT_FILE.exec(req.params.file)?.[1] ?? "";
        const data = await service.documentFile(id);
        if (!data) return reply.callNotFound();
        return reply
          .header("content-type", "application/pdf")
          .header("content-disposition", 'inline; filename="neponix.pdf"')
          .header("cache-control", "public, max-age=31536000, immutable")
          .header("cross-origin-resource-policy", "cross-origin")
          .header("x-content-type-options", "nosniff")
          .send(data);
      },
    );
  };
}
