/**
 * Image URL helpers with no schema dependency, so the student app's renderer can use them without
 * pulling the validation library into its bundle. Re-exported from `media.ts`.
 */

export const IMAGE_WIDTHS = [480, 960, 1440] as const;
export type ImageWidth = (typeof IMAGE_WIDTHS)[number];

/** Public URL of a document's PDF (D-076). The file never changes, so it is cached for a year. */
export const documentSrc = (assetId: string): string => `/v1/media/documents/${assetId}.pdf`;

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
