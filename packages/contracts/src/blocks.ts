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

const LeafBlockSchema = z.discriminatedUnion("type", [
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
    type: z.literal("table"),
    headers: z.array(Inlines).min(1).max(10),
    rows: z.array(z.array(Inlines).min(1).max(10)).min(1).max(50),
    caption: Inlines.optional(),
  }),
]);

export type LeafBlock = z.infer<typeof LeafBlockSchema>;

export type Block =
  | LeafBlock
  | { type: "callout"; variant: (typeof CALLOUT_VARIANTS)[number]; blocks: LeafBlock[] }
  | { type: "workedStep"; n: number; blocks: LeafBlock[] };

export const Block: z.ZodType<Block> = z.discriminatedUnion("type", [
  ...LeafBlockSchema.options,
  z.object({
    type: z.literal("callout"),
    variant: z.enum(CALLOUT_VARIANTS),
    blocks: z.array(LeafBlockSchema).max(50),
  }),
  z.object({
    type: z.literal("workedStep"),
    n: z.number().int().min(1).max(100),
    blocks: z.array(LeafBlockSchema).max(50),
  }),
]);

export const Blocks = z.array(Block).max(400);
export type Blocks = z.infer<typeof Blocks>;

/** The same content in Nepali and/or English (L-03). */
export const LocalizedBlocks = z.object({ ne: Blocks.optional(), en: Blocks.optional() });
export type LocalizedBlocks = z.infer<typeof LocalizedBlocks>;

export const LocalizedInlines = z.object({ ne: Inlines.optional(), en: Inlines.optional() });
export type LocalizedInlines = z.infer<typeof LocalizedInlines>;

const inlinesHaveContent = (inlines: readonly Inline[]): boolean =>
  inlines.some((n) => n.v.trim().length > 0);

function blockHasContent(block: Block): boolean {
  switch (block.type) {
    case "heading":
      return block.text.trim().length > 0;
    case "paragraph":
      return inlinesHaveContent(block.inlines);
    case "math":
      return block.latex.trim().length > 0;
    case "image":
    case "video":
      return true;
    case "list":
      return block.items.some(inlinesHaveContent);
    case "table":
      return block.headers.some(inlinesHaveContent) || block.rows.some((r) => r.some(inlinesHaveContent));
    case "callout":
    case "workedStep":
      return block.blocks.some(blockHasContent);
  }
}

/** True when at least one language has at least one non-empty block. */
export const hasContent = (value: LocalizedBlocks | undefined): boolean =>
  (value?.ne?.some(blockHasContent) ?? false) || (value?.en?.some(blockHasContent) ?? false);
