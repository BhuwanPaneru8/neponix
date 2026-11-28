import type { MockPaperState } from "@elearning/contracts";
import { and, asc, count, desc, eq, inArray } from "drizzle-orm";
import type { Queryable, Tx } from "../../db/client.js";
import { mockPaperItems, mockPapers } from "../../db/schema/index.js";
import { firstOrThrow } from "../../lib/db.js";

export interface MockPaperRow {
  id: string;
  examId: string;
  subjectNodeId: string;
  titleNe: string;
  titleEn: string;
  durationMin: number;
  totalMarks: number;
  state: MockPaperState;
  publishedAt: Date | null;
  createdBy: string;
  createdAt: Date;
}

export interface MockPaperItemRow {
  mockPaperId: string;
  itemId: string;
  section: string;
  position: number;
}

const paperColumns = {
  id: mockPapers.id,
  examId: mockPapers.examId,
  subjectNodeId: mockPapers.subjectNodeId,
  titleNe: mockPapers.titleNe,
  titleEn: mockPapers.titleEn,
  durationMin: mockPapers.durationMin,
  totalMarks: mockPapers.totalMarks,
  state: mockPapers.state,
  publishedAt: mockPapers.publishedAt,
  createdBy: mockPapers.createdBy,
  createdAt: mockPapers.createdAt,
};

/** Data access for the assessment module. Only this module touches mock_papers and mock_paper_items. */
export const assessmentRepo = {
  listPapers: (t: Queryable, examId?: string): Promise<MockPaperRow[]> =>
    t
      .select(paperColumns)
      .from(mockPapers)
      .where(examId ? eq(mockPapers.examId, examId) : undefined)
      .orderBy(desc(mockPapers.createdAt), asc(mockPapers.id)),

  listPublishedPapers: (t: Queryable, subjectNodeId?: string): Promise<MockPaperRow[]> =>
    t
      .select(paperColumns)
      .from(mockPapers)
      .where(
        subjectNodeId
          ? and(eq(mockPapers.state, "published"), eq(mockPapers.subjectNodeId, subjectNodeId))
          : eq(mockPapers.state, "published"),
      )
      .orderBy(desc(mockPapers.publishedAt), asc(mockPapers.id)),

  async getPaper(t: Queryable, id: string): Promise<MockPaperRow | undefined> {
    const [row] = await t.select(paperColumns).from(mockPapers).where(eq(mockPapers.id, id));
    return row;
  },

  async insertPaper(
    t: Tx,
    values: {
      examId: string;
      subjectNodeId: string;
      titleNe: string;
      titleEn: string;
      durationMin: number;
      createdBy: string;
    },
  ): Promise<MockPaperRow> {
    return firstOrThrow(await t.insert(mockPapers).values(values).returning(paperColumns));
  },

  async updatePaper(
    t: Tx,
    id: string,
    values: Partial<{
      titleNe: string;
      titleEn: string;
      durationMin: number;
      totalMarks: number;
      state: MockPaperState;
      publishedAt: Date | null;
    }>,
  ): Promise<MockPaperRow> {
    return firstOrThrow(
      await t.update(mockPapers).set(values).where(eq(mockPapers.id, id)).returning(paperColumns),
    );
  },

  listPaperItems: (t: Queryable, mockPaperId: string): Promise<MockPaperItemRow[]> =>
    t
      .select({
        mockPaperId: mockPaperItems.mockPaperId,
        itemId: mockPaperItems.itemId,
        section: mockPaperItems.section,
        position: mockPaperItems.position,
      })
      .from(mockPaperItems)
      .where(eq(mockPaperItems.mockPaperId, mockPaperId))
      .orderBy(asc(mockPaperItems.position)),

  async countItemsByPaper(t: Queryable, paperIds: readonly string[]): Promise<Map<string, number>> {
    if (paperIds.length === 0) return new Map();
    const rows = await t
      .select({ id: mockPaperItems.mockPaperId, n: count() })
      .from(mockPaperItems)
      .where(inArray(mockPaperItems.mockPaperId, [...paperIds]))
      .groupBy(mockPaperItems.mockPaperId);
    return new Map(rows.map((r) => [r.id, Number(r.n)]));
  },

  async replacePaperItems(
    t: Tx,
    mockPaperId: string,
    items: readonly { itemId: string; section: string; position: number }[],
  ): Promise<void> {
    await t.delete(mockPaperItems).where(eq(mockPaperItems.mockPaperId, mockPaperId));
    if (items.length > 0) {
      await t.insert(mockPaperItems).values(items.map((item) => ({ ...item, mockPaperId })));
    }
  },
};
