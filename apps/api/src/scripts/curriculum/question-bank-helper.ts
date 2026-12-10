import type { CreateItem } from "@elearning/contracts";
import type { ContentService } from "../../modules/content/service.js";
import { opt, p, publishItemIfMissing, type SeedStats, type StaffPool, whyWrong } from "./helpers.js";

/** Specification for a difficulty-graded, bilingual MCQ in the centralised question bank. */
export interface BankQuestionSpec {
  nodeCode: string;
  title: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  marks: number;
  tags: string[];
  pastPaperRef?: string;
  ne: string;
  en: string;
  options: Array<{ id: "a" | "b" | "c" | "d"; ne: string; en: string }>;
  correct: "a" | "b" | "c" | "d";
  whyWrong: Record<string, { ne: string; en: string }>;
  explanation: { ne: string; en: string };
}

/** Converts a `BankQuestionSpec` into a schema-compliant `CreateItem` payload. */
export function toCreateItem(spec: BankQuestionSpec): CreateItem {
  return {
    kind: "question",
    questionType: "mcq",
    body: {
      ne: [p(spec.ne)],
      en: [p(spec.en)],
      options: spec.options.map((o) => opt(o.id, o.ne, o.en)),
    },
    answer: {
      type: "mcq",
      correct: spec.correct,
      whyWrong: whyWrong(spec.whyWrong),
      explanation: {
        ne: [p(spec.explanation.ne)],
        en: [p(spec.explanation.en)],
      },
    },
    meta: {
      title: spec.title,
      marks: spec.marks,
      difficulty: spec.difficulty,
      tags: spec.tags,
      ...(spec.pastPaperRef ? { pastPaperRef: spec.pastPaperRef } : {}),
    },
  };
}

/** Publishes every question in `specs` idempotently under its syllabus `nodeCode`. */
export async function seedQuestionBank(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  specs: readonly BankQuestionSpec[],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  for (const spec of specs) {
    const nodeId = nodes.get(spec.nodeCode);
    if (!nodeId) {
      throw new Error(`Missing syllabus node "${spec.nodeCode}" for question "${spec.title}"`);
    }
    await publishItemIfMissing(
      content,
      people,
      nodeId,
      "practice",
      toCreateItem(spec),
      stats,
      existingTitles,
    );
  }
}
