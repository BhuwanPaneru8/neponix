import { z } from "zod";
import { QuestionType } from "./content.js";

/** Levels of the syllabus tree. Programs may use fewer levels (product architecture §1). */
export const NodeKind = z.enum(["subject", "unit", "chapter", "topic"]);
export type NodeKind = z.infer<typeof NodeKind>;

export const CurriculumStatus = z.enum(["draft", "active", "retired"]);
export type CurriculumStatus = z.infer<typeof CurriculumStatus>;

const code = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase letters, digits and single hyphens");
const title = z.string().trim().min(1).max(200);

export const CreateProgram = z.object({ code, nameNe: title, nameEn: title });
export type CreateProgram = z.infer<typeof CreateProgram>;
export const Program = CreateProgram.extend({ id: z.uuid() });
export type Program = z.infer<typeof Program>;

export const CreateCurriculum = z.object({ versionLabel: z.string().trim().min(1).max(64) });
export type CreateCurriculum = z.infer<typeof CreateCurriculum>;
export const Curriculum = CreateCurriculum.extend({
  id: z.uuid(),
  programId: z.uuid(),
  status: CurriculumStatus,
});
export type Curriculum = z.infer<typeof Curriculum>;

export const CreateNode = z.object({
  parentId: z.uuid().nullable(),
  kind: NodeKind,
  code,
  titleNe: title,
  titleEn: title,
});
export type CreateNode = z.infer<typeof CreateNode>;

export const UpdateNode = z
  .object({ titleNe: title, titleEn: title, code })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "at least one field is required");
export type UpdateNode = z.infer<typeof UpdateNode>;

export const MoveNode = z.object({ parentId: z.uuid().nullable(), position: z.number().int().min(0) });
export type MoveNode = z.infer<typeof MoveNode>;

export const Node = z.object({
  id: z.uuid(),
  curriculumId: z.uuid(),
  parentId: z.uuid().nullable(),
  kind: NodeKind,
  code: z.string(),
  titleNe: z.string(),
  titleEn: z.string(),
  position: z.number().int(),
});
export type Node = z.infer<typeof Node>;

export type NodeTree = Node & { children: NodeTree[] };
export const NodeTree: z.ZodType<NodeTree> = Node.extend({
  get children() {
    return z.array(NodeTree);
  },
}).meta({ id: "NodeTree" });

const isoDate = z.iso.date();

export const CreateExam = z.object({
  body: z.string().trim().min(1).max(64),
  name: title,
  validFrom: isoDate,
  validTo: isoDate.nullable(),
});
export type CreateExam = z.infer<typeof CreateExam>;
export const Exam = CreateExam.extend({ id: z.uuid(), programId: z.uuid() });
export type Exam = z.infer<typeof Exam>;

export const SpecRow = z.object({
  subjectNodeId: z.uuid(),
  areaNodeId: z.uuid().nullable(),
  itemType: QuestionType,
  itemCount: z.number().int().positive(),
  marksEach: z.number().int().positive(),
});
export type SpecRow = z.infer<typeof SpecRow>;
/** The specification grid is replaced as a whole, which keeps edits simple and atomic. */
export const ReplaceSpecGrid = z.object({ rows: z.array(SpecRow).max(500) });
export type ReplaceSpecGrid = z.infer<typeof ReplaceSpecGrid>;
