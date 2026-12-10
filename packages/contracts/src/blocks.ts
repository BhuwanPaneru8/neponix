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

export const DiagramTone = z.enum(["primary", "success", "warning", "danger", "neutral"]);
export type DiagramTone = z.infer<typeof DiagramTone>;

export const DiagramSpec = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("venn2"),
    universalLabel: z.string().max(40).optional(),
    aLabel: z.string().min(1).max(60),
    bLabel: z.string().min(1).max(60),
    onlyA: z.string().min(1).max(60),
    both: z.string().min(1).max(60),
    onlyB: z.string().min(1).max(60),
    outside: z.string().max(60).optional(),
  }),
  z.object({
    kind: z.literal("coordinate"),
    xRange: z.tuple([z.number().finite(), z.number().finite()]),
    yRange: z.tuple([z.number().finite(), z.number().finite()]),
    curves: z
      .array(
        z.object({
          label: z.string().min(1).max(80),
          points: z
            .array(z.tuple([z.number().finite(), z.number().finite()]))
            .min(2)
            .max(200),
          tone: DiagramTone.optional(),
        }),
      )
      .min(1)
      .max(6),
    points: z
      .array(z.object({ x: z.number().finite(), y: z.number().finite(), label: z.string().min(1).max(60) }))
      .max(12)
      .optional(),
  }),
  z.object({
    kind: z.literal("flowchart"),
    direction: z.enum(["vertical", "horizontal"]).optional(),
    steps: z
      .array(
        z.object({
          label: z.string().min(1).max(100),
          detail: z.string().max(200).optional(),
          tone: DiagramTone.optional(),
        }),
      )
      .min(2)
      .max(8),
  }),
  z.object({
    kind: z.literal("barChart"),
    unit: z.string().max(24).optional(),
    bars: z
      .array(
        z.object({
          label: z.string().min(1).max(60),
          value: z.number().finite(),
          tone: DiagramTone.optional(),
        }),
      )
      .min(2)
      .max(10),
  }),
  z.object({
    kind: z.literal("geometry"),
    shape: z.enum(["rightTriangle", "circle", "parallelLines"]),
    aLabel: z.string().max(40).optional(),
    bLabel: z.string().max(40).optional(),
    cLabel: z.string().max(40).optional(),
    angleLabel: z.string().max(40).optional(),
  }),
]);
export type DiagramSpec = z.infer<typeof DiagramSpec>;

export const ExplorerKind = z.enum([
  "linearGraph",
  "compoundInterest",
  "ohmsLaw",
  "quadratic",
  "lensFormula",
]);
export type ExplorerKind = z.infer<typeof ExplorerKind>;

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
  z.object({
    type: z.literal("formulaCard"),
    title: z.string().min(1).max(200),
    latex: z.string().min(1).max(4000),
    variables: z
      .array(z.object({ symbol: z.string().min(1).max(100), meaning: z.string().min(1).max(300) }))
      .max(12)
      .optional(),
    whenToUse: z.string().min(1).max(400).optional(),
  }),
  z.object({
    type: z.literal("diagram"),
    title: z.string().min(1).max(200).optional(),
    caption: Inlines.optional(),
    spec: DiagramSpec,
  }),
  z.object({
    type: z.literal("quickCheck"),
    prompt: Inlines,
    options: z
      .array(z.object({ id: z.string().regex(/^[a-z0-9]{1,8}$/), text: Inlines }))
      .min(2)
      .max(6),
    correct: z.string().regex(/^[a-z0-9]{1,8}$/),
    explanation: Inlines,
    hint: Inlines.optional(),
  }),
  z.object({
    type: z.literal("explorer"),
    kind: ExplorerKind,
    title: z.string().min(1).max(200),
    description: z.string().max(400).optional(),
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
    case "formulaCard":
      return block.title.trim().length > 0 && block.latex.trim().length > 0;
    case "diagram":
      return true;
    case "quickCheck":
      return inlinesHaveContent(block.prompt) && block.options.length >= 2;
    case "explorer":
      return block.title.trim().length > 0;
    case "callout":
    case "workedStep":
      return block.blocks.some(blockHasContent);
  }
}

/** True when at least one language has at least one non-empty block. */
export const hasContent = (value: LocalizedBlocks | undefined): boolean =>
  (value?.ne?.some(blockHasContent) ?? false) || (value?.en?.some(blockHasContent) ?? false);
