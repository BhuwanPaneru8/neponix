import { z } from "zod";

/**
 * Uploaded media (C-09). Images are processed on upload into WebP renditions at fixed widths so
 * low-end phones download only the size they show. Video goes to the video host chosen in ADR-0002.
 */

export { IMAGE_WIDTHS, type ImageWidth, imageSrc, imageSrcSet } from "./media-urls.js";
export const IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export const MediaKind = z.enum(["image", "video"]);
export const MediaStatus = z.enum(["uploading", "processing", "ready", "failed"]);

export const MediaAsset = z.object({
  id: z.uuid(),
  kind: MediaKind,
  status: MediaStatus,
  /** Original pixel size (images), used to reserve space and avoid layout shift. */
  width: z.number().int().nullable(),
  height: z.number().int().nullable(),
  bytes: z.number().int().nullable(),
  createdBy: z.uuid().nullable(),
  createdAt: z.iso.datetime(),
});
export type MediaAsset = z.infer<typeof MediaAsset>;

export const MediaList = z.object({ items: z.array(MediaAsset) });
export type MediaList = z.infer<typeof MediaList>;
