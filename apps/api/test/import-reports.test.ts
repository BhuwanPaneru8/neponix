import {
  csvRecords,
  IMPORT_EXAMPLES,
  type ImportQuestion,
  parseCsv,
  parseQuestionRow,
} from "@elearning/contracts";
import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { auditLog } from "../src/db/schema/index.js";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

const examples = IMPORT_EXAMPLES.map((values) => {
  const parsed = parseQuestionRow(values);
  if (!parsed.ok) throw new Error(parsed.errors.join("; "));
  return parsed.question;
});
/** The same examples without topic codes, for tests that do not need a curriculum. */
const unplaced = examples.map(({ topicCode: _topic, ...q }) => q);

describe.skipIf(!testDatabaseUrl)("bulk import, counts, search and contributor report", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;
  let ids: Record<string, string>;

  beforeEach(async () => {
    const [author, reviewer, admin] = await Promise.all([
      createUser(ctx.db, "Sita Author"),
      createUser(ctx.db, "Ram Reviewer"),
      createUser(ctx.db, "Admin"),
    ]);
    ids = { author, reviewer, admin };
    app = await buildTestApp(ctx.db, {
      author: { id: author, roles: ["author"] },
      reviewer: { id: reviewer, roles: ["reviewer"] },
      admin: { id: admin, roles: ["academic_admin"] },
    });
  });

  const call = (user: string, method: "GET" | "POST", url: string, body?: object) =>
    app.inject({
      method,
      url: `/v1/studio${url}`,
      headers: { "x-test-user": user },
      ...(body ? { payload: body } : {}),
    });

  /** Program → curriculum → subject → topic "venn-diagrams". */
  async function curriculumWithTopic() {
    const program = (
      await call("admin", "POST", "/programs", { code: "see", nameNe: "एसईई", nameEn: "SEE" })
    ).json();
    const curriculum = (
      await call("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "2078" })
    ).json();
    const subject = (
      await call("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
        parentId: null,
        kind: "subject",
        code: "maths",
        titleNe: "गणित",
        titleEn: "Maths",
      })
    ).json();
    const topic = (
      await call("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
        parentId: subject.id,
        kind: "topic",
        code: "venn-diagrams",
        titleNe: "भेन चित्र",
        titleEn: "Venn diagrams",
      })
    ).json();
    return { curriculumId: curriculum.id as string, topicId: topic.id as string };
  }

  it("imports every row in one go, places rows with a topic, and submits complete ones", async () => {
    const { curriculumId, topicId } = await curriculumWithTopic();
    const res = await call("author", "POST", "/imports/questions", {
      curriculumId,
      rows: examples,
      submitForReview: true,
    });
    expect(res.statusCode).toBe(201);
    const result = res.json();
    expect(result).toMatchObject({ created: 4, placed: 1 });
    // The short-answer example has accepted answers and marks, so every example is complete.
    expect(result.submitted).toBe(4);

    const placements = (await call("author", "GET", `/nodes/${topicId}/placements`)).json();
    expect(placements).toHaveLength(1);
    expect(placements[0]).toMatchObject({ role: "practice", item: { latest: { state: "in_review" } } });

    const audits = await ctx.db.orm.select({ action: auditLog.action }).from(auditLog);
    expect(audits.filter((a) => a.action === "item.import")).toHaveLength(4);
    expect(audits.filter((a) => a.action === "import.questions")).toHaveLength(1);
  });

  it("keeps incomplete rows as drafts", async () => {
    const draft: ImportQuestion = { ...(examples[1] as ImportQuestion), meta: {} };
    const result = (
      await call("author", "POST", "/imports/questions", { rows: [draft], submitForReview: true })
    ).json();
    expect(result).toMatchObject({ created: 1, submitted: 0 });
    const list = (await call("author", "GET", "/items?state=draft")).json();
    expect(list.items).toHaveLength(1);
  });

  it("imports nothing when any row has a problem, and names the rows", async () => {
    const { curriculumId } = await curriculumWithTopic();
    const bad = { ...(examples[0] as ImportQuestion), topicCode: "no-such-topic" };
    const res = await call("author", "POST", "/imports/questions", {
      curriculumId,
      rows: [examples[1], bad],
    });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toMatchObject({
      code: "invalid_import",
      errors: [{ row: 2, message: 'No topic with code "no-such-topic" in this curriculum' }],
    });
    expect((await call("author", "GET", "/items")).json().items).toHaveLength(0);

    const noCurriculum = await call("author", "POST", "/imports/questions", { rows: [examples[0]] });
    expect(noCurriculum.json().code).toBe("curriculum_required");
  });

  it("refuses import from reviewers, and more than 500 rows", async () => {
    expect((await call("reviewer", "POST", "/imports/questions", { rows: [examples[1]] })).statusCode).toBe(
      403,
    );
    const many = Array.from({ length: 501 }, () => examples[1]);
    expect((await call("author", "POST", "/imports/questions", { rows: many })).statusCode).toBe(400);
  });

  it("imports a real CSV file end to end", async () => {
    const csv = [
      "Type,Title,Marks,Question (EN),Correct",
      'numeric,"Area, square",१,"Area of a square with side $3$?",9',
      "short,Capital,1,Capital of Nepal?,Kathmandu | काठमाडौं",
    ].join("\r\n");
    const { records } = csvRecords(csv);
    const rows = records.map((r) => {
      const parsed = parseQuestionRow(r.values);
      if (!parsed.ok) throw new Error(parsed.errors.join("; "));
      return parsed.question;
    });
    const res = await call("author", "POST", "/imports/questions", { rows });
    expect(res.statusCode).toBe(201);
    const found = (await call("author", "GET", "/items?q=square")).json();
    expect(found.items.map((i: { latest: { title: string } }) => i.latest.title)).toEqual(["Area, square"]);
  });

  it("searches titles and tags, treating % and _ literally", async () => {
    await call("author", "POST", "/imports/questions", { rows: unplaced });
    const titles = async (q: string) =>
      (await call("author", "GET", `/items?q=${encodeURIComponent(q)}`))
        .json()
        .items.map((i: { latest: { title: string } }) => i.latest.title);
    expect(await titles("UNION")).toEqual(
      expect.arrayContaining(["Cardinality of a union", "Union of two sets"]),
    );
    expect(await titles("venn")).toEqual(["Cardinality of a union"]);
    expect(await titles("%")).toEqual([]);
  });

  it("counts items per state, mine, and the review queue", async () => {
    await call("author", "POST", "/imports/questions", { rows: unplaced.slice(0, 2), submitForReview: true });
    await call("author", "POST", "/imports/questions", { rows: unplaced.slice(2) });
    const mine = (await call("author", "GET", "/items/counts")).json();
    expect(mine.all).toMatchObject({ in_review: 2, draft: 2, published: 0 });
    expect(mine.mine).toMatchObject({ in_review: 2, draft: 2 });
    expect(mine.reviewQueue).toBe(0);
    const reviewer = (await call("reviewer", "GET", "/items/counts")).json();
    expect(reviewer.reviewQueue).toBe(2);
    expect(reviewer.mine.draft).toBe(0);
  });

  it("reports approved units and reviews per person for a Nepal-time period, as JSON and CSV", async () => {
    const result = (
      await call("author", "POST", "/imports/questions", {
        rows: unplaced.slice(0, 2),
        submitForReview: true,
      })
    ).json();
    const versions = await ctx.db.sql<{ id: string }[]>`select id from item_versions order by created_at`;
    const [first, second] = versions;
    await call("reviewer", "POST", `/versions/${first?.id}/review`, { decision: "approve" });
    await call("reviewer", "POST", `/versions/${second?.id}/review`, {
      decision: "changes_requested",
      comment: "Fix the unit",
    });
    expect(result.itemIds).toHaveLength(2);

    // Kathmandu "today" for the period.
    const today = new Date(Date.now() + 345 * 60_000).toISOString().slice(0, 10);
    expect((await call("author", "GET", `/reports/contributions?from=${today}&to=${today}`)).statusCode).toBe(
      403,
    );

    const report = (await call("admin", "GET", `/reports/contributions?from=${today}&to=${today}`)).json();
    expect(report.timezone).toBe("Asia/Kathmandu");
    const byName = Object.fromEntries(report.contributors.map((c: { name: string }) => [c.name, c]));
    expect(byName["Sita Author"]).toMatchObject({ approvedUnits: 1, approvedNew: 1, approvedQuestions: 1 });
    expect(byName["Ram Reviewer"]).toMatchObject({
      reviewsApproved: 1,
      reviewsChangesRequested: 1,
      approvedUnits: 0,
    });
    expect(report.lines).toHaveLength(3);

    const csv = await call("admin", "GET", `/reports/contributions.csv?from=${today}&to=${today}`);
    expect(csv.statusCode).toBe(200);
    expect(csv.headers["content-type"]).toContain("text/csv");
    expect(csv.headers["content-disposition"]).toContain(`contributions-summary-${today}-to-${today}.csv`);
    const rows = parseCsv(csv.body);
    expect(rows[0]?.[0]).toBe("Name");
    expect(rows.find((r) => r[0] === "Sita Author")?.[2]).toBe("1");

    const lines = parseCsv(
      (await call("admin", "GET", `/reports/contributions.csv?from=${today}&to=${today}&view=lines`)).body,
    );
    expect(lines).toHaveLength(4);

    const old = (await call("admin", "GET", "/reports/contributions?from=2020-01-01&to=2020-01-31")).json();
    expect(old.contributors).toEqual([]);
    const audits = await ctx.db.orm.select({ action: auditLog.action }).from(auditLog);
    expect(audits.filter((a) => a.action === "report.contributions").length).toBeGreaterThanOrEqual(3);
  });

  it("lists staff names and roles for any staff member", async () => {
    await ctx.db
      .sql`insert into staff_roles (user_id, role) values (${ids.author as string}, 'author'), (${ids.reviewer as string}, 'reviewer')`;
    const staff = (await call("author", "GET", "/staff")).json();
    expect(staff).toEqual([
      { id: ids.reviewer, name: "Ram Reviewer", roles: ["reviewer"] },
      { id: ids.author, name: "Sita Author", roles: ["author"] },
    ]);
    expect((await app.inject({ method: "GET", url: "/v1/studio/staff" })).statusCode).toBe(401);
  });
});
