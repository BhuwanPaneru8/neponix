import {
  type CatalogProgram,
  type DocumentType,
  documentPreviewJpeg,
  documentPreviewSrc,
  type OutlineNode,
  type PathNode,
  type PublishedItem,
} from "@elearning/contracts";
import { AppError } from "../../lib/errors.js";
import type { LearnService } from "../learn/service.js";
import { clip, escapeHtml, firstText, localizedHtml } from "./html.js";
import { PRIVATE_PATHS } from "./sitemap.js";

/**
 * What a public page says before any JavaScript runs (D-084): its title, description, canonical
 * address, structured data and a readable body. Search engines index it at once, link previews
 * (Facebook, Viber, WhatsApp) show the right title, and a slow phone shows the text while the app
 * loads. The app replaces the body when it starts.
 */
export interface RenderedPage {
  status: 200 | 404;
  /** Without the " · Neponix" suffix; null keeps the site's own title. */
  title: string | null;
  description: string | null;
  /** Canonical path, or null for pages that must not be indexed. */
  path: string | null;
  noindex: boolean;
  jsonLd: Record<string, unknown>[];
  /** HTML for inside the app's root element; empty keeps the plain shell. */
  body: string;
  /** The page's own link-preview image (a path on this site); absent keeps the site's. */
  image?: { path: string; width: number; height: number; alt: string };
}

type Learn = Pick<LearnService, "catalog" | "outline" | "nodePage" | "chapterResources" | "filePage">;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const DOCUMENT_TYPE_LABEL: Record<DocumentType, { en: string; ne: string }> = {
  notes: { en: "Notes", ne: "नोट्स" },
  formula_sheet: { en: "Formula sheet", ne: "सूत्र पाना" },
  model_paper: { en: "Model question paper", ne: "मोडेल प्रश्नपत्र" },
  past_paper: { en: "Past exam paper", ne: "विगतको प्रश्नपत्र" },
  solutions: { en: "Solutions", ne: "समाधान" },
  worksheet: { en: "Worksheet", ne: "अभ्यास पाना" },
  syllabus: { en: "Syllabus", ne: "पाठ्यक्रम" },
  other: { en: "File", ne: "फाइल" },
};

/** "समूह (Sets)": both languages, so searches in either find the page (L-03). */
const both = (n: { titleNe: string; titleEn: string }) =>
  n.titleNe && n.titleEn && n.titleNe !== n.titleEn ? `${n.titleNe} (${n.titleEn})` : n.titleNe || n.titleEn;
const en = (n: { titleNe: string; titleEn: string }) => n.titleEn || n.titleNe;
const programName = (p: CatalogProgram) => p.nameEn || p.nameNe;

const subjectHref = (n: PathNode) => `/subjects/${n.id}`;
const chapterHref = (n: PathNode) => `/chapters/${n.id}`;
const topicHref = (n: PathNode) => `/learn/${n.id}`;
const fileHref = (item: PublishedItem) => `/files/${item.itemId}`;
const classHref = (p: CatalogProgram) => `/classes/${encodeURIComponent(p.code)}`;

const fileTitle = (item: PublishedItem) =>
  item.meta.title?.trim() || DOCUMENT_TYPE_LABEL[item.body.document?.type ?? "other"].en;

interface Crumb {
  name: string;
  href: string;
}

function breadcrumbs(
  crumbs: readonly Crumb[],
  siteUrl: string,
): { html: string; ld: Record<string, unknown> } {
  const all = [{ name: "Neponix", href: "/" }, ...crumbs];
  const html = `<nav aria-label="Breadcrumb"><ol>${all
    .map((c) => `<li><a href="${escapeHtml(c.href)}">${escapeHtml(c.name)}</a></li>`)
    .join("")}</ol></nav>`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${c.href}`,
    })),
  };
  return { html, ld };
}

const linkList = (links: readonly { href: string; text: string }[]) =>
  links.length === 0
    ? ""
    : `<ul>${links.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.text)}</a></li>`).join("")}</ul>`;

const fileLinks = (items: readonly PublishedItem[]) =>
  linkList(
    items.map((i) => ({
      href: fileHref(i),
      text: `${fileTitle(i)} (${DOCUMENT_TYPE_LABEL[i.body.document?.type ?? "other"].en}, PDF)`,
    })),
  );

const section = (heading: string, html: string) =>
  html ? `<section><h2>${escapeHtml(heading)}</h2>${html}</section>` : "";

const article = (crumbs: string, h1: string, sub: string, content: string) =>
  `<div class="ssr">${crumbs}<main><article><h1>${escapeHtml(h1)}</h1>${
    sub ? `<p>${escapeHtml(sub)}</p>` : ""
  }${content}</article></main></div>`;

const NOT_FOUND: RenderedPage = {
  status: 404,
  title: "Page not found",
  description: null,
  path: null,
  noindex: true,
  jsonLd: [],
  body: article("", "Page not found · पृष्ठ भेटिएन", "", '<p><a href="/">Neponix</a></p>'),
};

const plain = (path: string, noindex = false): RenderedPage => ({
  status: 200,
  title: null,
  description: null,
  path: noindex ? null : path,
  noindex,
  jsonLd: [],
  body: "",
});

const isNotFound = (e: unknown) => e instanceof AppError && e.status === 404;

/** Pages the app knows that hold no syllabus content: the plain shell, indexed or not. */
const STATIC_PAGES = new Set(["/exams", "/about", "/privacy", "/help"]);

/** Walks an outline to the program that owns a curriculum. */
async function programOf(learn: Learn, curriculumId: string): Promise<CatalogProgram | undefined> {
  return (await learn.catalog()).programs.find((p) => p.curriculumId === curriculumId);
}

async function classesPage(learn: Learn, path: string): Promise<RenderedPage> {
  const { programs } = await learn.catalog();
  const sections: string[] = [];
  for (const program of programs) {
    const outline = await learn.outline(program.curriculumId);
    sections.push(
      `<section><h2><a href="${classHref(program)}">${escapeHtml(programName(program))}</a></h2>${linkList(
        outline.subjects.map((s) => ({ href: subjectHref(s), text: both(s) })),
      )}</section>`,
    );
  }
  return {
    status: 200,
    title: path === "/subjects" ? "Subjects · विषयहरू" : null,
    description: null,
    path,
    noindex: false,
    jsonLd: [],
    body: article(
      "",
      path === "/subjects" ? "Subjects · विषयहरू" : "Neponix",
      "SEE and Class 11–12 lessons, notes, solved examples, model papers and practice, free. नि:शुल्क।",
      sections.join(""),
    ),
  };
}

async function classPage(learn: Learn, code: string, siteUrl: string): Promise<RenderedPage> {
  const program = (await learn.catalog()).programs.find((p) => p.code === code);
  if (!program) return NOT_FOUND;
  const outline = await learn.outline(program.curriculumId);
  const name = programName(program);
  const crumbs = breadcrumbs([{ name, href: classHref(program) }], siteUrl);
  const chaptersOf = (s: OutlineNode) =>
    linkList(
      s.children
        .filter((c) => c.kind === "chapter" || c.kind === "unit")
        .map((c) => ({ href: chapterHref(c), text: both(c) })),
    );
  const content = outline.subjects
    .map(
      (s) =>
        `<section><h2><a href="${subjectHref(s)}">${escapeHtml(both(s))}</a></h2>${chaptersOf(s)}</section>`,
    )
    .join("");
  const subjects = outline.subjects.map(en).join(", ");
  return {
    status: 200,
    title: `${name}: notes, model papers and practice`,
    description: clip(
      `${name} on Neponix: ${subjects}. Chapter-wise notes, solved examples, model papers and practice, free.`,
    ),
    path: classHref(program),
    noindex: false,
    jsonLd: [crumbs.ld],
    body: article(crumbs.html, name, `${program.nameNe} · ${program.versionLabel}`, content),
  };
}

async function subjectPage(learn: Learn, id: string, siteUrl: string): Promise<RenderedPage> {
  const page = await learn.nodePage(id);
  const program = await programOf(learn, page.node.curriculumId);
  if (!program) return NOT_FOUND;
  const name = programName(program);
  const subject = page.node;
  const crumbs = breadcrumbs(
    [
      { name, href: classHref(program) },
      { name: en(subject), href: subjectHref(subject) },
    ],
    siteUrl,
  );
  const files = page.items.filter((i) => i.kind === "document");
  const chapters = page.children.map((c) => ({ href: chapterHref(c), text: both(c) }));
  return {
    status: 200,
    title: `${both(subject)}: chapters, notes and model papers · ${name}`,
    description: clip(
      `${en(subject)} for ${name}: ${page.children.map(en).join(", ")}. Notes, solved examples, model papers and practice, free on Neponix.`,
    ),
    path: subjectHref(subject),
    noindex: false,
    jsonLd: [crumbs.ld],
    body: article(
      crumbs.html,
      both(subject),
      name,
      section("Chapters · अध्यायहरू", linkList(chapters)) + section("Files · फाइलहरू", fileLinks(files)),
    ),
  };
}

async function chapterPage(learn: Learn, id: string, siteUrl: string): Promise<RenderedPage> {
  const res = await learn.chapterResources(id);
  const program = await programOf(learn, res.chapter.curriculumId);
  if (!program) return NOT_FOUND;
  const name = programName(program);
  const subject = res.path[0];
  const crumbs = breadcrumbs(
    [
      { name, href: classHref(program) },
      ...(subject ? [{ name: en(subject), href: subjectHref(subject) }] : []),
      { name: en(res.chapter), href: chapterHref(res.chapter) },
    ],
    siteUrl,
  );
  const topics = linkList(res.topics.map((t) => ({ href: topicHref(t), text: both(t) })));
  const notes = res.notes.map((n) => localizedHtml(n.item.body)).join("");
  const examples = res.examples.map((e) => localizedHtml(e.item.body)).join("");
  const firstNote = res.notes[0] ? firstText(res.notes[0].item.body) : "";
  const subjectName = subject ? en(subject) : "";
  return {
    status: 200,
    title: `${both(res.chapter)}: notes, solved examples and practice · ${subjectName} ${name}`.trim(),
    description: clip(
      firstNote ||
        `${en(res.chapter)} (${subjectName}, ${name}): key points, solved examples, ${res.practice.total} practice questions and files, free on Neponix.`,
    ),
    path: chapterHref(res.chapter),
    noindex: false,
    jsonLd: [crumbs.ld],
    body: article(
      crumbs.html,
      both(res.chapter),
      [subjectName, name].filter(Boolean).join(" · "),
      section("Topics · पाठहरू", topics) +
        section("Key points · मुख्य कुराहरू", notes) +
        section("Solved examples · हल गरिएका उदाहरण", examples) +
        section("Files · फाइलहरू", fileLinks(res.files.map((f) => f.item))),
    ),
  };
}

async function topicPage(learn: Learn, id: string, siteUrl: string): Promise<RenderedPage> {
  const page = await learn.nodePage(id);
  const program = await programOf(learn, page.node.curriculumId);
  if (!program) return NOT_FOUND;
  const name = programName(program);
  const [subject, ...rest] = page.path;
  const chapter = rest.find((n) => n.kind === "chapter" || n.kind === "unit");
  const crumbs = breadcrumbs(
    [
      { name, href: classHref(program) },
      ...(subject ? [{ name: en(subject), href: subjectHref(subject) }] : []),
      ...(chapter ? [{ name: en(chapter), href: chapterHref(chapter) }] : []),
      { name: en(page.node), href: topicHref(page.node) },
    ],
    siteUrl,
  );
  const reading = page.items.filter((i) => i.kind !== "document");
  const files = page.items.filter((i) => i.kind === "document");
  const lesson = reading.map((i) => localizedHtml(i.body)).join("");
  const firstLesson = reading.map((i) => firstText(i.body)).find(Boolean) ?? "";
  const subjectName = subject ? en(subject) : "";
  const ld: Record<string, unknown>[] = [crumbs.ld];
  if (reading.length > 0) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: both(page.node),
      learningResourceType: "Lesson",
      educationalLevel: name,
      inLanguage: ["ne", "en"],
      isAccessibleForFree: true,
      url: `${siteUrl}${topicHref(page.node)}`,
      ...(subjectName ? { about: subjectName } : {}),
      provider: { "@type": "Organization", name: "Neponix", url: siteUrl },
    });
  }
  return {
    status: 200,
    title: `${both(page.node)} · ${subjectName} ${name}`.trim(),
    description: clip(
      firstLesson ||
        `${en(page.node)}: lesson, key points and practice for ${subjectName}, ${name}. Free on Neponix.`,
    ),
    path: topicHref(page.node),
    noindex: false,
    jsonLd: ld,
    body: article(
      crumbs.html,
      both(page.node),
      [chapter ? en(chapter) : "", subjectName, name].filter(Boolean).join(" · "),
      lesson + section("Files · फाइलहरू", fileLinks(files)),
    ),
  };
}

async function filePage(learn: Learn, id: string, siteUrl: string): Promise<RenderedPage> {
  const page = await learn.filePage(id);
  const file = page.item.body.document;
  if (!file) return NOT_FOUND;
  const name = programName(page.program);
  const [subject] = page.path;
  const place = page.path[page.path.length - 1];
  const type = DOCUMENT_TYPE_LABEL[file.type];
  const title = fileTitle(page.item);
  const hrefOf = (n: PathNode) =>
    n.kind === "subject" ? subjectHref(n) : n.kind === "topic" ? topicHref(n) : chapterHref(n);
  const crumbs = breadcrumbs(
    [
      { name, href: classHref(page.program) },
      ...page.path.map((n) => ({ name: en(n), href: hrefOf(n) })),
      { name: title, href: fileHref(page.item) },
    ],
    siteUrl,
  );
  const placeText = page.path.map(en).join(" › ");
  const language =
    file.language === "both" ? "Nepali and English" : file.language === "ne" ? "Nepali" : "English";
  const facts = `${type.en} (${type.ne}) · ${file.pages} ${file.pages === 1 ? "page" : "pages"} · PDF · ${language}`;
  const description = firstText(page.item.body);
  // The first page (D-086): seen by search engines and in Facebook and Viber link previews.
  const preview = page.preview
    ? {
        width: page.preview.width,
        height: page.preview.height,
        alt: `First page of ${title}`,
      }
    : null;
  const previewHtml = preview
    ? `<figure><img src="${documentPreviewSrc(file.assetId, 320)}" srcset="${documentPreviewSrc(file.assetId, 320)} 320w, ${documentPreviewSrc(file.assetId, 640)} 640w" sizes="320px" width="320" height="${Math.round((320 * preview.height) / preview.width)}" alt="${escapeHtml(preview.alt)}"></figure>`
    : "";
  return {
    status: 200,
    ...(preview
      ? {
          image: {
            path: documentPreviewJpeg(file.assetId),
            width: preview.width,
            height: preview.height,
            alt: preview.alt,
          },
        }
      : {}),
    title: `${title} · ${type.en} PDF · ${subject ? en(subject) : ""} ${name}`.replace(/\s+/g, " ").trim(),
    description: clip(
      description
        ? `${description} ${facts}.`
        : `${type.en} for ${placeText}, ${name}: ${file.pages} ${file.pages === 1 ? "page" : "pages"}, PDF in ${language}. Free to read or download on Neponix.`,
    ),
    path: fileHref(page.item),
    noindex: false,
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: title,
        learningResourceType: type.en,
        educationalLevel: name,
        inLanguage: file.language === "both" ? ["ne", "en"] : file.language,
        isAccessibleForFree: true,
        url: `${siteUrl}${fileHref(page.item)}`,
        ...(preview ? { thumbnailUrl: `${siteUrl}${documentPreviewJpeg(file.assetId)}` } : {}),
        ...(subject ? { about: en(subject) } : {}),
        datePublished: page.item.publishedAt,
        encoding: {
          "@type": "MediaObject",
          encodingFormat: "application/pdf",
          contentSize: `${file.bytes} bytes`,
        },
        provider: { "@type": "Organization", name: "Neponix", url: siteUrl },
      },
    ],
    body: article(
      crumbs.html,
      title,
      `${facts} · ${placeText}`,
      previewHtml +
        localizedHtml(page.item.body) +
        (place ? `<p><a href="${escapeHtml(hrefOf(place))}">${escapeHtml(both(place))}</a></p>` : "") +
        section("More files · थप फाइलहरू", fileLinks(page.related)),
    ),
  };
}

/** The page for one address. Unknown addresses and missing content are 404s, never empty 200s. */
export async function renderPage(learn: Learn, rawPath: string, siteUrl: string): Promise<RenderedPage> {
  const base = siteUrl.replace(/\/+$/, "");
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  if (PRIVATE_PATHS.some((p) => path === p.replace(/\/$/, "") || path.startsWith(p)))
    return plain(path, true);
  if (STATIC_PAGES.has(path)) return plain(path);
  try {
    if (path === "/" || path === "/subjects") return await classesPage(learn, path);
    const [, section, rawId, extra] = path.split("/");
    if (extra !== undefined || !rawId) return NOT_FOUND;
    let id: string;
    try {
      id = decodeURIComponent(rawId);
    } catch {
      return NOT_FOUND;
    }
    if (section === "classes") return await classPage(learn, id, base);
    if (!UUID.test(id)) return NOT_FOUND;
    if (section === "subjects") return await subjectPage(learn, id, base);
    if (section === "chapters") return await chapterPage(learn, id, base);
    if (section === "learn") return await topicPage(learn, id, base);
    if (section === "files") return await filePage(learn, id, base);
    return NOT_FOUND;
  } catch (e) {
    if (isNotFound(e)) return NOT_FOUND;
    throw e;
  }
}

/** Puts a rendered page into the built app's `index.html`. */
export function injectPage(template: string, page: RenderedPage, siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  let html = template;
  const replaceMeta = (attr: "name" | "property", key: string, value: string) => {
    const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
    const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
    html = re.test(html)
      ? html.replace(re, () => tag)
      : html.replace("</head>", () => `    ${tag}\n  </head>`);
  };
  if (page.title) {
    const full = `${page.title} · Neponix`;
    html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(full)}</title>`);
    replaceMeta("property", "og:title", full);
  }
  if (page.description) {
    replaceMeta("name", "description", page.description);
    replaceMeta("property", "og:description", page.description);
  }
  if (page.path) {
    const url = `${base}${page.path}`;
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      () => `<link rel="canonical" href="${escapeHtml(url)}" />`,
    );
    replaceMeta("property", "og:url", url);
  } else {
    // A page with no canonical address must not claim the home page's.
    html = html.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "");
  }
  if (page.image) {
    replaceMeta("property", "og:image", `${base}${page.image.path}`);
    replaceMeta("property", "og:image:width", String(page.image.width));
    replaceMeta("property", "og:image:height", String(page.image.height));
    replaceMeta("property", "og:image:alt", page.image.alt);
  }
  if (page.noindex) replaceMeta("name", "robots", "noindex, follow");
  if (page.jsonLd.length > 0) {
    const blocks = page.jsonLd
      .map(
        (d) =>
          `    <script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`,
      )
      .join("\n");
    html = html.replace("</head>", () => `${blocks}\n  </head>`);
  }
  if (page.body) html = html.replace('<div id="root"></div>', () => `<div id="root">${page.body}</div>`);
  return html;
}
