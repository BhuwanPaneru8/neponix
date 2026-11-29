import { createHash, randomUUID } from "node:crypto";
import type { MediaAsset, MediaList } from "@elearning/contracts";
import type { Database, Tx } from "../../db/client.js";
import type { AuthUser, StaffRole } from "../../lib/auth.js";
import { forbidden, notFound } from "../../lib/errors.js";
import { recordAudit } from "../ops/audit.js";
import { checkDocument } from "./documents.js";
import { processImage } from "./images.js";
import { type ImageRenditions, type MediaRow, mediaRepo as repo } from "./repo.js";
import { documentKey, imageKey, type MediaStorage } from "./storage.js";

export const MEDIA_UPLOADERS: readonly StaffRole[] = ["author", "teacher", "academic_admin", "owner"];

function toAsset(row: MediaRow): MediaAsset {
  const r = row.renditions as Partial<ImageRenditions> & { pages?: number };
  return {
    id: row.id,
    kind: row.kind,
    status: row.status,
    width: r.width ?? null,
    height: r.height ?? null,
    bytes: r.bytes ?? null,
    pages: r.pages ?? null,
    createdBy: row.createdBy,
    createdAt: row.createdAt.toISOString(),
  };
}

/** Media module: images (C-09) and PDF documents (D-076). Video follows the video host (ADR-0002). */
export function createMediaService(db: Database, storage: MediaStorage) {
  const tx = <T>(work: (t: Tx) => Promise<T>): Promise<T> => db.orm.transaction(work);

  return {
    uploadImage: async (actor: AuthUser, data: Buffer): Promise<MediaAsset> => {
      if (!actor.roles.some((r) => MEDIA_UPLOADERS.includes(r))) throw forbidden();
      const image = await processImage(data);
      const id = randomUUID();
      const writtenKeys: string[] = [];
      try {
        // Files first: a row only ever points at files that exist.
        for (const [width, buffer] of image.renditions) {
          const key = imageKey(id, width);
          await storage.put(key, buffer);
          writtenKeys.push(key);
        }
        return await tx(async (t) => {
          const row = await repo.insert(t, {
            id,
            provider: storage.provider,
            kind: "image",
            createdBy: actor.id,
            renditions: {
              width: image.width,
              height: image.height,
              bytes: data.length,
              format: "webp",
              widths: [...image.renditions.keys()],
            },
          });
          await recordAudit(t, {
            actorUserId: actor.id,
            action: "media.upload",
            targetType: "media",
            targetId: id,
          });
          return toAsset(row);
        });
      } catch (err) {
        if (storage.delete && writtenKeys.length > 0) {
          await Promise.allSettled(writtenKeys.map((k) => storage.delete?.(k)));
        }
        throw err;
      }
    },

    /**
     * Stores a checked PDF as a document asset (D-076). Uploading the same bytes again returns the
     * asset already stored, so a repeated upload or import never duplicates a file (D-077).
     */
    uploadDocument: async (actor: AuthUser, data: Buffer): Promise<MediaAsset> => {
      if (!actor.roles.some((r) => MEDIA_UPLOADERS.includes(r))) throw forbidden();
      const sha256 = createHash("sha256").update(data).digest("hex");
      const known = await repo.documentBySha(db.orm, sha256);
      if (known && known.status === "ready") return toAsset(known);
      const { pages } = await checkDocument(data);
      const id = randomUUID();
      const key = documentKey(id);
      await storage.put(key, data);
      try {
        return await tx(async (t) => {
          const row = await repo.insert(t, {
            id,
            provider: storage.provider,
            kind: "document",
            createdBy: actor.id,
            renditions: { bytes: data.length, pages, format: "pdf", sha256 },
          });
          await recordAudit(t, {
            actorUserId: actor.id,
            action: "media.upload",
            targetType: "media",
            targetId: id,
          });
          return toAsset(row);
        });
      } catch (err) {
        await storage.delete?.(key);
        throw err;
      }
    },

    listDocuments: async (limit: number): Promise<MediaList> => ({
      items: (await repo.listImages(db.orm, limit, "document")).map(toAsset),
    }),

    /** Size and page count of a stored document, or null when there is no such document (D-076). */
    documentFacts: async (id: string): Promise<{ bytes: number; pages: number } | null> => {
      const row = await repo.get(db.orm, id);
      if (row?.kind !== "document" || row.status !== "ready") return null;
      const r = row.renditions as { bytes?: number; pages?: number };
      return r.bytes && r.pages ? { bytes: r.bytes, pages: r.pages } : null;
    },

    /** Bytes of a document's PDF for public delivery, or null. */
    documentFile: (id: string): Promise<Buffer | null> => storage.get(documentKey(id)),

    get: async (id: string): Promise<MediaAsset> => {
      const row = await repo.get(db.orm, id);
      if (!row) throw notFound("Media");
      return toAsset(row);
    },

    listImages: async (limit: number): Promise<MediaList> => ({
      items: (await repo.listImages(db.orm, limit)).map(toAsset),
    }),

    /** Bytes of one rendition for public delivery, or null. */
    rendition: (id: string, width: number): Promise<Buffer | null> => storage.get(imageKey(id, width)),
  };
}

export type MediaService = ReturnType<typeof createMediaService>;
