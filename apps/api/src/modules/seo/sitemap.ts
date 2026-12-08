import type { CatalogProgram, Outline, OutlineNode } from "@elearning/contracts";

/**
 * Search-engine files for the public website (D-068). Built live from published content, so a
 * newly published lesson appears in the sitemap without any rebuild.
 */
export interface SitemapEntry {
  path: string;
  priority: number;
  changefreq: "daily" | "weekly" | "monthly";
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

/** Chapters (and units) with something to read: each has its own page of notes and examples (D-075). */
function chapters(node: OutlineNode): OutlineNode[] {
  const own = (node.kind === "chapter" || node.kind === "unit") && hasLearning(node) ? [node] : [];
  return [...own, ...node.children.flatMap(chapters)];
}

function topics(node: OutlineNode): OutlineNode[] {
  const own = node.kind === "topic" && hasLearning(node) ? [node] : [];
  return [...own, ...node.children.flatMap(topics)];
}

/** Every public page worth indexing: the site's own pages, each class hub, subject, chapter, readable topic and file. */
export function sitemapEntries(
  programs: readonly CatalogProgram[],
  outlines: ReadonlyMap<string, Outline>,
  files: readonly { itemId: string; nodeId: string }[] = [],
): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { path: "/", priority: 1, changefreq: "weekly" },
    { path: "/subjects", priority: 0.9, changefreq: "weekly" },
    { path: "/tests", priority: 0.8, changefreq: "weekly" },
    { path: "/model-papers", priority: 0.8, changefreq: "weekly" },
    { path: "/exams", priority: 0.7, changefreq: "weekly" },
    { path: "/about", priority: 0.4, changefreq: "monthly" },
    { path: "/privacy", priority: 0.3, changefreq: "monthly" },
    { path: "/help", priority: 0.3, changefreq: "monthly" },
  ];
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
  for (const program of programs) {
    // The class hub gathers everything for one grade (D-072).
    add({ path: `/classes/${encodeURIComponent(program.code)}`, priority: 0.9, changefreq: "weekly" });
    for (const subject of outlines.get(program.curriculumId)?.subjects ?? []) {
      add({ path: `/subjects/${subject.id}`, priority: 0.8, changefreq: "weekly" });
      for (const chapter of chapters(subject)) {
        add({ path: `/chapters/${chapter.id}`, priority: 0.8, changefreq: "weekly" });
      }
      for (const topic of topics(subject)) {
        add({ path: `/learn/${topic.id}`, priority: 0.7, changefreq: "weekly" });
      }
    }
  }
  // Each file has its own page (D-083), listed when it sits in a syllabus students can see.
  for (const file of files) {
    if (activeNodes.has(file.nodeId))
      add({ path: `/files/${file.itemId}`, priority: 0.7, changefreq: "monthly" });
  }
  return entries;
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function sitemapXml(siteUrl: string, entries: readonly SitemapEntry[]): string {
  const base = siteUrl.replace(/\/+$/, "");
  const urls = entries
    .map(
      (e) =>
        `  <url><loc>${escapeXml(base + e.path)}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority.toFixed(1)}</priority></url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  return [
    "User-agent: *",
    "Allow: /",
    ...PRIVATE_PATHS.map((p) => `Disallow: ${p}`),
    "Disallow: /v1/",
    "",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");
}
