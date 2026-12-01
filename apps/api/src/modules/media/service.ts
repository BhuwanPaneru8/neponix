import { createHash, randomUUID } from "node:crypto";
import type { DocumentPreviewWidth, MediaAsset, MediaList } from "@elearning/contracts";
import type { Database, Tx } from "../../db/client.js";
import type { AuthUser, StaffRole } from "../../lib/auth.js";
import { forbidden, notFound } from "../../lib/errors.js";
import { recordAudit } from "../ops/audit.js";
import { type DocumentReading, READING_VERSION, readDocument } from "./document-preview.js";
import { checkDocument } from "./documents.js";
import { processImage } from "./images.js";
import { type ImageRenditions, type MediaRow, mediaRepo as repo } from "./repo.js";
import { documentKey, documentPreviewKey, imageKey, type MediaStorage } from "./storage.js";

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

  /** Reads a PDF and stores its preview files; returns the reading and the keys written (D-086). */
  async function readAndStore(
    id: string,
    data: Buffer,
  ): Promise<{ reading: DocumentReading; keys: string[] }> {
    const { reading, previews } = await readDocument(data);
    const keys: string[] = [];
    try {
      for (const [width, buffer] of previews) {
        const key = documentPreviewKey(id, width);
        await storage.put(key, buffer);
        keys.push(key);
      }
    } catch {
      // Storage refused a preview: keep the file without one rather than lose the upload.
      await Promise.allSettled(keys.map((k) => storage.delete?.(k)));
      return { reading: { ...reading, preview: null }, keys: [] };
    }
    return { reading, keys };
  }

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
      const written = [key];
      try {
        // The first page as a preview, and the text for search (D-086). Never stops the upload.
        const { reading, keys } = await readAndStore(id, data);
        written.push(...keys);
        return await tx(async (t) => {
          const row = await repo.insert(t, {
            id,
            provider: storage.provider,
            kind: "document",
            createdBy: actor.id,
            renditions: { bytes: data.length, pages, format: "pdf", sha256, reading },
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
        await Promise.allSettled(written.map((k) => storage.delete?.(k)));
        throw err;
      }
    },

    /**
     * Reads documents stored before previews existed, or read by an older reader (D-086): at most
     * `limit` per call, oldest first. A file whose PDF is missing is skipped and reported.
     */
    readStoredDocuments: async (
      limit: number,
    ): Promise<{ read: number; previews: number; missing: string[] }> => {
      const rows = await repo.documentsToRead(db.orm, READING_VERSION, limit);
      const result = { read: 0, previews: 0, missing: [] as string[] };
      for (const { id } of rows) {
        const data = await storage.get(documentKey(id));
        if (!data) {
          result.missing.push(id);
          continue;
        }
        const { reading } = await readAndStore(id, data);
        await repo.setReading(db.orm, id, reading);
        result.read += 1;
        if (reading.preview) result.previews += 1;
      }
      return result;
    },

    /** Size of a document's first-page preview, or null when it has none (D-086). */
    documentPreview: async (id: string): Promise<{ width: number; height: number } | null> => {
      const [row] = await repo.readings(db.orm, [id]);
      const preview = row?.reading?.preview;
      return preview ? { width: preview.width, height: preview.height } : null;
    },

    /** Text read from each document, for search (D-086). Documents without text are left out. */
    documentTexts: async (ids: readonly string[]): Promise<Map<string, string>> => {
      const texts = new Map<string, string>();
      for (const row of await repo.readings(db.orm, ids)) {
        if (row.reading?.text) texts.set(row.id, row.reading.text);
      }
      return texts;
    },

    /** One width of a document's first-page preview for public delivery, or null. */
    documentPreviewFile: (id: string, width: DocumentPreviewWidth): Promise<Buffer | null> =>
      storage.get(documentPreviewKey(id, width)),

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
