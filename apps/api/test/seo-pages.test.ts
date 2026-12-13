import { describe, expect, it } from "vitest";
import { clip, localizedHtml } from "../src/modules/seo/html.js";
import { injectPage, type RenderedPage, renderPage } from "../src/modules/seo/pages.js";

const SHELL = `<html><head>
    <meta name="description" content="Site" />
    <title>Neponix · SEE तयारी</title>
    <link rel="canonical" href="https://neponix.example/" />
    <meta property="og:title" content="Neponix" />
    <meta property="og:url" content="https://neponix.example/" />
  </head><body><div id="root"></div></body></html>`;

const page = (over: Partial<RenderedPage>): RenderedPage => ({
  status: 200,
  title: null,
  description: null,
  path: "/",
  noindex: false,
  jsonLd: [],
  body: "",
  ...over,
});

describe("rendered pages (D-084)", () => {
  it("fills in the title, description, canonical address, structured data and body", () => {
    const html = injectPage(
      SHELL,
      page({
        title: "Sets & subsets",
        description: 'Union "and" intersection',
        path: "/chapters/abc",
        jsonLd: [{ "@type": "Thing", name: "</script><script>alert(1)</script>" }],
        body: "<main>Read me</main>",
      }),
      "https://neponix.example/",
    );
    expect(html).toContain("<title>Sets &amp; subsets · Neponix</title>");
    expect(html).toContain('<meta name="twitter:title" content="Sets &amp; subsets · Neponix" />');
    expect(html).toContain('<meta name="description" content="Union &quot;and&quot; intersection" />');
    expect(html).toContain('<meta property="og:description" content="Union &quot;and&quot; intersection" />');
    expect(html).toContain(
      '<meta name="twitter:description" content="Union &quot;and&quot; intersection" />',
    );
    expect(html).toContain('<link rel="canonical" href="https://neponix.example/chapters/abc" />');
    expect(html).toContain('<meta property="og:url" content="https://neponix.example/chapters/abc" />');
    expect(html).toContain('<div id="root"><main>Read me</main></div>');
    // Structured data can never close its own script tag.
    expect(html).not.toContain("</script><script>alert(1)");
    expect(html).toContain("\\u003c/script>");
  });

  it("keeps text with $ signs exactly as written", () => {
    const html = injectPage(
      SHELL,
      page({ title: "Cost $& $1", body: "<p>Rs $' and $$</p>" }),
      "https://x.example",
    );
    expect(html).toContain("<title>Cost $&amp; $1 · Neponix</title>");
    expect(html).toContain("<p>Rs $' and $$</p>");
  });

  it("marks pages without an address as not for search, and drops the home page's canonical", () => {
    const html = injectPage(SHELL, page({ path: null, noindex: true }), "https://x.example");
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).not.toContain("canonical");
  });

  it("writes lesson content as escaped HTML with both languages and native maths", () => {
    const html = localizedHtml({
      ne: [{ type: "heading", level: 2, text: "समूह" }],
      en: [
        {
          type: "paragraph",
          inlines: [
            { t: "text", v: "<b>A</b> ", marks: ["bold"] },
            { t: "math", v: "A \\cup B" },
          ],
        },
        { type: "list", ordered: false, items: [[{ t: "text", v: "one" }]] },
      ],
    });
    expect(html).toContain('<section lang="ne"><h3>समूह</h3></section>');
    expect(html).toContain("<strong>&lt;b&gt;A&lt;/b&gt; </strong>");
    expect(html).toContain("<math");
    expect(html).toContain("<ul><li>one</li></ul>");
  });

  it("shortens descriptions at a word", () => {
    expect(clip("short")).toBe("short");
    const long = clip("word ".repeat(60), 40);
    expect(long.length).toBeLessThanOrEqual(40);
    expect(long.endsWith("word…")).toBe(true);
  });

  it("emits EducationalOrganization/WebSite, ItemList, Course, and LearningResource JSON-LD across route tiers", async () => {
    const progId = "11111111-1111-4111-8111-111111111111";
    const curId = "22222222-2222-4222-8222-222222222222";
    const subId = "33333333-3333-4333-8333-333333333333";
    const chId = "44444444-4444-4444-8444-444444444444";
    const topicId = "55555555-5555-4555-8555-555555555555";
    const counts = { lessons: 1, notes: 1, examples: 1, practice: 1, resources: 0 };
    const subjectNode = {
      id: subId,
      curriculumId: curId,
      parentId: null,
      kind: "subject" as const,
      code: "compulsory-mathematics",
      titleNe: "अनिवार्य गणित",
      titleEn: "Compulsory Mathematics",
      position: 0,
      status: "published" as const,
    };
    const chapterNode = {
      id: chId,
      curriculumId: curId,
      parentId: subId,
      kind: "chapter" as const,
      code: "sets",
      titleNe: "समूह",
      titleEn: "Sets",
      position: 0,
      status: "published" as const,
    };
    const programObj = {
      id: progId,
      code: "see-grade-10",
      nameNe: "कक्षा १० (SEE)",
      nameEn: "SEE Grade 10",
      curriculumId: curId,
      versionLabel: "CDC 2081",
    };
    const mockLearn = {
      catalog: async () => ({
        programs: [programObj],
      }),
      modelPapers: async () => ({
        programs: [
          {
            program: programObj,
            subjects: [
              {
                subject: subjectNode,
                items: [
                  {
                    itemId: "00000000-0000-4000-8000-00000000a001",
                    versionId: "00000000-0000-4000-8000-00000000b001",
                    kind: "document" as const,
                    questionType: null,
                    role: "resource" as const,
                    body: {
                      document: {
                        assetId: "00000000-0000-4000-8000-00000000c001",
                        type: "model_paper" as const,
                        language: "en" as const,
                        pages: 8,
                        bytes: 400000,
                      },
                    },
                    meta: { title: "SEE Maths model paper 2082" },
                    answer: null,
                    publishedAt: "2026-11-27T00:00:00.000Z",
                  },
                ],
              },
            ],
          },
        ],
      }),
      outline: async () => ({
        program: programObj,
        subjects: [
          {
            ...subjectNode,
            counts,
            children: [
              {
                ...chapterNode,
                counts,
                children: [
                  {
                    id: topicId,
                    curriculumId: curId,
                    parentId: chId,
                    kind: "topic" as const,
                    code: "venn",
                    titleNe: "भेन चित्र",
                    titleEn: "Venn Diagrams",
                    position: 0,
                    status: "published" as const,
                    counts,
                    children: [],
                  },
                ],
              },
            ],
          },
        ],
      }),
      nodePage: async () => ({
        node: { ...subjectNode, counts },
        path: [],
        children: [{ ...chapterNode, counts }],
        items: [],
      }),
      chapterResources: async () => ({
        chapter: { ...chapterNode, counts },
        path: [
          {
            id: subId,
            kind: "subject" as const,
            code: subjectNode.code,
            titleNe: subjectNode.titleNe,
            titleEn: subjectNode.titleEn,
          },
        ],
        topics: [
          {
            id: topicId,
            curriculumId: curId,
            kind: "topic" as const,
            code: "venn",
            titleNe: "भेन चित्र",
            titleEn: "Venn Diagrams",
            counts,
          },
        ],
        notes: [],
        examples: [],
        files: [],
        practice: { total: 1, pastPaper: 0 },
      }),
      filePage: async () => {
        throw new Error("not used");
      },
    };

    const home = await renderPage(mockLearn, "/", "https://neponix.example");
    expect(home.description).toContain("Class 10 (SEE), Class 11 and Class 12 (NEB)");
    const org = home.jsonLd.find((d) => d["@type"] === "EducationalOrganization");
    // Search results show the site's logo from here (D-130): a square icon on the site itself.
    expect(org?.logo).toBe("https://neponix.example/icons/icon-512.png");
    const website = home.jsonLd.find((d) => d["@type"] === "WebSite");
    // The sitelinks search box must open the real search page (D-130).
    expect(website?.potentialAction).toMatchObject({
      "@type": "SearchAction",
      target: "https://neponix.example/search?q={search_term_string}",
    });

    const subjTitle = await renderPage(mockLearn, `/subjects/${subId}`, "https://neponix.example");
    expect(subjTitle.title).toMatch(/^Class 10 .+ notes, chapters and model papers$/);

    const cls = await renderPage(mockLearn, "/classes/see-grade-10", "https://neponix.example");
    expect(cls.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "ItemList"]);
    // Search engines see the same names as students: "CDC 2081 syllabus", "Class 10 (SEE)".
    expect(cls.body).toContain("CDC 2081 syllabus");
    expect(cls.image).toMatchObject({
      width: 1200,
      height: 630,
      path: "/v1/seo/og.png?path=%2Fclasses%2Fsee-grade-10",
    });

    const subj = await renderPage(mockLearn, `/subjects/${subId}`, "https://neponix.example");
    expect(subj.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "Course"]);
    expect(subj.jsonLd[1]?.isAccessibleForFree).toBe(true);
    expect(subj.image).toMatchObject({
      width: 1200,
      height: 630,
      path: `/v1/seo/og.png?path=${encodeURIComponent(`/subjects/compulsory-mathematics-${subId}`)}`,
    });

    // Old id-only addresses move permanently to the readable one (D-137).
    expect(subj.status).toBe(301);
    expect(subj.redirect).toBe(`/subjects/compulsory-mathematics-${subId}`);
    const readable = await renderPage(
      mockLearn,
      `/subjects/compulsory-mathematics-${subId}`,
      "https://neponix.example",
    );
    expect(readable.status).toBe(200);
    expect(readable.body).toContain(`href="/chapters/sets-${chId}"`);
    // A renamed or mistyped title still finds the page and moves to the right words.
    expect(
      (await renderPage(mockLearn, `/subjects/old-name-${subId}`, "https://neponix.example")).redirect,
    ).toBe(`/subjects/compulsory-mathematics-${subId}`);
    expect((await renderPage(mockLearn, "/subjects/no-id-here", "https://neponix.example")).status).toBe(404);

    // A topic with nothing to read yet is kept out of results, and names no canonical address.
    const soon = await renderPage(
      {
        ...mockLearn,
        nodePage: async () => ({
          node: {
            id: topicId,
            curriculumId: curId,
            parentId: chId,
            kind: "topic" as const,
            code: "venn",
            titleNe: "भेन चित्र",
            titleEn: "Venn Diagrams",
            position: 0,
            status: "published" as const,
            counts,
          },
          path: [],
          children: [],
          items: [],
        }),
      } as unknown as typeof mockLearn,
      `/learn/venn-diagrams-${topicId}`,
      "https://neponix.example",
    );
    expect(soon.status).toBe(200);
    expect(soon.noindex).toBe(true);
    const html = injectPage(
      '<html><head><link rel="canonical" href="https://neponix.example/" /></head><body><div id="root"></div></body></html>',
      soon,
      "https://neponix.example",
      `/learn/venn-diagrams-${topicId}`,
    );
    expect(html).not.toContain('rel="canonical"');
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).toContain(`<meta name="neponix:rendered" content="/learn/venn-diagrams-${topicId}" />`);

    const chap = await renderPage(mockLearn, `/chapters/sets-${chId}`, "https://neponix.example");
    expect(chap.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "LearningResource"]);
    expect(chap.jsonLd[1]?.learningResourceType).toBe("Chapter");
    // One question is "1 practice question", never "1 practice questions".
    expect(chap.description).toContain("1 practice question.");
    expect(chap.image).toMatchObject({
      width: 1200,
      height: 630,
      path: `/v1/seo/og.png?path=${encodeURIComponent(`/chapters/sets-${chId}`)}`,
    });

    const exams = await renderPage(mockLearn, "/exams", "https://neponix.example");
    expect(exams.status).toBe(200);
    expect(exams.noindex).toBe(false);
    expect(exams.title).toBe("Mock tests for SEE and NEB");
    expect(exams.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "CollectionPage"]);

    // The Tests hub and the model papers section are real pages (D-133); the builder is private.
    const tests = await renderPage(mockLearn, "/tests", "https://neponix.example");
    expect(tests.status).toBe(200);
    expect(tests.noindex).toBe(false);
    expect(tests.body).toContain('href="/tests/create"');
    expect(tests.body).toContain('href="/classes/see-grade-10"');
    expect(tests.body).toContain("Class 10 (SEE)");
    expect(tests.body).not.toContain("SEE Grade 10");
    expect(tests.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "CollectionPage"]);
    const papers = await renderPage(mockLearn, "/model-papers", "https://neponix.example");
    expect(papers.status).toBe(200);
    expect(papers.noindex).toBe(false);
    expect(papers.body).toContain("SEE Maths model paper 2082");
    expect(papers.body).toContain("Compulsory Mathematics");
    expect((await renderPage(mockLearn, "/tests/create", "https://neponix.example")).noindex).toBe(true);

    const about = await renderPage(mockLearn, "/about", "https://neponix.example");
    expect(about.status).toBe(200);
    expect(about.noindex).toBe(false);
    expect(about.title).toContain("About");
    expect(about.description).toContain("Neponix");
    expect(about.body).toContain("/classes/see-grade-10");
    expect(about.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "AboutPage"]);

    const help = await renderPage(mockLearn, "/help", "https://neponix.example");
    // Nothing the site does not offer (D-137).
    expect(help.body).not.toMatch(/Driving|NRB|RBB|CTEVT|switch languages/i);
    expect(help.status).toBe(200);
    expect(help.noindex).toBe(false);
    expect(help.title).toBe("Help");
    expect(help.body).toContain("<dl>");
    expect(help.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "FAQPage"]);
    expect(Array.isArray(help.jsonLd[1]?.mainEntity)).toBe(true);
    expect((help.jsonLd[1]?.mainEntity as unknown[] | undefined)?.length).toBeGreaterThanOrEqual(5);

    // Contact (D-140): the address on the page and in the organisation's structured data.
    const contact = await renderPage(mockLearn, "/contact", "https://neponix.example");
    expect(contact.status).toBe(200);
    expect(contact.title).toBe("Contact us");
    expect(contact.body).toContain('<a href="mailto:contact.neponix@gmail.com">');
    expect(contact.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "ContactPage"]);
    expect(contact.jsonLd[1]?.mainEntity).toMatchObject({
      email: "contact.neponix@gmail.com",
      contactPoint: { "@type": "ContactPoint", email: "contact.neponix@gmail.com" },
    });

    const privacy = await renderPage(mockLearn, "/privacy", "https://neponix.example");
    expect(privacy.status).toBe(200);
    expect(privacy.noindex).toBe(false);
    expect(privacy.title).toContain("Privacy");
    expect(privacy.description).toContain("your data");
    expect(privacy.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "WebPage"]);

    const gpa = await renderPage(mockLearn, "/gpa-calculator", "https://neponix.example");
    expect(gpa.status).toBe(200);
    expect(gpa.noindex).toBe(false);
    expect(gpa.title).toContain("GPA Calculator");
    expect(gpa.body).toContain("Official CDC 2078 Letter Grading Scale");
    expect(gpa.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "WebApplication"]);
    expect(gpa.image).toMatchObject({
      width: 1200,
      height: 630,
      path: "/v1/seo/og.png?path=%2Fgpa-calculator",
    });

    const examCalendar = await renderPage(mockLearn, "/exam-calendar", "https://neponix.example");
    expect(examCalendar.status).toBe(200);
    expect(examCalendar.noindex).toBe(false);
    expect(examCalendar.title).toContain("Nepal Exam Calendar");
    expect(examCalendar.body).toContain("Major Nepal Board &amp; Entrance Exam Windows");
    expect(examCalendar.jsonLd.map((d) => d["@type"])).toEqual(["BreadcrumbList", "WebApplication"]);
    expect(examCalendar.image).toMatchObject({
      width: 1200,
      height: 630,
      path: "/v1/seo/og.png?path=%2Fexam-calendar",
    });

    // Shareable quiz challenge links get rich social metadata while remaining noindex.
    const practiceMock = {
      ...mockLearn,
      nodePage: async (id?: string) =>
        id === chId
          ? {
              node: { ...chapterNode, counts },
              path: [
                {
                  id: subId,
                  kind: "subject" as const,
                  code: subjectNode.code,
                  titleNe: subjectNode.titleNe,
                  titleEn: subjectNode.titleEn,
                },
              ],
              children: [],
              items: [],
            }
          : mockLearn.nodePage(),
    };
    const challenge = await renderPage(
      practiceMock,
      `/practice/${chId}`,
      "https://neponix.example",
      new URLSearchParams({ beat: "8/10", title: "UNTRUSTED PHISHING" }),
    );
    expect(challenge.status).toBe(200);
    expect(challenge.noindex).toBe(true);
    expect(challenge.path).toBeNull();
    expect(challenge.title).toBe("Can you beat 8/10? · Sets");
    expect(challenge.description).toContain("8/10 (80%)");
    expect(challenge.ogUrl).toBe(`/practice/${chId}?beat=8%2F10`);
    expect(challenge.image).toMatchObject({
      width: 1200,
      height: 630,
      path: `/v1/seo/og.png?path=${encodeURIComponent(`/practice/${chId}`)}&beat=8%2F10`,
    });
    const challengeHtml = injectPage(SHELL, challenge, "https://neponix.example", `/practice/${chId}`);
    expect(challengeHtml).toContain('<meta name="robots" content="noindex, follow" />');
    expect(challengeHtml).not.toContain('rel="canonical"');
    expect(challengeHtml).toContain(
      `<meta property="og:url" content="https://neponix.example/practice/${chId}?beat=8%2F10" />`,
    );
    expect(challengeHtml).toContain(
      `<meta property="og:image" content="https://neponix.example/v1/seo/og.png?path=${encodeURIComponent(`/practice/${chId}`)}&amp;beat=8%2F10" />`,
    );
    expect(challengeHtml).toContain(
      `<meta name="twitter:image" content="https://neponix.example/v1/seo/og.png?path=${encodeURIComponent(`/practice/${chId}`)}&amp;beat=8%2F10" />`,
    );

    const customChallenge = await renderPage(
      practiceMock,
      "/practice/custom",
      "https://neponix.example",
      new URLSearchParams({ nodes: `${chId},${subId}`, beat: "7/10" }),
    );
    expect(customChallenge.noindex).toBe(true);
    expect(customChallenge.title).toBe("Can you beat 7/10? · Sets + 1 more");
    expect(customChallenge.ogUrl).toBe(
      `/practice/custom?nodes=${encodeURIComponent(`${chId},${subId}`)}&beat=7%2F10`,
    );
    expect(customChallenge.image?.path).toBe(
      `/v1/seo/og.png?path=%2Fpractice%2Fcustom&nodes=${encodeURIComponent(`${chId},${subId}`)}&beat=7%2F10`,
    );
  });
});
