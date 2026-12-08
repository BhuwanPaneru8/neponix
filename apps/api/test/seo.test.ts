import type { CatalogProgram, Outline, OutlineNode } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { PRIVATE_PATHS, robotsTxt, sitemapEntries, sitemapXml } from "../src/modules/seo/sitemap.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const node = (id: string, kind: string, counts = zero, children: OutlineNode[] = []): OutlineNode =>
  ({ id, kind, code: id, titleNe: id, titleEn: id, counts, children }) as OutlineNode;

describe("sitemap and robots.txt (D-068)", () => {
  const program = { id: "p", code: "see-grade-10", curriculumId: "c1" } as CatalogProgram;
  const ready = node("t-ready", "topic", { ...zero, lessons: 1 });
  const empty = node("t-empty", "topic");
  const outline = {
    subjects: [
      node("maths", "subject", zero, [
        node("sets", "chapter", { ...zero, lessons: 1 }, [ready, empty]),
        node("empty-chapter", "chapter", zero, [empty]),
      ]),
    ],
  } as Outline;

  it("lists the site pages, each class, each subject, and only chapters and topics with something to read", () => {
    const paths = sitemapEntries([program], new Map([["c1", outline]])).map((e) => e.path);
    expect(paths).toEqual([
      "/",
      "/subjects",
      "/tests",
      "/model-papers",
      "/exams",
      "/about",
      "/privacy",
      "/help",
      "/classes/see-grade-10",
      "/subjects/maths",
      "/chapters/sets",
      "/learn/t-ready",
    ]);
    // Personal pages are never listed.
    expect(paths.some((p) => PRIVATE_PATHS.some((priv) => p.startsWith(priv)))).toBe(false);
  });

  it("writes absolute, escaped URLs and points robots.txt at the sitemap", () => {
    const xml = sitemapXml("https://neponix.example/", [
      { path: "/subjects?class=a&b", priority: 0.8, changefreq: "weekly" },
    ]);
    expect(xml).toContain("<loc>https://neponix.example/subjects?class=a&amp;b</loc>");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    const robots = robotsTxt("https://neponix.example");
    expect(robots).toContain("Sitemap: https://neponix.example/sitemap.xml");
    expect(robots).toContain("Disallow: /me");
    expect(robots).toContain("Disallow: /v1/");
  });
});

describe.skipIf(!testDatabaseUrl)("SEO endpoints", () => {
  const ctx = useTestDatabase();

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
    expect(sitemap.body).toContain("<loc>https://neponix.example/</loc>");
    const robots = await app.inject({ method: "GET", url: "/v1/seo/robots.txt" });
    expect(robots.headers["content-type"]).toContain("text/plain");
    expect(robots.body).toContain("Sitemap: https://neponix.example/sitemap.xml");
  });
});
