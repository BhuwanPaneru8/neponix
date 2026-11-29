import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";
import { beforeEach, describe, expect, it } from "vitest";
import type { AuthUser } from "../src/lib/auth.js";
import { createAcademicsService } from "../src/modules/academics/service.js";
import { createContentService } from "../src/modules/content/service.js";
import { createIdentityService } from "../src/modules/identity/service.js";
import { createMediaService } from "../src/modules/media/service.js";
import { type ImportRow, importDocuments } from "../src/scripts/documents/import-core.js";
import { buildTestApp, tempMediaStorage } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

async function pdf(label: string): Promise<Buffer> {
  const doc = await PDFDocument.create();
  doc.addPage().drawText(label, { x: 50, y: 700 });
  return Buffer.from(await doc.save());
}

describe.skipIf(!testDatabaseUrl)("bulk document import (D-077)", () => {
  const ctx = useTestDatabase();
  let root: string;
  let author: AuthUser;
  let deps: Parameters<typeof importDocuments>[0];
  let contentService: ReturnType<typeof createContentService>;

  beforeEach(async () => {
    const [authorId, adminId] = await Promise.all([
      createUser(ctx.db, "Author"),
      createUser(ctx.db, "Admin"),
    ]);
    author = { id: authorId, roles: ["author"] };
    const app = await buildTestApp(ctx.db, { admin: { id: adminId, roles: ["academic_admin"] } });
    const studio = async (url: string, body?: object) => {
      const res = await app.inject({
        method: "POST",
        url: `/v1/studio${url}`,
        headers: { "x-test-user": "admin" },
        ...(body ? { payload: body } : {}),
      });
      if (res.statusCode >= 400) throw new Error(res.body);
      return res.json();
    };
    const program = await studio("/programs", { code: "see-grade-10", nameNe: "एसईई", nameEn: "SEE" });
    const curriculum = await studio(`/programs/${program.id}/curricula`, { versionLabel: "2078" });
    await studio(`/curricula/${curriculum.id}/activate`);
    const node = (parentId: string | null, kind: string, code: string) =>
      studio(`/curricula/${curriculum.id}/nodes`, { parentId, kind, code, titleNe: code, titleEn: code });
    const maths = await node(null, "subject", "compulsory-mathematics");
    await node(maths.id, "chapter", "ci");

    const academics = createAcademicsService(ctx.db);
    const media = createMediaService(ctx.db, tempMediaStorage());
    contentService = createContentService(ctx.db, {
      resolveNodeCodes: academics.resolveNodeCodes,
      usersByIds: createIdentityService(ctx.db).usersByIds,
      documentFacts: media.documentFacts,
    });
    deps = { academics, content: contentService, media };

    root = await mkdtemp(join(tmpdir(), "neponix-import-"));
    await mkdir(join(root, "Formula Sheet"), { recursive: true });
    await writeFile(join(root, "Formula Sheet", "Compound Interest.pdf"), await pdf("CI"));
    await writeFile(join(root, "Formula Sheet", "Model paper.pdf"), await pdf("Paper"));
  });

  const row = (n: number, values: Record<string, string>): ImportRow => ({
    row: n,
    values: {
      status: "ready",
      program: "see-grade-10",
      node_code: "ci",
      type: "formula_sheet",
      language: "en",
      title: "Compound interest: formula sheet",
      file: "Formula Sheet/Compound Interest.pdf",
      ...values,
    },
  });

  it("checks without writing, imports drafts placed in the syllabus, and never imports twice", async () => {
    const rows = [
      row(2, {}),
      row(3, {
        file: "Formula Sheet/Model paper.pdf",
        node_code: "compulsory-mathematics",
        type: "model_paper",
        title: "Model paper 1",
      }),
      row(4, { status: "needs_node" }),
    ];
    const dry = await importDocuments(deps, author, rows, { root, apply: false, submit: false });
    expect(dry.map((r) => r.outcome)).toEqual(["would_import", "would_import", "skipped"]);
    expect((await contentService.listItems({ kind: "document", limit: 50 })).items).toHaveLength(0);

    const done = await importDocuments(deps, author, rows, { root, apply: true, submit: true });
    expect(done.map((r) => r.outcome)).toEqual(["imported", "imported", "skipped"]);
    const items = (await contentService.listItems({ kind: "document", limit: 50 })).items;
    expect(items).toHaveLength(2);
    // Drafts submitted for review, never published by the import.
    expect(items.every((i) => i.latest.state === "in_review")).toBe(true);
    const placements = await contentService.placementsOfItem(done[0]?.itemId ?? "");
    expect(placements.map((p) => p.role)).toEqual(["resource"]);

    const again = await importDocuments(deps, author, rows, { root, apply: true, submit: false });
    expect(again.map((r) => r.outcome)).toEqual(["skipped", "skipped", "skipped"]);
    expect(again[0]?.message).toBe("already imported");
    expect((await contentService.listItems({ kind: "document", limit: 50 })).items).toHaveLength(2);
  });

  it("refuses rows it cannot trust, with a reason for each", async () => {
    const results = await importDocuments(
      deps,
      author,
      [
        row(2, { file: "../../etc/passwd" }),
        row(3, { node_code: "no-such-chapter" }),
        row(4, { program: "unknown" }),
        row(5, { type: "magazine" }),
        row(6, { language: "fr" }),
        row(7, { title: " " }),
        row(8, { file: "Formula Sheet/missing.pdf" }),
      ],
      { root, apply: true, submit: false },
    );
    expect(results.map((r) => r.outcome)).toEqual(Array(7).fill("error"));
    expect(results.map((r) => r.message)).toEqual([
      "the file path leaves the folder",
      'no node "no-such-chapter" in see-grade-10',
      'unknown program "unknown"',
      'unknown type "magazine"',
      'language must be ne, en or both (got "fr")',
      "title is empty",
      "file not found",
    ]);
  });
});
