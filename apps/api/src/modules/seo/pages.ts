import {
  type CatalogProgram,
  type DocumentType,
  documentPreviewJpeg,
  documentPreviewSrc,
  type OutlineNode,
  type PathNode,
  type PublishedItem,
} from "@elearning/contracts";
import { programInfo, programLabel, shortName } from "@elearning/contracts/programs";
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

const isNotFound = (e: unknown) => e instanceof AppError && e.status === 404;

const NEPAL_FAQS: readonly { qNe: string; qEn: string; aNe: string; aEn: string }[] = [
  {
    qEn: "Is Neponix 100% free for students in Nepal?",
    qNe: "के Neponix नेपालका विद्यार्थीहरूका लागि पूर्ण रूपमा निःशुल्क छ?",
    aEn: "Yes. Every lesson, solved example, key-point note, practice question, downloadable PDF, and timed mock exam on Neponix is 100% free with no paywall.",
    aNe: "हो। Neponix का सबै पाठ, हल गरिएका उदाहरण, मुख्य नोट्स, अभ्यास प्रश्न, PDF फाइल र टाइम्ड मोडल परीक्षा पूर्ण रूपमा निःशुल्क छन्।",
  },
  {
    qEn: "Which classes and Nepal exams are covered on Neponix?",
    qNe: "Neponix मा कुन-कुन कक्षा र परीक्षाको तयारी समेटिएको छ?",
    aEn: "Neponix covers Grades 1–5 Primary, BLE Grade 8, SEE Grade 10, NEB Class 11 & 12 (Science, Management, Computer, Languages), Loksewa GK/IQ & NRB/RBB Banking, IOE/CEE/CMAT/CTEVT entrance, Bachelor IT/Management, Nepal Driving License Likhit, and coding/English skills.",
    aNe: "Neponix मा कक्षा १–५, BLE कक्षा ८, SEE कक्षा १०, NEB कक्षा ११ र १२, लोकसेवा GK/IQ र बैंकिङ, IOE/CEE/CMAT/CTEVT प्रवेश परीक्षा, स्नातक (CSIT/BBS/BBA), ड्राइभिङ लाइसेन्स लिखित परीक्षा, अंग्रेजी र कोडिङ सीप समेटिएका छन्।",
  },
  {
    qEn: "Does Neponix support both Nepali and English languages?",
    qNe: "के Neponix मा नेपाली र अंग्रेजी दुवै भाषामा पढ्न सकिन्छ?",
    aEn: "Yes. All structured lessons, notes, worked examples, and practice questions are bilingual in Nepali (Devanagari) and English, and you can switch languages anytime.",
    aNe: "सकिन्छ। सबै पाठ, नोट्स, उदाहरण र अभ्यास प्रश्न नेपाली र अंग्रेजी दुवै भाषामा उपलब्ध छन् र जुनसुकै बेला भाषा बदल्न सकिन्छ।",
  },
  {
    qEn: "Does Neponix work on slow mobile data or offline?",
    qNe: "के यो कम गतिको मोबाइल इन्टरनेट वा अफलाइनमा पनि चल्छ?",
    aEn: "Yes. Neponix is lightweight and mobile-first, caches visited lessons in the browser as a PWA, and saves practice progress on your device before syncing.",
    aNe: "चल्छ। Neponix हल्का र मोबाइल-मैत्री छ; पढेका पाठहरू PWA मार्फत अफलाइनमा पनि खुल्छन् र अभ्यासको प्रगति डिभाइसमै सुरक्षित रहन्छ।",
  },
  {
    qEn: "How do timed mock exams and instant grading work?",
    qNe: "टाइम्ड मोडल परीक्षा र तुरुन्तै नतिजा जाँच्ने प्रणाली कसरी काम गर्छ?",
    aEn: "Every mock paper runs with an exam timer, marks answers immediately on submission, shows Nepali and English step-by-step explanations, and records past attempts for revision.",
    aNe: "हरेक मोडल परीक्षामा टाइमर चल्छ, बुझाउने बित्तिकै अङ्क र नेपाली/अंग्रेजी व्याख्या देखिन्छ, र दोहोर्याएर अभ्यास गर्न सकिन्छ।",
  },
];

function aboutPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "About · बारेमा", href: "/about" }], siteUrl);
  const title = "About Neponix";
  const description = clip(
    "Neponix is Nepal's free bilingual learning platform covering Grades 1–12, BLE, SEE, NEB, Loksewa, IOE/CEE/CMAT, Bachelor, Coding & Practical Skills.",
  );
  const subtitle =
    "नेपालको निःशुल्क डिजिटल सिकाइ केन्द्र — कक्षा १–१२, SEE, NEB, लोकसेवा, प्रवेश परीक्षा र व्यावहारिक सीप नेपाली र अंग्रेजीमा।";
  const highlights = linkList([
    { href: "/subjects", text: "Browse All Programs & Subjects · सबै विषय र कक्षाहरू हेर्नुहोस्" },
    { href: "/exams", text: "Timed Practice Mock Exams · टाइम्ड मोडल परीक्षाहरू" },
    { href: "/classes/see-grade-10", text: "SEE Grade 10 Hub · कक्षा १० SEE तयारी" },
    { href: "/classes/nepal-entrance-loksewa", text: "Loksewa, IOE/CEE & Driving Likhit · लोकसेवा र प्रवेश" },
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
        inLanguage: ["ne", "en"],
        mainEntity: {
          "@type": "EducationalOrganization",
          name: "Neponix",
          url: siteUrl,
          areaServed: { "@type": "Country", name: "Nepal" },
        },
      },
    ],
    body: article(
      crumbs.html,
      title,
      subtitle,
      `<p>${escapeHtml(description)}</p>${section("Explore Neponix · प्रमुख खण्डहरू", highlights)}`,
    ),
  };
}

function helpPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Help & FAQ · सहयोग", href: "/help" }], siteUrl);
  const title = "Help and FAQ";
  const description = clip(
    "Frequently asked questions about Neponix in Nepal: free access, Grades 1–12, SEE, NEB, Loksewa, IOE/CEE, Driving License Likhit, bilingual toggle & offline PWA.",
  );
  const faqHtml = `<dl>${NEPAL_FAQS.map(
    (f) =>
      `<dt><strong>${escapeHtml(f.qEn)}</strong> (${escapeHtml(f.qNe)})</dt><dd>${escapeHtml(f.aEn)} ${escapeHtml(f.aNe)}</dd>`,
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
        inLanguage: ["ne", "en"],
        mainEntity: NEPAL_FAQS.map((f) => ({
          "@type": "Question",
          name: `${f.qEn} (${f.qNe})`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${f.aEn} ${f.aNe}`,
          },
        })),
      },
    ],
    body: article(
      crumbs.html,
      title,
      "नेपालका विद्यार्थी र परीक्षार्थीका सामान्य प्रश्न र उत्तर। Common questions for students and exam candidates across Nepal.",
      section("Frequently Asked Questions · सोधिने प्रश्नहरू", faqHtml),
    ),
  };
}

function privacyPage(siteUrl: string): RenderedPage {
  const crumbs = breadcrumbs([{ name: "Privacy · गोपनीयता", href: "/privacy" }], siteUrl);
  const title = "Privacy";
  const description = clip(
    "Neponix privacy promise: device-first learning progress, optional account sync, zero ads and zero sale of student or teacher data.",
  );
  const points = linkList([
    { href: "/subjects", text: "Start learning without mandatory sign-up · खाता नबनाई पढ्न सुरु गर्नुहोस्" },
    { href: "/help", text: "Read Help & FAQ · सहयोग र प्रश्नोत्तर हेर्नुहोस्" },
  ]);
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
        inLanguage: ["ne", "en"],
        publisher: { "@type": "EducationalOrganization", name: "Neponix", url: siteUrl },
      },
    ],
    body: article(
      crumbs.html,
      title,
      "तपाईंको सिकाइ प्रगति पहिले डिभाइसमै सुरक्षित रहन्छ; विज्ञापन र डेटा बिक्री शून्य छ।",
      `<p>${escapeHtml(description)}</p>${section("Quick Links · उपयोगी लिङ्कहरू", points)}`,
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
      "@type": "EducationalOrganization",
      name: "Neponix",
      url: siteUrl,
      logo: `${siteUrl}/icons/icon-512.png`,
      description:
        "Free notes, practice questions, model papers and mock tests for Class 10 (SEE), Class 11 and Class 12 (NEB) students in Nepal.",
      areaServed: { "@type": "Country", name: "Nepal" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Neponix",
      url: siteUrl,
      inLanguage: ["en", "ne"],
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
  const crumbs = breadcrumbs([{ name: "Exams & Practice Mocks", href: "/exams" }], siteUrl);
  const programLinks = linkList(
    programs.map((p) => ({ href: classHref(p), text: `${p.nameEn} (${p.nameNe})` })),
  );
  const subtitle =
    "Timed auto-graded mock tests & exam prep across Nepal: SEE, NEB Class 11–12, BLE Class 8, Loksewa GK/IQ, Banking (NRB/RBB), IOE, CEE, CMAT, CTEVT, English & Coding.";
  const description = clip(
    "Free timed practice mock exams in Nepali & English for SEE, NEB Class 11–12, BLE Class 8, Loksewa, NRB/RBB Banking, IOE, CEE, CMAT, CTEVT & Primary school on Neponix.",
  );
  const ld = [
    crumbs.ld,
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Neponix Exams & Timed Practice Mocks",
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
    jsonLd: ld,
    body: article(
      crumbs.html,
      "Mock tests",
      subtitle,
      section("Programs & Exam Tracks · परीक्षा तथा कार्यक्रमहरू", programLinks),
    ),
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
          linkList(programs.map((p) => ({ href: classHref(p), text: `${p.nameEn} (${p.nameNe})` }))),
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
      program.nameEn,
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
    jsonLd: [crumbs.ld, itemListLd],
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
    noindex: false,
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
  const firstNote = res.notes[0] ? firstText(res.notes[0].item.body) : "";
  const subjectName = subject ? en(subject) : "";
  const description = clip(
    firstNote ||
      `${en(res.chapter)} (${subjectName}, ${name}): key points, solved examples, ${res.practice.total} practice questions and files, free on Neponix.`,
  );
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
    noindex: false,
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
    title: `${title} · ${className(page.program)} ${subject ? shortName(en(subject)) : ""} ${type.en} PDF`
      .replace(/\s+/g, " ")
      .trim(),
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

/** The page for one address. Unknown addresses and missing content are 404s, never empty 200s. */
export async function renderPage(learn: Learn, rawPath: string, siteUrl: string): Promise<RenderedPage> {
  const base = siteUrl.replace(/\/+$/, "");
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  if (PRIVATE_PATHS.some((p) => path === p.replace(/\/$/, "") || path.startsWith(p)))
    return plain(path, true);
  if (path === "/about") return aboutPage(base);
  if (path === "/help") return helpPage(base);
  if (path === "/privacy") return privacyPage(base);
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
    replaceMeta("name", "twitter:title", full);
  }
  if (page.description) {
    replaceMeta("name", "description", page.description);
    replaceMeta("property", "og:description", page.description);
    replaceMeta("name", "twitter:description", page.description);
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
    const imageUrl = `${base}${page.image.path}`;
    replaceMeta("property", "og:image", imageUrl);
    replaceMeta("name", "twitter:image", imageUrl);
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
