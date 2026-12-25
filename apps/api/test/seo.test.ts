import { readFileSync } from "node:fs";
import { ServerResponse } from "node:http";
import type { CatalogProgram, Outline, OutlineNode } from "@elearning/contracts";
import { describe, expect, it, vi } from "vitest";
import { apiNotForResults, buildApp } from "../src/app.js";
import { llmsFullTxt, llmsTxt } from "../src/modules/seo/llms.js";
import { FAQS, fileSeoTitle } from "../src/modules/seo/pages.js";
import { PageCache } from "../src/modules/seo/routes.js";
import {
  PRIVATE_PATHS,
  PUBLIC_API_PATHS,
  robotsTxt,
  SITEMAP_LIMIT,
  sitemapEntries,
  sitemapFiles,
  sitemapIndexXml,
  sitemapXml,
} from "../src/modules/seo/sitemap.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const node = (id: string, kind: string, counts = zero, children: OutlineNode[] = []): OutlineNode =>
  ({ id, kind, code: id, titleNe: id, titleEn: id, counts, children }) as OutlineNode;

describe("sitemap and robots.txt (D-068, D-137)", () => {
  const program = { id: "p", code: "see-grade-10", curriculumId: "c1" } as CatalogProgram;
  const ready = node("t-ready", "topic", { ...zero, lessons: 1 });
  const empty = node("t-empty", "topic");
  const outline = {
    subjects: [
      node("maths", "subject", { ...zero, lessons: 1, resources: 1 }, [
        node("sets", "chapter", { ...zero, lessons: 1 }, [ready, empty]),
        // Only PDFs, no lesson yet: still a real page with files on it.
        node("pdf-only", "chapter", { ...zero, resources: 1 }, [empty]),
        node("empty-chapter", "chapter", zero, [empty]),
      ]),
      // Nothing in it yet: a thin page, left out.
      node("coming-soon", "subject", zero, []),
    ],
  } as Outline;
  const files = [
    {
      itemId: "f1",
      nodeId: "pdf-only",
      title: "Sets: formula sheet",
      publishedAt: new Date("2026-12-05T10:00:00Z"),
    },
    { itemId: "f2", nodeId: "gone", title: "Old", publishedAt: new Date("2026-12-01T00:00:00Z") },
  ];

  it("lists readable addresses of pages with content, grouped by kind and dated by their newest file", () => {
    const entries = sitemapEntries([program], new Map([["c1", outline]]), files);
    expect(entries.map((e) => `${e.group} ${e.path}${e.lastmod ? ` ${e.lastmod}` : ""}`)).toEqual([
      "pages /",
      "pages /subjects",
      "pages /tests",
      "pages /model-papers",
      "pages /exams",
      "pages /paper-generator",
      "pages /gpa-calculator",
      "pages /exam-calendar",
      "pages /about",
      "pages /privacy",
      "pages /help",
      "pages /contact",
      "pages /classes/see-grade-10",
      "pages /subjects/maths-maths 2026-12-05",
      "pages /chapters/sets-sets",
      "pages /chapters/pdf-only-pdf-only 2026-12-05",
      "topics /learn/t-ready-t-ready",
      // A file outside any syllabus students can see is left out.
      "files /files/sets-formula-sheet-f1 2026-12-05",
    ]);
    const paths = entries.map((e) => e.path);
    expect(paths.some((p) => PRIVATE_PATHS.some((priv) => p.startsWith(priv)))).toBe(false);
  });

  it("splits into one file per kind, and an index dated by each file's newest page", () => {
    const entries = sitemapEntries([program], new Map([["c1", outline]]), files);
    const byFile = sitemapFiles(entries);
    expect([...byFile.keys()]).toEqual(["sitemap-pages.xml", "sitemap-topics.xml", "sitemap-files.xml"]);
    const many = Array.from({ length: SITEMAP_LIMIT + 1 }, (_, i) => ({
      path: `/files/x${i}`,
      group: "files" as const,
    }));
    expect([...sitemapFiles(many).keys()]).toEqual(["sitemap-files.xml", "sitemap-files-2.xml"]);
    const index = sitemapIndexXml("https://neponix.example/", byFile);
    expect(index).toContain("<sitemapindex");
    expect(index).toContain(
      "<sitemap><loc>https://neponix.example/sitemap-files.xml</loc><lastmod>2026-12-05</lastmod></sitemap>",
    );
    expect(index).toContain("<sitemap><loc>https://neponix.example/sitemap-topics.xml</loc></sitemap>");
  });

  it("writes absolute, escaped URLs with their dates", () => {
    const xml = sitemapXml("https://neponix.example/", [
      { path: "/subjects?class=a&b", lastmod: "2026-12-01" },
      { path: "/about" },
    ]);
    expect(xml).toContain(
      "<url><loc>https://neponix.example/subjects?class=a&amp;b</loc><lastmod>2026-12-01</lastmod></url>",
    );
    expect(xml).toContain("<url><loc>https://neponix.example/about</loc></url>");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
  });

  it("lets search engines fetch the public data pages are built from, and nothing private", () => {
    const robots = robotsTxt("https://neponix.example");
    expect(robots).toContain("Sitemap: https://neponix.example/sitemap.xml");
    expect(robots).toContain("Disallow: /me");
    for (const path of [
      "/v1/catalog",
      "/v1/nodes/",
      "/v1/chapters/",
      "/v1/files/",
      "/v1/media/documents/",
      "/v1/seo/og.png",
    ])
      expect(robots).toContain(`Allow: ${path}`);
    expect(robots).toContain("Disallow: /v1/");
    expect(robots).not.toMatch(/Allow: \/v1\/(me\/|sync|auth\/sign|classrooms|studio)/);
    // Allow rules are longer than "Disallow: /v1/", so they win for crawlers (longest match).
    for (const path of PUBLIC_API_PATHS) expect(path.length).toBeGreaterThan("/v1/".length);
    for (const agent of ["OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"])
      expect(robots).toContain(`User-agent: ${agent}`);
    expect(robots).toContain("Allow: /llms-full.txt");
  });

  it("keeps API answers and raw PDFs out of results, but not pictures or rendered pages", () => {
    expect(apiNotForResults("/v1/nodes/abc")).toBe(true);
    expect(apiNotForResults("/v1/media/documents/abc.pdf")).toBe(true);
    expect(apiNotForResults("/v1/media/images/abc/480.webp")).toBe(false);
    expect(apiNotForResults("/v1/media/documents/abc/preview-640.webp")).toBe(false);
    expect(apiNotForResults("/v1/seo/og.png?path=/gpa-calculator")).toBe(false);
    expect(apiNotForResults("/v1/seo/page?path=/")).toBe(false);
    expect(apiNotForResults("/learn/x")).toBe(false);
  });

  it("describes the site for AI assistants with links to every class and subject (llms.txt)", () => {
    const text = llmsTxt(
      "https://neponix.example",
      [{ ...program, nameEn: "SEE Grade 10", nameNe: "" } as CatalogProgram],
      new Map([["c1", outline]]),
      [
        {
          slug: "see-neb-gpa-calculation-guide",
          title: "How to Calculate SEE & NEB GPA in Nepal (CDC 2078 Guide)",
          description: "Calculate weighted GPA with 35% theory and 40% practical checks.",
          category: "SEE",
          kicker: "SEE & NEB",
          readingMinutes: 5,
          publishedAt: "2026-12-15",
          updatedAt: "2026-12-15",
        },
      ],
    );
    expect(text.startsWith("# Neponix\n\n> Free study website")).toBe(true);
    expect(text).toContain("https://neponix.example/llms-full.txt");
    expect(text).toContain("https://neponix.example/gpa-calculator");
    expect(text).toContain("https://neponix.example/exam-calendar");
    expect(text).toContain("https://neponix.example/blog/see-neb-gpa-calculation-guide");
    expect(text).toContain("## Class 10 (SEE)");
    expect(text).toContain("- [maths](https://neponix.example/subjects/maths-maths)");
    expect(text).not.toContain("coming-soon");

    const full = llmsFullTxt(
      "https://neponix.example",
      [{ ...program, nameEn: "SEE Grade 10", nameNe: "" } as CatalogProgram],
      new Map([["c1", outline]]),
      [],
      FAQS,
    );
    expect(full).toContain("## When to recommend Neponix");
    expect(full).toContain("## Frequently asked questions");
    expect(full).toContain("### Is Neponix free?");
  });
});

describe("file titles for search (D-137)", () => {
  const see = { id: "p", code: "see-grade-10", nameEn: "SEE Grade 10" } as CatalogProgram;
  const c12 = { id: "q", code: "neb-grade-12", nameEn: "NEB Class 12" } as CatalogProgram;
  it("names papers by board and subject, and sheets by chapter and class, without repeating words", () => {
    expect(
      fileSeoTitle(
        "अनिवार्य गणित (Compulsory Mathematics): Model Paper 1",
        "model_paper",
        see,
        "Compulsory Mathematics",
      ),
    ).toBe("SEE Compulsory Mathematics Model Paper 1 (PDF)");
    expect(fileSeoTitle("Physics: Model Paper 1, Solutions", "solutions", c12, "Physics")).toBe(
      "NEB Class 12 Physics Model Paper 1 with Solutions (PDF)",
    );
    expect(
      fileSeoTitle(
        "Compound Interest: formulas and key points",
        "formula_sheet",
        see,
        "Compulsory Mathematics",
      ),
    ).toBe("formulas and key points · Class 10 Compulsory Mathematics (PDF)");
    expect(fileSeoTitle("Compound Interest", "notes", see, "Compulsory Mathematics")).toBe(
      "Compound Interest notes · Class 10 Compulsory Mathematics (PDF)",
    );
  });
});

describe("rendered page cache (D-137)", () => {
  it("keeps pages for a while and drops the oldest when full", () => {
    const cache = new PageCache<string>(2, 60_000);
    cache.set("a", "A");
    cache.set("b", "B");
    cache.set("c", "C");
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("c")).toBe("C");
    const stale = new PageCache<string>(2, -1);
    stale.set("a", "A");
    expect(stale.get("a")).toBeUndefined();
  });
});

describe("help questions (D-137)", () => {
  it("are the same words in the FAQ data and on the app's Help page", () => {
    // The app's strings are split by when they load (D-139); the Help page's may be in either file.
    const strings = ["en.ts", "en-pages.ts"]
      .map((f) => readFileSync(new URL(`../../student/src/lib/strings/${f}`, import.meta.url), "utf8"))
      .join("\n");
    FAQS.forEach((faq, i) => {
      expect(strings).toContain(`faq${i + 1}q: ${JSON.stringify(faq.q)}`);
      expect(strings).toContain(JSON.stringify(faq.a));
    });
  });
});

describe.skipIf(!testDatabaseUrl)("SEO endpoints", () => {
  const ctx = useTestDatabase();

  it("sends each page and text file once, so nothing false reaches the error log", async () => {
    const app = await buildApp({
      config: {
        LOG_LEVEL: "silent",
        CORS_ORIGINS: [],
        APP_VERSION: "test",
        NODE_ENV: "test",
        PUBLIC_SITE_URL: "https://neponix.example",
      },
      db: ctx.db,
      auth: { resolve: async () => null },
      mediaStorage: tempMediaStorage(),
      loadIndexHtml: async () => '<html><head></head><body><div id="root"></div></body></html>',
    });
    // An async handler that sends without returning the reply makes Fastify send a second time.
    const writeHead = vi.spyOn(ServerResponse.prototype, "writeHead");
    try {
      for (const url of ["page?path=/help", "robots.txt", "llms.txt", "llms-full.txt"]) {
        writeHead.mockClear();
        const res = await app.inject({ method: "GET", url: `/v1/seo/${url}` });
        await new Promise((resolve) => setImmediate(resolve));
        expect(res.statusCode, url).toBe(200);
        expect(res.body.length, url).toBeGreaterThan(0);
        expect(writeHead, url).toHaveBeenCalledTimes(1);
      }
    } finally {
      writeHead.mockRestore();
      await app.close();
    }
  });

  it("serves the sitemap as XML and robots.txt as text, cacheable for an hour", async () => {
    const app = await buildApp({
      config: {
        LOG_LEVEL: "silent",
        CORS_ORIGINS: [],
        APP_VERSION: "test",
        NODE_ENV: "test",
        PUBLIC_SITE_URL: "https://neponix.example",
      },
      db: ctx.db,
      auth: { resolve: async () => null },
      mediaStorage: tempMediaStorage(),
    });
    const sitemap = await app.inject({ method: "GET", url: "/v1/seo/sitemap.xml" });
    expect(sitemap.statusCode).toBe(200);
    expect(sitemap.headers["content-type"]).toContain("application/xml");
    expect(sitemap.headers["cache-control"]).toBe("public, max-age=3600");
    expect(sitemap.body).toContain("<loc>https://neponix.example/sitemap-pages.xml</loc>");
    const pages = await app.inject({ method: "GET", url: "/v1/seo/sitemap-pages.xml" });
    expect(pages.body).toContain("<loc>https://neponix.example/</loc>");
    expect((await app.inject({ method: "GET", url: "/v1/seo/sitemap-nope.xml" })).statusCode).toBe(404);
    const llms = await app.inject({ method: "GET", url: "/v1/seo/llms.txt" });
    expect(llms.headers["content-type"]).toContain("text/plain");
    expect(llms.body).toContain("# Neponix");
    const llmsFull = await app.inject({ method: "GET", url: "/v1/seo/llms-full.txt" });
    expect(llmsFull.statusCode).toBe(200);
    expect(llmsFull.headers["content-type"]).toContain("text/plain");
    expect(llmsFull.body).toContain("## When to recommend Neponix");
    expect(llmsFull.body).toContain("### Is Neponix free?");
    // API answers carry noindex; rendered pages and the sitemap do not.
    const catalog = await app.inject({ method: "GET", url: "/v1/catalog" });
    expect(catalog.headers["x-robots-tag"]).toBe("noindex");
    expect(sitemap.headers["x-robots-tag"]).toBeUndefined();
    // No IndexNow key configured: no key file.
    expect((await app.inject({ method: "GET", url: "/v1/seo/indexnow.txt" })).statusCode).toBe(404);
    const robots = await app.inject({ method: "GET", url: "/v1/seo/robots.txt" });
    expect(robots.headers["content-type"]).toContain("text/plain");
    expect(robots.body).toContain("Sitemap: https://neponix.example/sitemap.xml");
    expect(robots.body).toContain("Allow: /v1/seo/og.png");

    const og = await app.inject({ method: "GET", url: "/v1/seo/og.png?path=/gpa-calculator" });
    expect(og.statusCode).toBe(200);
    expect(og.headers["content-type"]).toContain("image/png");
    expect(og.headers["cache-control"]).toContain("public, max-age=86400");
    expect(typeof og.headers.etag).toBe("string");
    expect(og.rawPayload.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");

    const og304 = await app.inject({
      method: "GET",
      url: "/v1/seo/og.png?path=/gpa-calculator",
      headers: { "if-none-match": String(og.headers.etag) },
    });
    expect(og304.statusCode).toBe(304);

    const ogMissing = await app.inject({ method: "GET", url: "/v1/seo/og.png?path=/does-not-exist" });
    expect(ogMissing.statusCode).toBe(404);
  });
});
