import { randomUUID } from "node:crypto";
import type { MediaAsset, MediaList } from "@elearning/contracts";
import type { Database, Tx } from "../../db/client.js";
import type { AuthUser, StaffRole } from "../../lib/auth.js";
import { forbidden, notFound } from "../../lib/errors.js";
import { recordAudit } from "../ops/audit.js";
import { processImage } from "./images.js";
import { type ImageRenditions, type MediaRow, mediaRepo as repo } from "./repo.js";
import { imageKey, type MediaStorage } from "./storage.js";

export const MEDIA_UPLOADERS: readonly StaffRole[] = ["author", "academic_admin", "owner"];

function toAsset(row: MediaRow): MediaAsset {
  const r = row.renditions as Partial<ImageRenditions>;
  return {
    id: row.id,
    kind: row.kind,
    status: row.status,
    width: r.width ?? null,
    height: r.height ?? null,
    bytes: r.bytes ?? null,
    createdBy: row.createdBy,
    createdAt: row.createdAt.toISOString(),
  };
}

/** Media module: image upload and processing (C-09). Video upload follows the video host (ADR-0002). */
export function createMediaService(db: Database, storage: MediaStorage) {
  const tx = <T>(work: (t: Tx) => Promise<T>): Promise<T> => db.orm.transaction(work);

  return {
    uploadImage: async (actor: AuthUser, data: Buffer): Promise<MediaAsset> => {
      if (!actor.roles.some((r) => MEDIA_UPLOADERS.includes(r))) throw forbidden();
      const image = await processImage(data);
      const id = randomUUID();
      // Files first: a row only ever points at files that exist.
      for (const [width, buffer] of image.renditions) await storage.put(imageKey(id, width), buffer);
      return tx(async (t) => {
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
    },

    get: (id: string): Promise<MediaAsset> =>
      tx(async (t) => {
        const row = await repo.get(t, id);
        if (!row) throw notFound("Media");
        return toAsset(row);
      }),

    listImages: (limit: number): Promise<MediaList> =>
      tx(async (t) => ({ items: (await repo.listImages(t, limit)).map(toAsset) })),

    /** Bytes of one rendition for public delivery, or null. */
    rendition: (id: string, width: number): Promise<Buffer | null> => storage.get(imageKey(id, width)),
  };
}

export type MediaService = ReturnType<typeof createMediaService>;
