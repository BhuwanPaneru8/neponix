import type { CatalogProgram, Outline } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { markdownBlocks, wordCount } from "../src/modules/blog/authoring.js";
import { POSTS } from "../src/modules/blog/posts/index.js";
import { createBlogService } from "../src/modules/blog/service.js";
import { injectPage, renderPage } from "../src/modules/seo/pages.js";
import { blogOgCard } from "../src/modules/seo/routes.js";
import { sitemapEntries } from "../src/modules/seo/sitemap.js";

const program: CatalogProgram = {
  id: "00000000-0000-4000-8000-000000000001",
  code: "see-grade-10",
  nameNe: "एसईई",
  nameEn: "SEE Grade 10",
  curriculumId: "00000000-0000-4000-8000-000000000002",
  versionLabel: "CDC-2078",
};
const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const subject = (code: string, titleEn: string, id: string) => ({
  id,
  kind: "subject" as const,
  code,
  titleNe: titleEn,
  titleEn,
  counts: zero,
  children: [],
});
const outline: Outline = {
  program,
  subjects: [
    subject("compulsory-mathematics", "Compulsory Mathematics", "00000000-0000-4000-8000-0000000000a1"),
    subject("science-technology", "Science and Technology", "00000000-0000-4000-8000-0000000000a2"),
  ],
};
const learn = {
  catalog: async () => ({ programs: [program] }),
  outline: async () => outline,
};

describe("blog posts (D-162)", () => {
  it("are valid, original-length articles with search-sized titles and descriptions", () => {
    const blog = createBlogService(learn);
    const { posts } = blog.list();
    expect(posts.length).toBeGreaterThanOrEqual(6);
    for (const source of POSTS) {
      const words = wordCount(source.body);
      expect(words, source.slug).toBeGreaterThanOrEqual(900);
      expect(words, source.slug).toBeLessThanOrEqual(1600);
      expect(source.title.length, source.slug).toBeLessThanOrEqual(70);
      expect(source.description.length, source.slug).toBeGreaterThanOrEqual(110);
      expect(source.description.length, source.slug).toBeLessThanOrEqual(160);
      // Only the markup the converter understands: no Markdown links, no single-star italics.
      expect(source.body, source.slug).not.toMatch(/\]\(|(^|[^*])\*[^*\s][^*]*\*(?!\*)/m);
      expect(source.body, source.slug).not.toContain("${");
      expect(source.links.length, source.slug).toBeGreaterThanOrEqual(3);
    }
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
    expect(new Set(posts.map((p) => p.title)).size).toBe(posts.length);
  });

  it("turns the authoring text into headings, lists, tables and callouts", () => {
    const blocks = markdownBlocks(
      "## Title\n\nA **bold** line\nwith $x$.\n\n- one\n- two\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n> tip: Do it.",
    );
    expect(blocks.map((b) => b.type)).toEqual(["heading", "paragraph", "list", "table", "callout"]);
    expect(blocks[1]).toMatchObject({
      inlines: [
        { v: "A " },
        { v: "bold", marks: ["bold"] },
        { v: " line with " },
        { t: "math", v: "x" },
        { v: "." },
      ],
    });
    expect(() => markdownBlocks("> oops: no kind")).toThrow();
  });

  it("resolves quicklinks to live addresses and drops ones that no longer exist", async () => {
    const blog = createBlogService(learn);
    const post = await blog.post("see-compulsory-maths-revision-guide");
    const hrefs = post.links.map((l) => l.href);
    expect(hrefs).toContain(
      "/subjects/compulsory-mathematics-00000000-0000-4000-8000-0000000000a1?view=digital",
    );
    // Optional Mathematics is not in this syllabus, so its card is left out rather than broken.
    expect(post.links.some((l) => l.title === "Optional Mathematics")).toBe(false);
    await expect(blog.post("no-such-post")).rejects.toMatchObject({ status: 404 });
  });

  it("renders each post for search engines: title, canonical, article tags, BlogPosting and breadcrumbs", async () => {
    const blog = createBlogService(learn);
    const page = await renderPage(
      learn as never,
      "/blog/how-to-get-a-plus-in-see",
      "https://neponix.example",
      undefined,
      blog,
    );
    expect(page.status).toBe(200);
    expect(page.path).toBe("/blog/how-to-get-a-plus-in-see");
    expect(page.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "BlogPosting"]);
    expect(page.jsonLd[1]).toMatchObject({
      headline: "How to Get A+ in SEE: Grading Rules and a Plan for 90%",
      datePublished: "2026-12-14",
      author: { "@type": "Organization", name: "Neponix" },
      editor: { "@type": "Person", name: "Bhuwan Paneru" },
    });
    expect(page.body).toContain("<table>");
    expect(page.body).toContain('href="/gpa-calculator"');
    expect(page.body).not.toMatch(/\*\*|\{\{/);
    const html = injectPage(
      '<html><head><title>x</title><meta property="og:type" content="website" /><link rel="canonical" href="https://neponix.example/" /></head><body><div id="root"></div></body></html>',
      page,
      "https://neponix.example",
    );
    expect(html).toContain('<meta property="og:type" content="article" />');
    expect(html).toContain('<meta property="article:published_time" content="2026-12-14" />');
    expect(html).toContain(
      '<link rel="canonical" href="https://neponix.example/blog/how-to-get-a-plus-in-see" />',
    );

    const index = await renderPage(learn as never, "/blog", "https://neponix.example", undefined, blog);
    expect(index.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "Blog"]);
    expect(index.body).toContain('href="/blog/how-to-get-a-plus-in-see"');
    const missing = await renderPage(
      learn as never,
      "/blog/nope",
      "https://neponix.example",
      undefined,
      blog,
    );
    expect(missing.status).toBe(404);
  });

  it("lists the blog in its own sitemap file with dates, and gives every post a share card", async () => {
    const blog = createBlogService(learn);
    const entries = sitemapEntries([], new Map(), [], blog.entries());
    expect(entries.filter((e) => e.group === "blog").map((e) => e.path)).toContain(
      "/blog/see-preparation-study-plan",
    );
    expect(entries.find((e) => e.path === "/blog")?.lastmod).toBe(POSTS[0]?.publishedAt);
    const card = await blogOgCard(blog, "/blog/class-11-science-vs-management");
    expect(card?.title).toBe("Class 11 Science or Management? How to Choose After SEE");
    expect(await blogOgCard(blog, "/blog/nope")).toBeNull();
  });
});
