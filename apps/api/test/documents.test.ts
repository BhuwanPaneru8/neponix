import type { FastifyInstance } from "fastify";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import { beforeEach, describe, expect, it } from "vitest";
import { createMediaService } from "../src/modules/media/service.js";
import type { MediaStorage } from "../src/modules/media/storage.js";
import { buildTestApp, tempMediaStorage } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

/** A real PDF with the given number of pages. */
async function pdf(pages: number, { objectStreams = true } = {}): Promise<Buffer> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pages; i++) doc.addPage([595, 842]).drawText(`Page ${i + 1}`, { x: 50, y: 780 });
  return Buffer.from(await doc.save({ useObjectStreams: objectStreams }));
}

/** A PDF whose trailer says it is encrypted (password-protected), as a reader would see it. */
async function lockedPdf(): Promise<Buffer> {
  const text = (await pdf(1, { objectStreams: false })).toString("latin1");
  return Buffer.from(text.replace("trailer\n<<", "trailer\n<<\n/Encrypt 1 0 R"), "latin1");
}

/** The shape of the student app's index.html that page rendering fills in (D-084). */
const SHELL = `<!doctype html><html lang="ne"><head>
    <meta name="description" content="Site description" />
    <title>Neponix · SEE तयारी</title>
    <link rel="canonical" href="https://neponix.example/" />
    <meta property="og:title" content="Neponix" />
    <meta property="og:description" content="Site description" />
    <meta property="og:url" content="https://neponix.example/" />
  </head><body><div id="root"></div></body></html>`;

const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

describe.skipIf(!testDatabaseUrl)("document files (D-076)", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;
  let storage: MediaStorage;

  beforeEach(async () => {
    const [author, reviewer, admin] = await Promise.all([
      createUser(ctx.db, "Author"),
      createUser(ctx.db, "Reviewer"),
      createUser(ctx.db, "Admin"),
    ]);
    storage = tempMediaStorage();
    app = await buildTestApp(
      ctx.db,
      {
        author: { id: author, roles: ["author"] },
        reviewer: { id: reviewer, roles: ["reviewer"] },
        admin: { id: admin, roles: ["academic_admin"] },
      },
      storage,
      { loadIndexHtml: async () => SHELL },
    );
  });

  const upload = (user: string | null, body: Buffer, type = "application/pdf") =>
    app.inject({
      method: "POST",
      url: "/v1/studio/media/documents",
      headers: { "content-type": type, ...(user ? { "x-test-user": user } : {}) },
      payload: body,
    });

  const studio = (user: string, method: "GET" | "POST" | "PATCH", url: string, body?: object) =>
    app.inject({
      method,
      url: `/v1/studio${url}`,
      headers: { "x-test-user": user },
      ...(body ? { payload: body } : {}),
    });
  const ok = async (res: Awaited<ReturnType<typeof studio>>) => {
    if (res.statusCode >= 400) throw new Error(`${res.statusCode}: ${res.body}`);
    return res.json();
  };

  it("stores a PDF unchanged with its page count, and serves it with long caching", async () => {
    const file = await pdf(3);
    const res = await upload("author", file);
    expect(res.statusCode).toBe(201);
    const asset = res.json();
    expect(asset).toMatchObject({ kind: "document", status: "ready", pages: 3, bytes: file.length });

    const got = await app.inject({ method: "GET", url: `/v1/media/documents/${asset.id}.pdf` });
    expect(got.statusCode).toBe(200);
    expect(got.headers["content-type"]).toBe("application/pdf");
    expect(got.headers["cache-control"]).toBe("public, max-age=31536000, immutable");
    expect(got.headers["x-content-type-options"]).toBe("nosniff");
    expect(got.headers["content-disposition"]).toMatch(/^inline/);
    // Exactly the bytes the author uploaded.
    expect(Buffer.compare(got.rawPayload, file)).toBe(0);

    const list = await ok(await studio("author", "GET", "/media/documents"));
    expect(list.items.map((i: { id: string }) => i.id)).toEqual([asset.id]);

    // Its first page was drawn on upload (D-086): WebP for students, JPEG for link previews.
    for (const [name, type, width] of [
      ["preview-320.webp", "image/webp", 320],
      ["preview-640.webp", "image/webp", 640],
      ["preview-640.jpg", "image/jpeg", 640],
    ] as const) {
      const image = await app.inject({ method: "GET", url: `/v1/media/documents/${asset.id}/${name}` });
      expect(image.statusCode).toBe(200);
      expect(image.headers["content-type"]).toBe(type);
      expect(image.headers["cache-control"]).toBe("public, max-age=31536000, immutable");
      expect((await sharp(image.rawPayload).metadata()).width).toBe(width);
    }
    expect(
      (await app.inject({ method: "GET", url: `/v1/media/documents/${asset.id}/preview-999.webp` }))
        .statusCode,
    ).toBe(400);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/v1/media/documents/00000000-0000-4000-8000-000000000000/preview-320.webp",
        })
      ).statusCode,
    ).toBe(404);
  });

  it("reads files stored before previews existed, once (D-086)", async () => {
    const asset = (await upload("author", await pdf(1))).json();
    // As if uploaded before D-086: no reading, no preview files read back.
    await ctx.db.sql`update media_assets set renditions = renditions - 'reading' where id = ${asset.id}`;
    const media = createMediaService(ctx.db, storage);
    expect(await media.documentPreview(asset.id)).toBeNull();
    expect(await media.readStoredDocuments(10)).toEqual({ read: 1, previews: 1, missing: [] });
    expect(await media.documentPreview(asset.id)).toEqual({ width: 640, height: 906 });
    expect((await media.documentTexts([asset.id])).get(asset.id)).toBe("Page 1");
    // Already read: nothing to do the second time.
    expect(await media.readStoredDocuments(10)).toEqual({ read: 0, previews: 0, missing: [] });
  });

  it("checks the real file, refuses locked or broken PDFs, and limits who can upload", async () => {
    const png = await sharp({ create: { width: 4, height: 4, channels: 3, background: "#fff" } })
      .png()
      .toBuffer();
    expect((await upload("author", png)).json().code).toBe("unsupported_document");
    expect((await upload("author", Buffer.from("%PDF-1.7\nnot really a pdf"))).json().code).toBe(
      "invalid_document",
    );
    const locked = await upload("author", await lockedPdf());
    expect(locked.statusCode).toBe(400);
    expect(locked.json().code).toBe("encrypted_document");
    expect((await upload("reviewer", await pdf(1))).statusCode).toBe(403);
    expect((await upload(null, await pdf(1))).statusCode).toBe(401);
    // An image sent here is still checked by its bytes, and other body types are refused.
    expect((await upload("author", png, "image/png")).json().code).toBe("unsupported_document");
    expect((await upload("author", Buffer.from("hello"), "application/zip")).statusCode).toBe(415);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/v1/media/documents/00000000-0000-4000-8000-000000000000.pdf",
        })
      ).statusCode,
    ).toBe(404);
    expect(
      (await app.inject({ method: "GET", url: "/v1/media/documents/../../etc/passwd" })).statusCode,
    ).toBe(404);
  });

  it("publishes a document item through review and lists it on its chapter", async () => {
    const asset = (await upload("author", await pdf(2))).json();
    const program = await ok(
      await studio("admin", "POST", "/programs", { code: "see", nameNe: "एसईई", nameEn: "SEE" }),
    );
    const curriculum = await ok(
      await studio("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "2078" }),
    );
    await ok(await studio("admin", "POST", `/curricula/${curriculum.id}/activate`));
    const node = (parentId: string | null, kind: string, code: string) =>
      studio("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
        parentId,
        kind,
        code,
        titleNe: code,
        titleEn: code,
      }).then(ok);
    const maths = await node(null, "subject", "maths");
    const sets = await node(maths.id, "chapter", "sets");

    // Size and pages come from the stored file, whatever the client says.
    const version = await ok(
      await studio("author", "POST", "/items", {
        kind: "document",
        body: {
          en: para("All the formulas of the chapter."),
          document: { assetId: asset.id, type: "formula_sheet", language: "both", pages: 999, bytes: 1 },
        },
        meta: { title: "Sets formula sheet" },
      }),
    );
    expect(version.body.document).toMatchObject({ pages: 2, bytes: asset.bytes, type: "formula_sheet" });

    // A file only belongs to a document, and must exist.
    const bad = await studio("author", "POST", "/items", {
      kind: "note",
      body: {
        en: para("x"),
        document: { assetId: asset.id, type: "notes", language: "en", pages: 1, bytes: 1 },
      },
      meta: {},
    });
    expect(bad.json().code).toBe("document_not_allowed");
    const missing = await studio("author", "POST", "/items", {
      kind: "document",
      body: {
        document: {
          assetId: "00000000-0000-4000-8000-000000000000",
          type: "notes",
          language: "en",
          pages: 1,
          bytes: 1,
        },
      },
      meta: { title: "Ghost" },
    });
    expect(missing.json().code).toBe("invalid_document_file");

    // An empty document cannot be submitted.
    const empty = await ok(
      await studio("author", "POST", "/items", { kind: "document", body: {}, meta: {} }),
    );
    const refused = await studio("author", "POST", `/versions/${empty.id}/submit`);
    expect(refused.statusCode).toBe(400);
    expect(refused.body).toContain("Upload the PDF file");

    // Documents are placed as resources, and only documents are.
    expect(
      (
        await studio("author", "POST", `/items/${version.itemId}/placements`, {
          nodeId: sets.id,
          role: "note",
        })
      ).json().code,
    ).toBe("invalid_role");
    await ok(
      await studio("author", "POST", `/items/${version.itemId}/placements`, {
        nodeId: sets.id,
        role: "resource",
      }),
    );

    // Studio shows where it is placed, whichever curriculum is open in its picker.
    const where = await ok(await studio("author", "GET", `/items/${version.itemId}/placements`));
    expect(where[0]).toMatchObject({ role: "resource", nodeLabel: "SEE (2078) › maths › sets" });
    await ok(await studio("author", "POST", `/versions/${version.id}/submit`));
    // Reviewers can work through documents on their own (they arrive in bulk, D-077).
    const docs = await ok(await studio("reviewer", "GET", "/review-queue?kind=document"));
    expect(docs.map((i: { id: string }) => i.id)).toEqual([version.itemId]);
    expect(await ok(await studio("reviewer", "GET", "/review-queue?kind=question"))).toEqual([]);
    await ok(await studio("reviewer", "POST", `/versions/${version.id}/review`, { decision: "approve" }));
    await ok(await studio("admin", "POST", `/versions/${version.id}/publish`));

    const outline = (
      await app.inject({ method: "GET", url: `/v1/curricula/${curriculum.id}/outline` })
    ).json();
    expect(outline.subjects[0].counts.resources).toBe(1);
    const chapter = (await app.inject({ method: "GET", url: `/v1/chapters/${sets.id}` })).json();
    expect(chapter.files).toHaveLength(1);
    expect(chapter.files[0].item.body.document).toMatchObject({ assetId: asset.id, pages: 2 });
    expect(chapter.files[0].item.meta.title).toBe("Sets formula sheet");

    // Its own page (D-083): the file, its class and place, and the other files beside it.
    const page = await app.inject({ method: "GET", url: `/v1/files/${version.itemId}` });
    expect(page.statusCode).toBe(200);
    expect(page.json()).toMatchObject({
      item: { itemId: version.itemId, meta: { title: "Sets formula sheet" } },
      program: { code: "see" },
      path: [{ code: "maths" }, { code: "sets" }],
      related: [],
      preview: { width: 640, height: 906 },
    });
    expect((await app.inject({ method: "GET", url: `/v1/files/${empty.itemId}` })).statusCode).toBe(404);
    expect((await app.inject({ method: "GET", url: `/v1/files/${sets.id}` })).statusCode).toBe(404);

    // Neponix search finds it by title, by type and place in either language, and by its
    // description; never a draft, and an empty query is refused (D-085).
    const search = async (q: string) => {
      const res = await app.inject({ method: "GET", url: `/v1/search/files?q=${encodeURIComponent(q)}` });
      expect(res.statusCode).toBe(200);
      return res.json().results;
    };
    expect(await search("Sets formula")).toEqual([
      {
        itemId: version.itemId,
        assetId: asset.id,
        title: "Sets formula sheet",
        type: "formula_sheet",
        language: "both",
        pages: 2,
        bytes: asset.bytes,
        program: expect.objectContaining({ code: "see" }),
        path: [expect.objectContaining({ code: "maths" }), expect.objectContaining({ code: "sets" })],
      },
    ]);
    expect(await search("सूत्र maths")).toHaveLength(1);
    expect(await search("formulas of the chapter")).toHaveLength(1);
    expect(await search("model question")).toEqual([]);
    // ...and by what the PDF itself says on its first pages (D-086).
    expect(await search("page 2")).toHaveLength(1);
    expect((await app.inject({ method: "GET", url: "/v1/search/files?q=%20" })).statusCode).toBe(400);

    // The subject's "PDF notes & papers" tab lists it under its chapter, in one request (D-130).
    const subjectFiles = await app.inject({ method: "GET", url: `/v1/nodes/${maths.id}/files` });
    expect(subjectFiles.statusCode).toBe(200);
    expect(subjectFiles.json().groups).toEqual([
      {
        node: expect.objectContaining({ id: sets.id, code: "sets" }),
        items: [expect.objectContaining({ itemId: version.itemId, versionId: version.id, role: "resource" })],
      },
    ]);
    expect(
      (await app.inject({ method: "GET", url: "/v1/nodes/00000000-0000-4000-8000-000000000999/files" }))
        .statusCode,
    ).toBe(404);

    // A formula sheet is not a model paper, so the model papers page leaves it out (D-133).
    const papers = await app.inject({ method: "GET", url: "/v1/model-papers" });
    expect(papers.statusCode).toBe(200);
    expect(papers.json()).toEqual({ programs: [] });

    // Search engines find it: in the sitemap, and as a rendered page with its own title (D-084).
    const index = await app.inject({ method: "GET", url: "/v1/seo/sitemap.xml" });
    expect(index.body).toContain("/sitemap-files.xml</loc>");
    const sitemap = await app.inject({ method: "GET", url: "/v1/seo/sitemap-files.xml" });
    // Readable address, dated by its publication (D-137).
    expect(sitemap.body).toMatch(
      new RegExp(`/files/sets-formula-sheet-${version.itemId}</loc><lastmod>\\d{4}-\\d{2}-\\d{2}</lastmod>`),
    );
    // The old id-only address moves permanently to the readable one, keeping its query.
    const old = await app.inject({ method: "GET", url: `/v1/seo/page?path=/files/${version.itemId}&ref=x` });
    expect(old.statusCode).toBe(301);
    expect(old.headers.location).toBe(`/files/sets-formula-sheet-${version.itemId}?ref=x`);
    const html = await app.inject({
      method: "GET",
      url: `/v1/seo/page?path=/files/sets-formula-sheet-${version.itemId}`,
    });
    expect(html.statusCode).toBe(200);
    expect(html.headers["content-type"]).toContain("text/html");
    expect(html.body).toContain("<title>Sets formula sheet · SEE maths (PDF) · Neponix</title>");
    expect(html.body).toContain(`/files/sets-formula-sheet-${version.itemId}" />`);
    expect(html.body).toContain(
      `<meta name="neponix:rendered" content="/files/sets-formula-sheet-${version.itemId}" />`,
    );
    expect(html.body).toContain('"@type":"LearningResource"');
    expect(html.body).toContain("<h1>Sets formula sheet</h1>");
    // Its first page shows on the page and in Facebook and Viber link previews (D-086).
    expect(html.body).toContain(`<img src="/v1/media/documents/${asset.id}/preview-320.webp"`);
    expect(html.body).toMatch(
      new RegExp(
        `<meta property="og:image" content="https?://[^"]+/v1/media/documents/${asset.id}/preview-640\\.jpg" />`,
      ),
    );
    expect(html.body).toContain('<meta property="og:image:height" content="906" />');
    expect(html.body).toContain("All the formulas of the chapter.");
    expect(html.body).toContain(`<a href="/chapters/sets-${sets.id}">`);
    // The chapter's own page lists the file by its page, not as a bare PDF link.
    const chapterHtml = await app.inject({
      method: "GET",
      url: `/v1/seo/page?path=/chapters/sets-${sets.id}`,
    });
    expect(chapterHtml.body).toContain(
      `<a href="/files/sets-formula-sheet-${version.itemId}">Sets formula sheet (Formula sheet, PDF)</a>`,
    );
    // Unknown and personal pages are never indexed; unknown ones say 404.
    const ghost = await app.inject({
      method: "GET",
      url: "/v1/seo/page?path=/files/00000000-0000-4000-8000-000000000000",
    });
    expect(ghost.statusCode).toBe(404);
    expect(ghost.body).toContain('<meta name="robots" content="noindex, follow" />');
    expect(ghost.body).not.toContain('rel="canonical"');
    const me = await app.inject({ method: "GET", url: "/v1/seo/page?path=/me" });
    expect(me.statusCode).toBe(200);
    expect(me.body).toContain("noindex");
  });
});
