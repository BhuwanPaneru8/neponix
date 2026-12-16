import type { CreateItem } from "@elearning/contracts";
import type { ContentService } from "../../modules/content/service.js";
import { p, publishItemIfMissing, type SeedStats, type StaffPool } from "./helpers.js";

export interface WrittenSchemeStep {
  en: string;
  ne?: string;
  marks: number;
}

export interface WrittenBankSpec {
  nodeCode: string;
  tier: "vsaq" | "saq" | "laq";
  marks: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  code: string;
  promptEn: string;
  promptNe?: string;
  answerEn: string;
  answerNe?: string;
  scheme: WrittenSchemeStep[];
}

const QUESTION_TYPE = {
  vsaq: "written_vsaq",
  saq: "written_saq",
  laq: "written_laq",
} as const;

export const vsaq = (
  nodeCode: string,
  code: string,
  difficulty: 1 | 2 | 3 | 4 | 5,
  promptEn: string,
  promptNe: string,
  answerEn: string,
  answerNe: string,
  marks = 1,
): WrittenBankSpec => ({
  nodeCode,
  tier: "vsaq",
  marks,
  difficulty,
  code,
  promptEn,
  promptNe,
  answerEn,
  answerNe,
  scheme: [{ en: answerEn, ne: answerNe, marks }],
});

export const saq = (
  nodeCode: string,
  code: string,
  difficulty: 1 | 2 | 3 | 4 | 5,
  promptEn: string,
  promptNe: string,
  answerEn: string,
  answerNe: string,
  scheme: WrittenSchemeStep[],
  marks = 4,
): WrittenBankSpec => ({
  nodeCode,
  tier: "saq",
  marks,
  difficulty,
  code,
  promptEn,
  promptNe,
  answerEn,
  answerNe,
  scheme,
});

export const laq = (
  nodeCode: string,
  code: string,
  difficulty: 1 | 2 | 3 | 4 | 5,
  promptEn: string,
  promptNe: string,
  answerEn: string,
  answerNe: string,
  scheme: WrittenSchemeStep[],
  marks = 8,
): WrittenBankSpec => ({
  nodeCode,
  tier: "laq",
  marks,
  difficulty,
  code,
  promptEn,
  promptNe,
  answerEn,
  answerNe,
  scheme,
});

export async function seedWrittenBankList(
  specs: readonly WrittenBankSpec[],
  content: ContentService,
  people: StaffPool,
  nodeByCode: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  for (const spec of specs) {
    const nodeId = nodeByCode.get(spec.nodeCode);
    if (!nodeId) {
      throw new Error(`Written bank "${spec.code}" references unknown nodeCode "${spec.nodeCode}"`);
    }

    const questionType = QUESTION_TYPE[spec.tier];
    const promptNe = spec.promptNe ?? spec.promptEn;
    const answerNe = spec.answerNe ?? spec.answerEn;

    const item: CreateItem = {
      kind: "question",
      questionType,
      body: {
        en: [p(spec.promptEn)],
        ne: [p(promptNe)],
      },
      answer: {
        type: questionType,
        modelAnswer: {
          en: [p(spec.answerEn)],
          ne: [p(answerNe)],
        },
        scheme: spec.scheme.map((step) => ({
          marks: step.marks,
          step: {
            en: [p(step.en)],
            ne: [p(step.ne ?? step.en)],
          },
        })),
      },
      meta: {
        title: `WQB ${spec.code}`,
        marks: spec.marks,
        difficulty: spec.difficulty,
      },
    };

    await publishItemIfMissing(content, people, nodeId, "practice", item, stats, existingTitles);
  }
}
