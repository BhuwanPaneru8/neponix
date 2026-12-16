import {
  type CatalogProgram,
  type DocumentType,
  documentPreviewJpeg,
  documentPreviewSrc,
  type OutlineNode,
  type PathNode,
  type PublishedItem,
} from "@elearning/contracts";
import {
  blogPath,
  chapterPath,
  filePath,
  idFromSegment,
  subjectPath,
  topicPath,
} from "@elearning/contracts/paths";
import { programInfo, programLabel, shortName, syllabusLabel } from "@elearning/contracts/programs";
import { CONTACT_EMAIL } from "@elearning/contracts/site";
import { AppError } from "../../lib/errors.js";
import type { BlogService } from "../blog/service.js";
import type { LearnService } from "../learn/service.js";
import { blocksHtml, clip, escapeHtml, firstText, localizedHtml } from "./html.js";
import { OG_HEIGHT, OG_WIDTH, ogImagePath, resolvePracticeChallenge } from "./og-image.js";
import { PRIVATE_PATHS } from "./sitemap.js";

/**
 * What a public page says before any JavaScript runs (D-084): its title, description, canonical
 * address, structured data and a readable body. Search engines index it at once, link previews
 * (Facebook, Viber, WhatsApp) show the right title, and a slow phone shows the text while the app
 * loads. The app replaces the body when it starts.
 */
export interface RenderedPage {
  /** 301 when the address is an older or shorter form of the page's readable one (D-137). */
  status: 200 | 301 | 404;
  /** For 301: the page's canonical path. */
  redirect?: string;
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
  /** Link-preview URL override for shareable pages marked noindex (where canonical is omitted). */
  ogUrl?: string;
  /** A blog post (D-162): shared as an article, with its publish and update days. */
  article?: { publishedAt: string; updatedAt: string; section: string };
}

type Learn = Pick<
  LearnService,
  "catalog" | "outline" | "nodePage" | "chapterResources" | "filePage" | "modelPapers"
>;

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
const programName = (p: CatalogProgram) => programLabel(p);
/** "Class 12" for titles: short, the way students search. */
const className = (p: CatalogProgram) => programInfo(p).name;

// Readable addresses, the same ones the app links to (D-137).
const subjectHref = (n: PathNode) => subjectPath(n);
const chapterHref = (n: PathNode) => chapterPath(n);
const topicHref = (n: PathNode) => topicPath(n);
const fileHref = (item: PublishedItem) => filePath({ itemId: item.itemId, title: item.meta.title });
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

/**
 * The site's main menu, the same on every rendered page (D-130), so search engines see one clear
 * structure: the class pages, practice and mock tests. Google builds sitelinks from links like these.
 */
const SITE_NAV = `<header><nav aria-label="Main menu"><a href="/">Neponix</a> <a href="/classes/see-grade-10">Class 10 (SEE)</a> <a href="/classes/neb-grade-11">Class 11 (NEB)</a> <a href="/classes/neb-grade-12">Class 12 (NEB)</a> <a href="/model-papers">Model papers</a> <a href="/tests">Tests</a> <a href="/exams">Mock tests</a> <a href="/subjects">All classes</a></nav></header>`;

const article = (crumbs: string, h1: string, sub: string, content: string) =>
  `<div class="ssr">${SITE_NAV}${crumbs}<main><article><h1>${escapeHtml(h1)}</h1>${
    sub ? `<p>${escapeHtml(sub)}</p>` : ""
  }${content}</article></main></div>`;

const NOT_FOUND: RenderedPage = {
  status: 404,
  title: "Page not found",
  description: null,
  path: null,
  noindex: true,
  jsonLd: [],
  body: article("", "Page not found", "", '<p><a href="/">Neponix</a></p>'),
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

const ogImage = (
  path: string,
  alt: string,
  extra?: { beat?: string; nodes?: string },
): NonNullable<RenderedPage["image"]> => ({
  path: ogImagePath(path, extra),
  width: OG_WIDTH,
  height: OG_HEIGHT,
  alt,
});

const isNotFound = (e: unknown) => e instanceof AppError && e.status === 404;

/**
 * The Help page's questions (D-137). The same words as the app's Help page (`faq1q`…`faq6a` in the
 * student strings), because structured data must describe what the page really shows.
 */
export const FAQS: readonly { q: string; a: string }[] = [
  {
    q: "Is Neponix free?",
    a: "Yes. Notes, model papers with solutions, practice questions and mock tests are free, with no ads, and they will stay free.",
  },
  {
    q: "Which classes does Neponix cover?",
    a: "Class 10 (SEE), and Class 11 and Class 12 (NEB) for Science and Management, chapter by chapter. There are also foundation lessons for Class 6 to 9, first lessons for Class 1 to 5, practice for Loksewa and entrance exams, and English and coding skills.",
  },
  {
    q: "Do I need an account?",
    a: "No. Reading notes, opening PDFs and practising never need an account. A free account keeps your progress, saved topics and test history on every phone and computer.",
  },
  {
    q: "Who makes the notes?",
    a: "Neponix writes its own notes, model papers and solutions for the CDC syllabus and the board's exam pattern. Every one is checked before it is published.",
  },
  {
    q: "What if I find a mistake?",
    a: "Tap “Report a mistake” under the lesson, question or file. Our teachers check every report and fix mistakes quickly.",
  },
  {
    q: "Does it work on slow internet or without internet?",
    a: "Yes. Pages and PDFs are small so they open quickly on any phone. Pages you have opened are kept on your phone, and you can save whole chapters to read without internet.",
  },
];

const ORGANIZATION = (siteUrl: string) => ({
  "@type": "EducationalOrganization",
  "@id": `${siteUrl}/#organization`,
  name: "Neponix",
  alternateName: "Neponix Nepal",
  slogan: "Learn better. Achieve more. Free notes, model papers and practice for Nepal.",
  url: siteUrl,
  logo: `${siteUrl}/icons/icon-512.png`,
  email: CONTACT_EMAIL,
  knowsAbout: [
    "SEE Class 10 Nepal",
    "NEB Class 11 and Class 12",
    "Curriculum Development Centre (CDC) Nepal Syllabus",
    "Letter Grading Directive 2078 GPA Calculation",
    "SEE Model Question Papers with Solutions",
    "NEB Class 12 Model Papers and Notes",
    "IOE, CEE, CMAT and Loksewa Entrance Preparation",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Free Study Resources for Nepal",
    itemListElement: [
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NPR",
        itemOffered: { "@type": "Course", name: "SEE Class 10 Notes, Model Papers & Practice" },
      },
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NPR",
        itemOffered: { "@type": "Course", name: "NEB Class 11 & 12 Science and Management Notes" },
      },
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NPR",
        itemOffered: { "@type": "WebApplication", name: "SEE & NEB GPA Calculator & Exam Calendar" },
      },
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: CONTACT_EMAIL,
    areaServed: "NP",
    availableLanguage: ["en", "ne"],
  },
});

function aboutPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "About", href: "/about" }], siteUrl);
  const title = "About Neponix";
  const description = clip(
    "Neponix is a free study website for students in Nepal: chapter-wise notes, model papers with solutions, practice questions and mock tests for Class 10 (SEE), 11 and 12 (NEB).",
  );
  const highlights = linkList([
    { href: "/classes/see-grade-10", text: "Class 10 (SEE): notes, model papers and practice" },
    { href: "/classes/neb-grade-11", text: "Class 11 (NEB): notes, model papers and practice" },
    { href: "/classes/neb-grade-12", text: "Class 12 (NEB): notes, model papers and practice" },
    { href: "/model-papers", text: "Model papers with solutions" },
    { href: "/tests", text: "Practice tests and mock tests" },
  ]);
  return {
    status: 200,
    title,
    description,
    path: "/about",
    noindex: false,
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: title,
        description,
        url: `${siteUrl}/about`,
        inLanguage: "en",
        mainEntity: { ...ORGANIZATION(siteUrl), areaServed: { "@type": "Country", name: "Nepal" } },
      },
    ],
    body: article(
      crumbs.html,
      title,
      "Free notes, practice and model papers for students in Nepal.",
      `<p>${escapeHtml(description)}</p>${section("Start here", highlights)}`,
    ),
  };
}

function helpPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Help", href: "/help" }], siteUrl);
  const title = "Help";
  const description = clip(
    "Answers to common questions about Neponix: is it free, which classes it covers, accounts, who writes the notes, reporting mistakes, and using it on slow internet.",
  );
  const faqHtml = `<dl>${FAQS.map(
    (f) => `<dt><strong>${escapeHtml(f.q)}</strong></dt><dd>${escapeHtml(f.a)}</dd>`,
  ).join("")}</dl>`;
  return {
    status: 200,
    title,
    description,
    path: "/help",
    noindex: false,
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        name: title,
        url: `${siteUrl}/help`,
        inLanguage: "en",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    body: article(crumbs.html, title, "", faqHtml),
  };
}

function privacyPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Privacy", href: "/privacy" }], siteUrl);
  const title = "Privacy";
  const description = clip(
    "How Neponix handles your data: reading needs no account, progress stays on your phone unless you sign in, no ads, and your data is never sold. Download or delete it any time.",
  );
  return {
    status: 200,
    title,
    description,
    path: "/privacy",
    noindex: false,
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        description,
        url: `${siteUrl}/privacy`,
        inLanguage: "en",
        publisher: ORGANIZATION(siteUrl),
      },
    ],
    body: article(crumbs.html, title, "", `<p>${escapeHtml(description)}</p>`),
  };
}

function contactPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Contact", href: "/contact" }], siteUrl);
  const title = "Contact us";
  const description = clip(
    `Contact Neponix: questions, mistakes in notes, school partnerships and content requests. Email ${CONTACT_EMAIL}.`,
  );
  const topics = `<dl><dt><strong>A mistake in a note or question</strong></dt><dd>Use “Report a mistake” under the lesson, question or file, or email the page link.</dd><dt><strong>Schools and teachers</strong></dt><dd>Using Neponix with your students, or working with us.</dd><dt><strong>Ideas and requests</strong></dt><dd>A chapter, notes, model papers or a question bank you would like us to add.</dd><dt><strong>Your account</strong></dt><dd>Signing in, your data, or deleting your account.</dd></dl>`;
  return {
    status: 200,
    title,
    description,
    path: "/contact",
    noindex: false,
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: title,
        description,
        url: `${siteUrl}/contact`,
        inLanguage: "en",
        mainEntity: ORGANIZATION(siteUrl),
      },
    ],
    body: article(
      crumbs.html,
      title,
      "Questions, ideas, or a mistake to report? Write to us. We read every message.",
      `<p>Email: <a href="mailto:${escapeHtml(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a></p>${topics}`,
    ),
  };
}

function gpaCalculatorPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "GPA calculator", href: "/gpa-calculator" }], siteUrl);
  const title = "SEE & NEB GPA Calculator (CDC 2078)";
  const description = clip(
    "Free SEE Grade 10 & NEB Class 11/12 GPA calculator following Nepal's CDC Letter Grading Directive 2078 with automatic 35% Theory and 40% Practical NG checks.",
  );
  const tableHtml = [
    "<table><thead><tr><th>Percent</th><th>Grade</th><th>GP</th><th>Description</th></tr></thead><tbody>",
    "<tr><td>90% and above</td><td>A+</td><td>4.0</td><td>Outstanding</td></tr>",
    "<tr><td>80% to below 90%</td><td>A</td><td>3.6</td><td>Excellent</td></tr>",
    "<tr><td>70% to below 80%</td><td>B+</td><td>3.2</td><td>Very Good</td></tr>",
    "<tr><td>60% to below 70%</td><td>B</td><td>2.8</td><td>Good</td></tr>",
    "<tr><td>50% to below 60%</td><td>C+</td><td>2.4</td><td>Satisfactory</td></tr>",
    "<tr><td>40% to below 50%</td><td>C</td><td>2.0</td><td>Acceptable</td></tr>",
    "<tr><td>35% to below 40%</td><td>D</td><td>1.6</td><td>Basic</td></tr>",
    "<tr><td>Below 35% Theory (or &lt;40% Practical)</td><td>NG</td><td>—</td><td>Not Graded</td></tr>",
    "</tbody></table>",
  ].join("");
  return {
    status: 200,
    title,
    description,
    path: "/gpa-calculator",
    noindex: false,
    image: ogImage("/gpa-calculator", title),
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        url: `${siteUrl}/gpa-calculator`,
        inLanguage: "en",
        provider: ORGANIZATION(siteUrl),
      },
    ],
    body: article(
      crumbs.html,
      title,
      "Calculate weighted SEE and NEB GPA under Nepal's CDC Letter Grading Directive 2078 with 35% Theory and 40% Practical checks.",
      section("Official CDC 2078 Letter Grading Scale", tableHtml),
    ),
  };
}

function examCalendarPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Exam calendar", href: "/exam-calendar" }], siteUrl);
  const title = "Nepal Exam Calendar & BS–AD Date Converter";
  const description = clip(
    "Live countdowns to SEE, NEB Class 12 & 11, BLE, IOE, CEE, CMAT and Loksewa exams plus an offline Bikram Sambat (BS) to Gregorian (AD) converter (2075–2086 BS).",
  );
  const tableHtml = [
    "<table><thead><tr><th>Exam</th><th>Board</th><th>Typical BS Window</th></tr></thead><tbody>",
    "<tr><td>SEE (Class 10 Board Exam)</td><td>NEB / OCE</td><td>Chaitra (Mid-March to April)</td></tr>",
    "<tr><td>NEB Class 12 Board Exam</td><td>NEB</td><td>Baisakh (Late April to May)</td></tr>",
    "<tr><td>NEB Class 11 Annual Exam</td><td>NEB / Schools</td><td>Jestha (May to June)</td></tr>",
    "<tr><td>BLE (Class 8 Basic Level Exam)</td><td>Local / CDC</td><td>Chaitra (March)</td></tr>",
    "<tr><td>CEE Medical Entrance</td><td>MEC</td><td>Bhadra (August)</td></tr>",
    "<tr><td>IOE (Pulchowk) BE Entrance</td><td>TU IOE</td><td>Bhadra (August)</td></tr>",
    "<tr><td>CMAT Management Entrance</td><td>TU FOM</td><td>Bhadra (August to September)</td></tr>",
    "<tr><td>Loksewa (Kharidar / Nayab Subba)</td><td>PSC Nepal</td><td>Magh (January to February)</td></tr>",
    "</tbody></table>",
  ].join("");
  return {
    status: 200,
    title,
    description,
    path: "/exam-calendar",
    noindex: false,
    image: ogImage("/exam-calendar", title),
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        url: `${siteUrl}/exam-calendar`,
        inLanguage: "en",
        provider: ORGANIZATION(siteUrl),
      },
    ],
    body: article(
      crumbs.html,
      title,
      "Track upcoming SEE, NEB, IOE, CEE, CMAT and Loksewa exam countdowns and convert Bikram Sambat (BS 2075–2086) dates to Gregorian (AD).",
      section("Major Nepal Board & Entrance Exam Windows", tableHtml),
    ),
  };
}

function paperGeneratorPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Question paper generator", href: "/paper-generator" }], siteUrl);
  const title = "SEE & NEB Question Paper Generator — Printable PDF Exam Papers";
  const description = clip(
    "Free smart question paper generator for Nepal teachers (SEE Class 10, NEB Class 11 & 12). Filter by subject, chapters, topics, difficulty, Very Short / Short / Long / MCQ, and print A4 exam papers with answer keys.",
  );
  return {
    status: 200,
    title,
    description,
    path: "/paper-generator",
    noindex: false,
    image: ogImage("/paper-generator", title),
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        url: `${siteUrl}/paper-generator`,
        inLanguage: ["en", "ne"],
        provider: ORGANIZATION(siteUrl),
      },
    ],
    body: article(
      crumbs.html,
      title,
      "Generate authentic, print-ready A4 exam papers and marking schemes for SEE Class 10 and NEB Class 11 & 12.",
      section(
        "Built for Nepal Teachers",
        `<p>${escapeHtml(
          "Select Class, Subject, Chapters, and Topics, customize Group A/B/C/D marks and difficulty mix (Easy, Medium, Hard), swap individual questions, generate Set B variants, and print or save as PDF.",
        )}</p>`,
      ),
    ),
  };
}

/** Walks an outline to the program that owns a curriculum. */
async function programOf(learn: Learn, curriculumId: string): Promise<CatalogProgram | undefined> {
  return (await learn.catalog()).programs.find((p) => p.curriculumId === curriculumId);
}

async function classesPage(learn: Learn, path: string, siteUrl: string): Promise<RenderedPage> {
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
  const subtitle =
    "Free notes, practice questions, model papers and mock tests for Class 10 (SEE), Class 11 and Class 12 (NEB) in Nepal, chapter by chapter. कक्षा १०, ११ र १२ का नोट्स, अभ्यास र मोडेल प्रश्नपत्र, नि:शुल्क।";
  const ld: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      ...ORGANIZATION(siteUrl),
      description:
        "Free notes, practice questions, model papers and mock tests for Class 10 (SEE), Class 11 and Class 12 (NEB) students in Nepal.",
      areaServed: { "@type": "Country", name: "Nepal" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Neponix",
      alternateName: "Neponix Nepal",
      url: siteUrl,
      inLanguage: ["en", "ne"],
      publisher: { "@id": `${siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];
  return {
    status: 200,
    title: path === "/subjects" ? "All classes: notes, model papers and practice" : null,
    description: clip(
      "Free notes, practice questions, model papers and mock tests for Class 10 (SEE), Class 11 and Class 12 (NEB) in Nepal, chapter by chapter.",
    ),
    path,
    noindex: false,
    jsonLd: ld,
    body: article("", path === "/subjects" ? "All classes" : "Neponix", subtitle, sections.join("")),
  };
}

async function examsPage(learn: Learn, siteUrl: string): Promise<RenderedPage> {
  const { programs } = await learn.catalog();
  const crumbs = breadcrumbs([{ name: "Mock tests", href: "/exams" }], siteUrl);
  const programLinks = linkList(programs.map((p) => ({ href: classHref(p), text: programName(p) })));
  const subtitle =
    "Timed tests on the board's pattern, marked as soon as you submit, with the answers explained.";
  const description = clip(
    "Free timed mock tests for SEE Class 10 and NEB Class 11 and 12, plus Loksewa and entrance practice. Marked as soon as you submit, with every answer explained.",
  );
  const ld = [
    crumbs.ld,
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Neponix mock tests",
      description,
      url: `${siteUrl}/exams`,
      inLanguage: ["ne", "en"],
      isAccessibleForFree: true,
      provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
    },
  ];
  return {
    status: 200,
    title: "Mock tests for SEE and NEB",
    description,
    path: "/exams",
    noindex: false,
    image: ogImage("/exams", "Timed mock tests for SEE and NEB"),
    jsonLd: ld,
    body: article(crumbs.html, "Mock tests", subtitle, section("Mock tests by class", programLinks)),
  };
}

/** `/tests` (D-133): every way to practise, then practice by class. */
async function testsPage(learn: Learn, siteUrl: string): Promise<RenderedPage> {
  const { programs } = await learn.catalog();
  const crumbs = breadcrumbs([{ name: "Tests", href: "/tests" }], siteUrl);
  const description = clip(
    "Free practice tests for Class 10 (SEE), Class 11 and Class 12 (NEB): chapter-wise questions with answers checked and explained, timed mock tests, model papers, and tests you build yourself.",
  );
  return {
    status: 200,
    title: "Practice tests for Class 10, 11 and 12",
    description,
    path: "/tests",
    noindex: false,
    image: ogImage("/tests", "Practice tests for Class 10, 11 and 12 on Neponix"),
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Neponix tests",
        description,
        url: `${siteUrl}/tests`,
        inLanguage: ["en", "ne"],
        isAccessibleForFree: true,
        provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
      },
    ],
    body: article(
      crumbs.html,
      "Tests",
      "Practise by chapter, take a timed mock test, or build a test of your own.",
      section(
        "Ways to practise",
        linkList([
          { href: "/tests/create", text: "Create your own test: pick chapters, questions and a time limit" },
          { href: "/exams", text: "Timed mock tests on the board's pattern" },
          { href: "/model-papers", text: "Model papers with solutions" },
        ]),
      ) +
        section(
          "Practise by class",
          linkList(programs.map((p) => ({ href: classHref(p), text: programName(p) }))),
        ),
    ),
  };
}

/** `/model-papers` (D-133): every model paper, by class and subject. */
async function modelPapersPage(learn: Learn, siteUrl: string): Promise<RenderedPage> {
  const { programs } = await learn.modelPapers();
  const crumbs = breadcrumbs([{ name: "Model papers", href: "/model-papers" }], siteUrl);
  const description = clip(
    "Model question papers with solutions for SEE Class 10 and NEB Class 11 and 12, arranged by class and subject. Free to read on Neponix.",
  );
  const sections = programs.map(({ program, subjects }) =>
    section(
      programName(program),
      subjects
        .map(
          ({ subject, items }) =>
            `<h3>${escapeHtml(subject.titleEn ?? subject.titleNe)}</h3>${fileLinks(items)}`,
        )
        .join(""),
    ),
  );
  return {
    status: 200,
    title: "Model papers for Class 10, 11 and 12",
    description,
    path: "/model-papers",
    noindex: false,
    image: ogImage("/model-papers", "Board model question papers with solutions on Neponix"),
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Neponix model papers",
        description,
        url: `${siteUrl}/model-papers`,
        inLanguage: ["en", "ne"],
        isAccessibleForFree: true,
        provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
      },
    ],
    body: article(
      crumbs.html,
      "Model papers",
      "Board-style model question papers with full solutions, arranged by class and subject.",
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
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: outline.subjects.length,
    itemListElement: outline.subjects.map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: both(s),
      url: `${siteUrl}${subjectHref(s)}`,
    })),
  };
  return {
    status: 200,
    title: `${name}: notes, model papers and practice`,
    description: clip(
      `${name} on Neponix: ${subjects}. Chapter-wise notes, solved examples, model papers and practice, free.`,
    ),
    path: classHref(program),
    noindex: false,
    image: ogImage(classHref(program), `${name}: notes, model papers and practice`),
    jsonLd: [crumbs.ld, itemListLd],
    body: article(
      crumbs.html,
      name,
      [program.nameNe, syllabusLabel(program.versionLabel)].filter(Boolean).join(" · "),
      content,
    ),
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
  const description = clip(
    `${en(subject)} for ${name}: ${page.children.map(en).join(", ")}. Notes, solved examples, model papers and practice, free on Neponix.`,
  );
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: both(subject),
    description,
    educationalLevel: name,
    inLanguage: ["ne", "en"],
    isAccessibleForFree: true,
    url: `${siteUrl}${subjectHref(subject)}`,
    provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
    hasPart: page.children.map((c) => ({
      "@type": "LearningResource",
      name: both(c),
      url: `${siteUrl}${chapterHref(c)}`,
    })),
  };
  return {
    status: 200,
    title: `${className(program)} ${shortName(en(subject))} notes, chapters and model papers`,
    description,
    path: subjectHref(subject),
    // A subject with no chapters or files yet is a thin page: kept out of results until it has some.
    noindex: page.children.length === 0 && files.length === 0,
    image: ogImage(subjectHref(subject), `${className(program)} ${shortName(en(subject))} on Neponix`),
    jsonLd: [crumbs.ld, courseLd],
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
  const firstNote = res.notes[0]
    ? firstText({ en: res.notes[0].item.body.en ?? [] }) || firstText(res.notes[0].item.body)
    : "";
  const subjectName = subject ? en(subject) : "";
  const fileCount = res.files.length;
  const description = clip(
    firstNote ||
      `${en(res.chapter)}${res.chapter.titleNe && res.chapter.titleNe !== res.chapter.titleEn ? ` (${res.chapter.titleNe})` : ""}, ${className(program)} ${shortName(subjectName)}: ${[
        res.notes.length > 0 ? "notes" : "",
        res.examples.length > 0 ? "solved examples" : "",
        fileCount > 0 ? `${fileCount} PDF${fileCount === 1 ? "" : "s"}` : "",
        res.practice.total > 0
          ? `${res.practice.total} practice question${res.practice.total === 1 ? "" : "s"}`
          : "",
      ]
        .filter(Boolean)
        .join(", ")}. Free on Neponix.`,
  );
  const empty =
    res.topics.length === 0 &&
    res.notes.length === 0 &&
    res.examples.length === 0 &&
    fileCount === 0 &&
    res.practice.total === 0;
  const chapterLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: both(res.chapter),
    learningResourceType: "Chapter",
    educationalLevel: name,
    inLanguage: ["ne", "en"],
    isAccessibleForFree: true,
    url: `${siteUrl}${chapterHref(res.chapter)}`,
    ...(subjectName ? { about: subjectName } : {}),
    provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
  };
  return {
    status: 200,
    title:
      `${en(res.chapter)}: ${className(program)} ${shortName(subjectName)} notes and solved examples`.replace(
        /\s+/g,
        " ",
      ),
    description,
    path: chapterHref(res.chapter),
    noindex: empty,
    image: ogImage(
      chapterHref(res.chapter),
      `${en(res.chapter)} · ${className(program)} ${shortName(subjectName)}`.replace(/\s+/g, " ").trim(),
    ),
    jsonLd: [crumbs.ld, chapterLd],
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
  // English first: the interface and most searches are in English; the Nepali title follows (L-03).
  const firstLesson =
    reading.map((i) => firstText({ en: i.body.en ?? [] })).find(Boolean) ??
    reading.map((i) => firstText(i.body)).find(Boolean) ??
    "";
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
      provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
    });
  }
  return {
    status: 200,
    title: `${en(page.node)} · ${className(program)} ${shortName(subjectName)}`.replace(/\s+/g, " ").trim(),
    description: clip(
      firstLesson ||
        `${en(page.node)}: lesson, key points and practice for ${subjectName}, ${name}. Free on Neponix.`,
    ),
    path: topicHref(page.node),
    // "Coming soon" topics have nothing to read yet: never a thin page in results.
    noindex: reading.length === 0 && files.length === 0,
    image: ogImage(
      topicHref(page.node),
      `${en(page.node)} · ${className(program)} ${shortName(subjectName)}`.replace(/\s+/g, " ").trim(),
    ),
    jsonLd: ld,
    body: article(
      crumbs.html,
      both(page.node),
      [chapter ? en(chapter) : "", subjectName, name].filter(Boolean).join(" · "),
      lesson + section("Files · फाइलहरू", fileLinks(files)),
    ),
  };
}

/**
 * A file's title the way students search for it (D-137), without saying anything twice:
 * "SEE Compulsory Mathematics Model Paper 1 with Solutions (PDF)",
 * "Compound Interest formula sheet · Class 10 Compulsory Mathematics (PDF)".
 */
export function fileSeoTitle(
  title: string,
  type: DocumentType,
  program: CatalogProgram,
  subjectName: string,
): string {
  const info = programInfo(program);
  // "अनिवार्य गणित (Compulsory Mathematics): Model Paper 1" → "Model Paper 1".
  const lead = title.indexOf(": ");
  let core = lead > 0 ? title.slice(lead + 2).trim() || title : title;
  const lower = core.toLowerCase();
  const typeWord = DOCUMENT_TYPE_LABEL[type].en.toLowerCase();
  if (
    type === "model_paper" ||
    type === "past_paper" ||
    (type === "solutions" && /paper|प्रश्नपत्र/i.test(title))
  ) {
    // Papers are searched by board and subject: "SEE Maths model paper 2081".
    const board = info.main ? (info.board === "SEE" ? "SEE" : `NEB ${info.name}`) : info.name;
    core = core.replace(/,\s*solutions$/i, " with Solutions");
    return `${board} ${subjectName} ${core} (PDF)`.replace(/\s+/g, " ").trim();
  }
  const subjectInTitle = subjectName && lower.includes(subjectName.toLowerCase());
  const withType = lower.includes(typeWord.split(" ")[0] ?? typeWord) ? core : `${core} ${typeWord}`;
  return `${withType} · ${info.name}${subjectInTitle ? "" : ` ${subjectName}`} (PDF)`
    .replace(/\s+/g, " ")
    .trim();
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
    title: fileSeoTitle(title, file.type, page.program, subject ? shortName(en(subject)) : ""),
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
        provider: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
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

async function practiceChallengePage(
  learn: Learn,
  path: string,
  query?: URLSearchParams,
): Promise<RenderedPage> {
  const [, , rawTarget, extra] = path.split("/");
  if (!rawTarget || extra !== undefined) return plain(path, true);
  let target: string;
  try {
    target = decodeURIComponent(rawTarget);
  } catch {
    return plain(path, true);
  }
  const info = await resolvePracticeChallenge(learn, target, query);
  if (!info) return plain(path, true);

  const beatValue = info.beat ? `${info.beat.score}/${info.beat.max}` : undefined;
  const nodesValue = info.nodes.length > 0 ? info.nodes.join(",") : undefined;
  const title = beatValue ? `Can you beat ${beatValue}? · ${info.title}` : `Quiz challenge · ${info.title}`;
  const contextSuffix = info.eyebrow ? ` (${info.eyebrow})` : "";
  const description = clip(
    info.beat
      ? `A friend scored ${beatValue} (${info.beat.percent}%) on ${info.title}${contextSuffix}. Take the quiz and try to beat their score on Neponix.`
      : `Practise ${info.title}${contextSuffix} with instant answers and explanations on Neponix.`,
  );
  const ogParams = new URLSearchParams();
  if (nodesValue) ogParams.set("nodes", nodesValue);
  if (beatValue) ogParams.set("beat", beatValue);
  const qs = ogParams.toString();
  return {
    status: 200,
    title,
    description,
    path: null,
    noindex: true,
    ogUrl: `${path}${qs ? `?${qs}` : ""}`,
    image: ogImage(path, title, {
      ...(nodesValue ? { nodes: nodesValue } : {}),
      ...(beatValue ? { beat: beatValue } : {}),
    }),
    jsonLd: [],
    body: "",
  };
}

const dayLabel = (isoDay: string) =>
  new Date(`${isoDay}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The blog's front page (D-162): every post, newest first, each a crawlable link. */
function blogIndexPage(blog: BlogService, siteUrl: string): RenderedPage {
  const { posts } = blog.list();
  const crumbs = breadcrumbs([{ name: "Blog", href: "/blog" }], siteUrl);
  const title = "Study guides and exam tips for SEE and NEB";
  const description = clip(
    "Free study guides for Class 10, 11 and 12 in Nepal: SEE and NEB preparation plans, grading rules, subject revision guides and exam tips, from Neponix.",
  );
  const list = posts
    .map(
      (p) =>
        `<article><h2><a href="${blogPath(p.slug)}">${escapeHtml(p.title)}</a></h2><p>${escapeHtml(
          p.description,
        )}</p><p><time datetime="${p.publishedAt}">${dayLabel(p.publishedAt)}</time> · ${p.readingMinutes} min read</p></article>`,
    )
    .join("");
  return {
    status: 200,
    title,
    description,
    path: "/blog",
    noindex: false,
    image: ogImage("/blog", title),
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${siteUrl}/blog#blog`,
        name: "Neponix study guides",
        description,
        url: `${siteUrl}/blog`,
        inLanguage: "en",
        publisher: ORGANIZATION(siteUrl),
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${siteUrl}${blogPath(p.slug)}`,
          datePublished: p.publishedAt,
          dateModified: p.updatedAt,
        })),
      },
    ],
    body: article(crumbs.html, "Study guides", description, list),
  };
}

/** One post (D-162): the full article, its quicklinks and sources, as BlogPosting data. */
async function blogPostPage(blog: BlogService, slug: string, siteUrl: string): Promise<RenderedPage> {
  const post = await blog.post(slug);
  const path = blogPath(post.slug);
  const crumbs = breadcrumbs(
    [
      { name: "Blog", href: "/blog" },
      { name: post.title, href: path },
    ],
    siteUrl,
  );
  const image = ogImage(path, post.title);
  const links = post.links.length
    ? section(
        "Continue on Neponix",
        `<ul>${post.links
          .map(
            (l) =>
              `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.title)}</a>: ${escapeHtml(l.text)}</li>`,
          )
          .join("")}</ul>`,
      )
    : "";
  const sources = post.sources.length
    ? section(
        "Sources",
        `<ul>${post.sources
          .map(
            (s) =>
              `<li><a href="${escapeHtml(s.url)}" rel="nofollow noopener">${escapeHtml(s.title)}</a></li>`,
          )
          .join("")}</ul>`,
      )
    : "";
  const byline = `<p>By ${post.author}, reviewed by ${escapeHtml(post.reviewedBy)}. Published <time datetime="${post.publishedAt}">${dayLabel(
    post.publishedAt,
  )}</time>${
    post.updatedAt !== post.publishedAt
      ? `, updated <time datetime="${post.updatedAt}">${dayLabel(post.updatedAt)}</time>`
      : ""
  }. ${post.readingMinutes} min read.</p>`;
  return {
    status: 200,
    title: post.title,
    description: post.description,
    path,
    noindex: false,
    image,
    article: { publishedAt: post.publishedAt, updatedAt: post.updatedAt, section: post.category },
    jsonLd: [
      crumbs.ld,
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${siteUrl}${path}#article`,
        headline: post.title,
        description: post.description,
        url: `${siteUrl}${path}`,
        mainEntityOfPage: `${siteUrl}${path}`,
        image: {
          "@type": "ImageObject",
          url: `${siteUrl}${image.path}`,
          width: image.width,
          height: image.height,
        },
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "en",
        articleSection: post.category,
        wordCount: blocksHtml(post.body)
          .replace(/<[^>]+>/g, " ")
          .split(/\s+/)
          .filter(Boolean).length,
        isAccessibleForFree: true,
        author: { "@type": "Organization", name: "Neponix", url: siteUrl },
        editor: { "@type": "Person", name: post.reviewedBy },
        publisher: ORGANIZATION(siteUrl),
        isPartOf: { "@id": `${siteUrl}/blog#blog` },
      },
    ],
    body: article(
      crumbs.html,
      post.title,
      post.description,
      `${byline}${blocksHtml(post.body)}${links}${sources}`,
    ),
  };
}

/** The page for one address. Unknown addresses and missing content are 404s, never empty 200s. */
export async function renderPage(
  learn: Learn,
  rawPath: string,
  siteUrl: string,
  query?: URLSearchParams,
  blog?: BlogService,
): Promise<RenderedPage> {
  const base = siteUrl.replace(/\/+$/, "");
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  if (blog && (path === "/blog" || path.startsWith("/blog/"))) {
    if (path === "/blog") return blogIndexPage(blog, base);
    const slug = path.slice("/blog/".length);
    if (!/^[a-z0-9-]{1,80}$/.test(slug)) return NOT_FOUND;
    try {
      return await blogPostPage(blog, slug, base);
    } catch (e) {
      if (isNotFound(e)) return NOT_FOUND;
      throw e;
    }
  }
  if (path.startsWith("/practice/")) {
    try {
      return await practiceChallengePage(learn, path, query);
    } catch {
      return plain(path, true);
    }
  }
  if (PRIVATE_PATHS.some((p) => path === p.replace(/\/$/, "") || path.startsWith(p)))
    return plain(path, true);
  if (path === "/about") return aboutPage(base);
  if (path === "/help") return helpPage(base);
  if (path === "/privacy") return privacyPage(base);
  if (path === "/contact") return contactPage(base);
  if (path === "/gpa-calculator") return gpaCalculatorPage(base);
  if (path === "/exam-calendar") return examCalendarPage(base);
  if (path === "/paper-generator") return paperGeneratorPage(base);
  try {
    if (path === "/" || path === "/subjects") return await classesPage(learn, path, base);
    if (path === "/exams") return await examsPage(learn, base);
    if (path === "/tests") return await testsPage(learn, base);
    if (path === "/model-papers") return await modelPapersPage(learn, base);
    const [, section, rawId, extra] = path.split("/");
    if (extra !== undefined || !rawId) return NOT_FOUND;
    let id: string;
    try {
      id = decodeURIComponent(rawId);
    } catch {
      return NOT_FOUND;
    }
    if (section === "classes") return await classPage(learn, id, base);
    const uuid = idFromSegment(id);
    if (!uuid || !UUID.test(uuid)) return NOT_FOUND;
    const render =
      section === "subjects"
        ? subjectPage
        : section === "chapters"
          ? chapterPage
          : section === "learn"
            ? topicPage
            : section === "files"
              ? filePage
              : null;
    if (!render) return NOT_FOUND;
    const page = await render(learn, uuid, base);
    // Old id-only addresses and renamed titles move permanently to the readable address.
    if (page.status === 200 && page.path && page.path !== path)
      return { ...page, status: 301, redirect: page.path };
    return page;
  } catch (e) {
    if (isNotFound(e)) return NOT_FOUND;
    throw e;
  }
}

/** Puts a rendered page into the built app's `index.html`. */
export function injectPage(
  template: string,
  page: RenderedPage,
  siteUrl: string,
  requestPath?: string,
): string {
  const base = siteUrl.replace(/\/+$/, "");
  let html = template;
  // The app keeps this page's title, description, canonical link and structured data instead of
  // writing its own on first load, so what search engines index is what is set here (D-137).
  if (requestPath)
    html = html.replace(
      "</head>",
      () => `    <meta name="neponix:rendered" content="${escapeHtml(requestPath)}" />\n  </head>`,
    );
  const replaceMeta = (attr: "name" | "property", key: string, value: string) => {
    const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
    const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
    html = re.test(html)
      ? html.replace(re, () => tag)
      : html.replace("</head>", () => `    ${tag}\n  </head>`);
  };
  if (page.title) {
    // "About Neponix" stays as it is, never "About Neponix · Neponix".
    const full = /\bNeponix\b/.test(page.title) ? page.title : `${page.title} · Neponix`;
    html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(full)}</title>`);
    replaceMeta("property", "og:title", full);
    replaceMeta("name", "twitter:title", full);
  }
  if (page.description) {
    replaceMeta("name", "description", page.description);
    replaceMeta("property", "og:description", page.description);
    replaceMeta("name", "twitter:description", page.description);
  }
  // A noindex page names no canonical address: the two would contradict each other.
  if (page.path && !page.noindex) {
    const url = `${base}${page.path}`;
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      () => `<link rel="canonical" href="${escapeHtml(url)}" />`,
    );
    replaceMeta("property", "og:url", url);
  } else {
    // A page with no canonical address must not claim the home page's.
    html = html.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "");
    if (page.ogUrl) replaceMeta("property", "og:url", `${base}${page.ogUrl}`);
  }
  if (page.image) {
    const imageUrl = `${base}${page.image.path}`;
    replaceMeta("property", "og:image", imageUrl);
    replaceMeta("name", "twitter:image", imageUrl);
    replaceMeta("property", "og:image:width", String(page.image.width));
    replaceMeta("property", "og:image:height", String(page.image.height));
    replaceMeta("property", "og:image:alt", page.image.alt);
  }
  if (page.article) {
    replaceMeta("property", "og:type", "article");
    replaceMeta("property", "article:published_time", page.article.publishedAt);
    replaceMeta("property", "article:modified_time", page.article.updatedAt);
    replaceMeta("property", "article:section", page.article.section);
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
