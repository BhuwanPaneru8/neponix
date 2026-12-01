import { z } from "zod";

/**
 * Uploaded media (C-09). Images are processed on upload into WebP renditions at fixed widths so
 * low-end phones download only the size they show. Video goes to the video host chosen in ADR-0002.
 */

export {
  DOCUMENT_PREVIEW_WIDTHS,
  type DocumentPreviewWidth,
  documentPreviewJpeg,
  documentPreviewSrc,
  documentSrc,
  IMAGE_WIDTHS,
  type ImageWidth,
  imageSrc,
  imageSrcSet,
} from "./media-urls.js";
export const IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
/** Documents are PDF only (D-076): every phone opens them without an extra app. */
export const DOCUMENT_MIME_TYPES = ["application/pdf"] as const;
/** Large enough for a scanned model paper, small enough to download on mobile data. */
export const MAX_DOCUMENT_BYTES = 25 * 1024 * 1024;

export const MediaKind = z.enum(["image", "video", "document"]);
export const MediaStatus = z.enum(["uploading", "processing", "ready", "failed"]);

export const MediaAsset = z.object({
  id: z.uuid(),
  kind: MediaKind,
  status: MediaStatus,
  /** Original pixel size (images), used to reserve space and avoid layout shift. */
  width: z.number().int().nullable(),
  height: z.number().int().nullable(),
  bytes: z.number().int().nullable(),
  /** Number of pages (documents). */
  pages: z.number().int().nullable(),
  createdBy: z.uuid().nullable(),
  createdAt: z.iso.datetime(),
});
export type MediaAsset = z.infer<typeof MediaAsset>;

export const MediaList = z.object({ items: z.array(MediaAsset) });
export type MediaList = z.infer<typeof MediaList>;
