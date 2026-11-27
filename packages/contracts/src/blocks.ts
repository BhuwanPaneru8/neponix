import { z } from "zod";

/**
 * Structured content (D-031): bodies are arrays of typed blocks, never raw HTML.
 * One renderer turns these into the student app, the Studio preview and offline packs.
 */

export const TextMark = z.enum(["bold", "italic", "underline"]);

export const Inline = z.discriminatedUnion("t", [
  z.object({ t: z.literal("text"), v: z.string().max(5000), marks: z.array(TextMark).max(3).optional() }),
  z.object({ t: z.literal("math"), v: z.string().min(1).max(2000) }),
]);
export type Inline = z.infer<typeof Inline>;

const Inlines = z.array(Inline).max(500);

const CALLOUT_VARIANTS = ["note", "tip", "commonMistake", "keyPoint", "warning"] as const;

export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; inlines: Inline[] }
  | { type: "math"; latex: string }
  | {
      type: "image";
      assetId: string;
      alt: string;
      caption?: Inline[] | undefined;
      /** Original pixel size, so the space is reserved before the image loads. */
      width?: number | undefined;
      height?: number | undefined;
    }
  | { type: "video"; assetId: string; title: string }
  | { type: "list"; ordered: boolean; items: Inline[][] }
  | { type: "callout"; variant: (typeof CALLOUT_VARIANTS)[number]; blocks: Block[] }
  | { type: "workedStep"; n: number; blocks: Block[] };

export const Block: z.ZodType<Block> = z.lazy(() =>
  z.discriminatedUnion("type", [
    z.object({
      type: z.literal("heading"),
      level: z.union([z.literal(2), z.literal(3)]),
      text: z.string().min(1).max(300),
    }),
    z.object({ type: z.literal("paragraph"), inlines: Inlines }),
    z.object({ type: z.literal("math"), latex: z.string().min(1).max(4000) }),
    z.object({
      type: z.literal("image"),
      assetId: z.uuid(),
      alt: z.string().min(1).max(500),
      caption: Inlines.optional(),
      width: z.number().int().positive().optional(),
      height: z.number().int().positive().optional(),
    }),
    z.object({ type: z.literal("video"), assetId: z.uuid(), title: z.string().min(1).max(300) }),
    z.object({ type: z.literal("list"), ordered: z.boolean(), items: z.array(Inlines).min(1).max(100) }),
    z.object({
      type: z.literal("callout"),
      variant: z.enum(CALLOUT_VARIANTS),
      blocks: z.array(Block).max(50),
    }),
    z.object({
      type: z.literal("workedStep"),
      n: z.number().int().min(1).max(100),
      blocks: z.array(Block).max(50),
    }),
  ]),
);

export const Blocks = z.array(Block).max(400);
export type Blocks = z.infer<typeof Blocks>;

/** The same content in Nepali and/or English (L-03). */
export const LocalizedBlocks = z.object({ ne: Blocks.optional(), en: Blocks.optional() });
export type LocalizedBlocks = z.infer<typeof LocalizedBlocks>;

export const LocalizedInlines = z.object({ ne: Inlines.optional(), en: Inlines.optional() });
export type LocalizedInlines = z.infer<typeof LocalizedInlines>;

/** True when at least one language has at least one block. */
export const hasContent = (value: LocalizedBlocks | undefined): boolean =>
  (value?.ne?.length ?? 0) > 0 || (value?.en?.length ?? 0) > 0;
