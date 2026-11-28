import { describe, expect, it } from "vitest";
import { auditLog, curricula, items, itemVersions, programs, reviews } from "../src/db/schema/index.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

/** Collects the Postgres error message from a failing promise, even when wrapped by Drizzle. */
async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    const cause = (error as { cause?: { message?: string } }).cause;
    return `${(error as Error).message} ${cause?.message ?? ""}`;
  }
  throw new Error("expected the statement to fail");
}

describe.skipIf(!testDatabaseUrl)("database integrity rules", () => {
  const ctx = useTestDatabase();

  async function draftQuestion(authorId: string) {
    const [item] = await ctx.db.orm
      .insert(items)
      .values({ kind: "question", questionType: "mcq", ownerId: authorId })
      .returning();
    const [version] = await ctx.db.orm
      .insert(itemVersions)
      .values({ itemId: item!.id, versionNo: 1, authorId })
      .returning();
    return { item: item!, version: version! };
  }

  it("rejects a review by the version's own author (two-person verification)", async () => {
    const author = await createUser(ctx.db);
    const { version } = await draftQuestion(author);
    const message = await failure(
      ctx.db.orm
        .insert(reviews)
        .values({ itemVersionId: version.id, reviewerId: author, decision: "approve" }),
    );
    expect(message).toContain("reviewer cannot review their own or edited version");
  });

  it("accepts a review by someone else", async () => {
    const author = await createUser(ctx.db);
    const reviewer = await createUser(ctx.db);
    const { version } = await draftQuestion(author);
    await ctx.db.orm
      .insert(reviews)
      .values({ itemVersionId: version.id, reviewerId: reviewer, decision: "approve" });
  });

  it("allows only one in-progress version per item", async () => {
    const author = await createUser(ctx.db);
    const { item } = await draftQuestion(author);
    const message = await failure(
      ctx.db.orm.insert(itemVersions).values({ itemId: item.id, versionNo: 2, authorId: author }),
    );
    expect(message).toContain("item_versions_one_open_idx");
  });

  it("requires a question type exactly when the item is a question", async () => {
    const author = await createUser(ctx.db);
    const message = await failure(
      ctx.db.orm.insert(items).values({ kind: "lesson", questionType: "mcq", ownerId: author }),
    );
    expect(message).toContain("items_question_type_matches_kind");
  });

  it("allows only one active curriculum per program", async () => {
    const [program] = await ctx.db.orm
      .insert(programs)
      .values({ code: "see-grade-10", nameNe: "एसईई", nameEn: "SEE" })
      .returning();
    await ctx.db.orm
      .insert(curricula)
      .values({ programId: program!.id, versionLabel: "v1", status: "active" });
    const message = await failure(
      ctx.db.orm.insert(curricula).values({ programId: program!.id, versionLabel: "v2", status: "active" }),
    );
    expect(message).toContain("curricula_one_active_idx");
  });

  it("lets a user be deleted while keeping their audit entries, anonymised", async () => {
    const userId = await createUser(ctx.db);
    await ctx.db.orm.insert(auditLog).values({ actorUserId: userId, action: "test", targetType: "test" });
    await ctx.db.sql`delete from users where id = ${userId}`;
    const rows = await ctx.db.sql<{ actor_user_id: string | null }[]>`select actor_user_id from audit_log`;
    expect(rows).toEqual([{ actor_user_id: null }]);
  });

  it("still refuses any other change to an audit entry", async () => {
    const [row] = await ctx.db.orm
      .insert(auditLog)
      .values({ action: "test", targetType: "test" })
      .returning();
    const message = await failure(ctx.db.sql`update audit_log set action = 'tampered' where id = ${row!.id}`);
    expect(message).toContain("append-only");
  });

  it("keeps the audit log append-only", async () => {
    const [row] = await ctx.db.orm
      .insert(auditLog)
      .values({ action: "test", targetType: "test" })
      .returning();
    const message = await failure(ctx.db.sql`delete from audit_log where id = ${row!.id}`);
    expect(message).toContain("append-only");
  });
});
