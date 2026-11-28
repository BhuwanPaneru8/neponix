import { IMAGE_WIDTHS, type ImageWidth } from "@elearning/contracts";
import sharp, { type Metadata } from "sharp";
import { badRequest } from "../../lib/errors.js";

const ACCEPTED_FORMATS = new Set(["jpeg", "png", "webp"]);
/** Refuse decompression bombs: 40 megapixels is far beyond any phone photo we need. */
const MAX_INPUT_PIXELS = 40_000_000;

export interface ProcessedImage {
  width: number;
  height: number;
  renditions: Map<ImageWidth, Buffer>;
}

/**
 * Turns an uploaded image into WebP renditions at the standard widths (never upscaled). The real
 * format is read from the bytes, not trusted from the request. Re-encoding drops all metadata,
 * including EXIF GPS location, and applies the camera's orientation.
 */
export async function processImage(input: Buffer): Promise<ProcessedImage> {
  let meta: Metadata;
  try {
    meta = await sharp(input, { limitInputPixels: MAX_INPUT_PIXELS }).metadata();
  } catch {
    throw badRequest("invalid_image", "The file is not a readable image");
  }
  if (!meta.format || !ACCEPTED_FORMATS.has(meta.format)) {
    throw badRequest("unsupported_image", "Upload a JPEG, PNG or WebP image");
  }
  if (!meta.width || !meta.height) throw badRequest("invalid_image", "The image has no size");
  if ((meta.pages ?? 1) > 1) throw badRequest("unsupported_image", "Animated images are not supported");

  // EXIF orientations 5–8 rotate by 90°, swapping width and height.
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;

  const renditions = new Map<ImageWidth, Buffer>();
  try {
    const base = sharp(input, { limitInputPixels: MAX_INPUT_PIXELS }).rotate();
    const pairs = await Promise.all(
      IMAGE_WIDTHS.map(async (target) => {
        const buffer = await base
          .clone()
          .resize({ width: Math.min(target, width), withoutEnlargement: true })
          .webp({ quality: 78, effort: 4 })
          .toBuffer();
        return [target, buffer] as const;
      }),
    );
    for (const [target, buffer] of pairs) renditions.set(target, buffer);
  } catch {
    throw badRequest("invalid_image", "The image could not be processed");
  }
  return { width, height, renditions };
}
