/**
 * Image URL helpers with no schema dependency, so the student app's renderer can use them without
 * pulling the validation library into its bundle. Re-exported from `media.ts`.
 */

export const IMAGE_WIDTHS = [480, 960, 1440] as const;
export type ImageWidth = (typeof IMAGE_WIDTHS)[number];

/** Public URL of a document's PDF (D-076). The file never changes, so it is cached for a year. */
export const documentSrc = (assetId: string): string => `/v1/media/documents/${assetId}.pdf`;

/** Widths of a document's first-page preview (D-086): 320 for phones, 640 for sharp screens. */
export const DOCUMENT_PREVIEW_WIDTHS = [320, 640] as const;
export type DocumentPreviewWidth = (typeof DOCUMENT_PREVIEW_WIDTHS)[number];

/** Public URL of a document's first-page preview (D-086). Never changes, so cached for a year. */
export const documentPreviewSrc = (assetId: string, width: DocumentPreviewWidth): string =>
  `/v1/media/documents/${assetId}/preview-${width}.webp`;

/**
 * The largest preview as JPEG, for link previews (Open Graph): some apps that show shared links
 * still don't read WebP. Made from the stored preview when asked, and cached for a year.
 */
export const documentPreviewJpeg = (assetId: string): string =>
  `/v1/media/documents/${assetId}/preview-640.jpg`;

/** Public URL of one rendition. Renditions never change, so they are cached for a year. */
export const imageSrc = (assetId: string, width: ImageWidth): string =>
  `/v1/media/images/${assetId}/${width}.webp`;

/**
 * `srcset` for an image. Renditions are never upscaled, so with the original width known each
 * candidate gets its true pixel width and widths beyond the original are left out.
 */
export function imageSrcSet(assetId: string, originalWidth?: number | null): string {
  const candidates: string[] = [];
  for (const w of IMAGE_WIDTHS) {
    if (!originalWidth || w <= originalWidth) {
      candidates.push(`${imageSrc(assetId, w)} ${w}w`);
    } else {
      candidates.push(`${imageSrc(assetId, w)} ${originalWidth}w`);
      break;
    }
  }
  return candidates.join(", ");
}
