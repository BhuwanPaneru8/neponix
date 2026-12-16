import type { CatalogProgram, Outline, OutlineNode } from "@elearning/contracts";
import { chapterPath, filePath, subjectPath, topicPath } from "@elearning/contracts/paths";

/**
 * Search-engine files for the public website (D-068). Built live from published content, so a
 * newly published lesson appears in the sitemap without any rebuild.
 */
export interface SitemapEntry {
  path: string;
  /** Which sitemap file lists it: one file per kind keeps each small and easy to check (D-137). */
  group: "pages" | "topics" | "files" | "blog";
  /** Day it last changed (YYYY-MM-DD), when known; Google and Bing use it to recrawl. */
  lastmod?: string;
}

/** Pages that are personal or have no lasting content; never in search results (charter Part H). */
export const PRIVATE_PATHS = [
  "/me",
  "/account",
  "/progress",
  "/practice/",
  "/mocks/",
  "/search",
  "/welcome",
  "/tests/create",
];

const hasLearning = (n: OutlineNode) => n.counts.lessons + n.counts.notes + n.counts.examples > 0;
const hasAnything = (n: OutlineNode) => hasLearning(n) || n.counts.resources + n.counts.practice > 0;

/** Chapters (and units) with something on their page: notes and examples, or files (D-075, D-137). */
function chapters(node: OutlineNode): OutlineNode[] {
  const own =
    (node.kind === "chapter" || node.kind === "unit") && (hasLearning(node) || node.counts.resources > 0)
      ? [node]
      : [];
  return [...own, ...node.children.flatMap(chapters)];
}

function topics(node: OutlineNode): OutlineNode[] {
  const own = node.kind === "topic" && hasLearning(node) ? [node] : [];
  return [...own, ...node.children.flatMap(topics)];
}

const day = (d: Date | null | undefined) => (d ? d.toISOString().slice(0, 10) : undefined);

/** Every public page worth indexing: the site's own pages, each class hub, subject, chapter, readable topic and file. */
export function sitemapEntries(
  programs: readonly CatalogProgram[],
  outlines: ReadonlyMap<string, Outline>,
  files: readonly { itemId: string; nodeId: string; title?: string | null; publishedAt?: Date | null }[] = [],
  blog: readonly { slug: string; updatedAt: string }[] = [],
): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    "/",
    "/subjects",
    "/tests",
    "/model-papers",
    "/exams",
    "/paper-generator",
    "/gpa-calculator",
    "/exam-calendar",
    "/about",
    "/privacy",
    "/help",
    "/contact",
  ].map((path) => ({ path, group: "pages" as const }));
  const seen = new Set(entries.map((e) => e.path));
  const add = (entry: SitemapEntry) => {
    if (seen.has(entry.path)) return;
    seen.add(entry.path);
    entries.push(entry);
  };
  const activeNodes = new Set<string>();
  const collect = (n: OutlineNode) => {
    activeNodes.add(n.id);
    n.children.forEach(collect);
  };
  for (const outline of outlines.values()) outline.subjects.forEach(collect);
  // The newest file under each node dates its pages: a new PDF changes the chapter's page too.
  const newest = new Map<string, string>();
  for (const f of files) {
    const d = day(f.publishedAt);
    if (d && (newest.get(f.nodeId) ?? "") < d) newest.set(f.nodeId, d);
  }
  const lastmodOf = (n: OutlineNode): string | undefined => {
    let best = newest.get(n.id);
    for (const c of n.children) {
      const d = lastmodOf(c);
      if (d && (!best || d > best)) best = d;
    }
    return best;
  };
  const dated = (path: string, group: SitemapEntry["group"], n: OutlineNode): SitemapEntry => {
    const lastmod = lastmodOf(n);
    return lastmod ? { path, group, lastmod } : { path, group };
  };
  for (const program of programs) {
    // The class hub gathers everything for one grade (D-072).
    add({ path: `/classes/${encodeURIComponent(program.code)}`, group: "pages" });
    for (const subject of outlines.get(program.curriculumId)?.subjects ?? []) {
      // A subject with nothing in it yet is a thin page: it waits until it has content.
      if (!hasAnything(subject)) continue;
      add(dated(subjectPath(subject), "pages", subject));
      for (const chapter of chapters(subject)) add(dated(chapterPath(chapter), "pages", chapter));
      for (const topic of topics(subject)) add(dated(topicPath(topic), "topics", topic));
    }
  }
  // The blog (D-162): its index, dated by the newest post, and every post by its last update.
  if (blog.length > 0) {
    const newestPost =
      blog
        .map((p) => p.updatedAt)
        .sort()
        .at(-1) ?? "";
    add({ path: "/blog", group: "blog", lastmod: newestPost });
    for (const post of blog) add({ path: `/blog/${post.slug}`, group: "blog", lastmod: post.updatedAt });
  }
  // Each file has its own page (D-083), listed when it sits in a syllabus students can see.
  for (const file of files) {
    if (!activeNodes.has(file.nodeId)) continue;
    const lastmod = day(file.publishedAt);
    const path = filePath({ itemId: file.itemId, title: file.title });
    add(lastmod ? { path, group: "files", lastmod } : { path, group: "files" });
  }
  return entries;
}

/** At most this many addresses per file (the protocol allows 50,000); files beyond get "-2", "-3"… */
export const SITEMAP_LIMIT = 40_000;

/** The sitemap files by name ("sitemap-pages.xml", "sitemap-files-2.xml"), in a stable order. */
export function sitemapFiles(entries: readonly SitemapEntry[]): Map<string, SitemapEntry[]> {
  const out = new Map<string, SitemapEntry[]>();
  for (const group of ["pages", "blog", "topics", "files"] as const) {
    const list = entries.filter((e) => e.group === group);
    for (let i = 0; i < list.length; i += SITEMAP_LIMIT) {
      const part = i / SITEMAP_LIMIT + 1;
      out.set(`sitemap-${group}${part > 1 ? `-${part}` : ""}.xml`, list.slice(i, i + SITEMAP_LIMIT));
    }
  }
  return out;
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function sitemapXml(
  siteUrl: string,
  entries: readonly Pick<SitemapEntry, "path" | "lastmod">[],
): string {
  const base = siteUrl.replace(/\/+$/, "");
  const urls = entries
    .map(
      (e) =>
        `  <url><loc>${escapeXml(base + e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}</url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** `/sitemap.xml`: the list of sitemap files, each dated by its newest page. */
export function sitemapIndexXml(
  siteUrl: string,
  files: ReadonlyMap<string, readonly SitemapEntry[]>,
): string {
  const base = siteUrl.replace(/\/+$/, "");
  const items = [...files].map(([name, list]) => {
    const lastmod = list.reduce<string | undefined>(
      (m, e) => (e.lastmod && (!m || e.lastmod > m) ? e.lastmod : m),
      undefined,
    );
    return `  <sitemap><loc>${escapeXml(`${base}/${name}`)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</sitemap>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`;
}

/**
 * Public API addresses the app reads its content from. Google and Bing run the app's JavaScript and
 * index what it shows, so they must be allowed to fetch these; blocking them made the rendered page
 * an error screen (D-137). The responses carry `X-Robots-Tag: noindex`, so they never appear as
 * results themselves. Everything else under /v1/ (accounts, sync, Studio) stays disallowed.
 */
export const PUBLIC_API_PATHS = [
  "/v1/catalog",
  "/v1/curricula/",
  "/v1/nodes/",
  "/v1/chapters/",
  "/v1/files/",
  "/v1/model-papers",
  "/v1/blog",
  "/v1/mocks",
  "/v1/media/images/",
  "/v1/media/documents/",
  "/v1/seo/og.png",
  "/v1/auth/get-session",
  "/v1/auth-options",
];

export const AI_SEARCH_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
] as const;

export function robotsTxt(siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  const sharedRules = [
    "Allow: /",
    ...PRIVATE_PATHS.map((p) => `Disallow: ${p}`),
    ...PUBLIC_API_PATHS.map((p) => `Allow: ${p}`),
    "Disallow: /v1/",
  ];
  return [
    "User-agent: *",
    ...sharedRules,
    ...AI_SEARCH_AGENTS.flatMap((agent) => [
      "",
      `User-agent: ${agent}`,
      ...sharedRules,
      "Allow: /llms.txt",
      "Allow: /llms-full.txt",
    ]),
    "",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");
}
