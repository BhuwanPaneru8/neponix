import { type Block, type CreateItem, paragraphsToBlocks, parseInlineText } from "@elearning/contracts";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import type { AuthUser } from "../lib/auth.js";
import { createAcademicsService } from "../modules/academics/service.js";
import { createContentService } from "../modules/content/service.js";
import { createIdentityService } from "../modules/identity/service.js";
import { createOrUpdateStaff } from "../modules/identity/staff.js";
import { createMediaService } from "../modules/media/service.js";
import { createLocalStorage } from "../modules/media/storage.js";

/**
 * Local development only: a small, published SEE Compulsory Mathematics "Sets" chapter in Nepali
 * and English, so the student app can be tried end to end. Safe to run repeatedly. It goes through
 * the real services, so every item is authored, reviewed by a second person and published.
 * Run `npm run seed:dev -w apps/api` first; this script reuses those accounts.
 */

const config = loadConfig();
if (config.NODE_ENV === "production") {
  console.error("seed-demo refuses to run with NODE_ENV=production");
  process.exit(1);
}
// Its accounts and passwords are public fixtures, so it only ever touches a database on this machine.
const dbHost = new URL(config.DATABASE_URL).hostname;
if (!["localhost", "127.0.0.1", "::1", "[::1]"].includes(dbHost)) {
  console.error(`seed-demo only runs against a local database (got host "${dbHost}")`);
  process.exit(1);
}

const db = createDatabase(config.DATABASE_URL);
const identity = createIdentityService(db);
const academics = createAcademicsService(db);
const media = createMediaService(db, createLocalStorage(config.MEDIA_DIR));
const content = createContentService(db, {
  resolveNodeCodes: academics.resolveNodeCodes,
  usersByIds: identity.usersByIds,
  documentFacts: media.documentFacts,
});

// ── Helpers ───────────────────────────────────────────────────────────────────

const p = (text: string): Block => ({ type: "paragraph", inlines: parseInlineText(text) });
const h = (text: string): Block => ({ type: "heading", level: 2, text });
const m = (latex: string): Block => ({ type: "math", latex });
const list = (items: string[], ordered = false): Block => ({
  type: "list",
  ordered,
  items: items.map(parseInlineText),
});
const callout = (variant: "keyPoint" | "commonMistake" | "tip", text: string): Block => ({
  type: "callout",
  variant,
  blocks: paragraphsToBlocks(text),
});
const step = (n: number, text: string): Block => ({
  type: "workedStep",
  n,
  blocks: paragraphsToBlocks(text),
});

async function staff(email: string, name: string, role: "author" | "reviewer" | "academic_admin") {
  const result = await createOrUpdateStaff(db, { email, name, roles: [role] });
  const [row] = await db.sql<{ id: string }[]>`select id from users where email = ${email}`;
  if (!row) throw new Error(`missing ${email}; run seed:dev first`);
  if (result.generatedPassword)
    console.log(`created ${email} with a generated password (run seed:dev to set the dev password)`);
  return { id: row.id, roles: [role] } satisfies AuthUser;
}

// ── Syllabus ──────────────────────────────────────────────────────────────────

async function syllabus(admin: AuthUser) {
  let program = (await academics.listPrograms()).find((x) => x.code === "see-grade-10");
  program ??= await academics.createProgram(admin.id, {
    code: "see-grade-10",
    nameNe: "एसईई कक्षा १०",
    nameEn: "SEE Grade 10",
  });
  const curricula = await academics.listCurricula(program.id);
  let curriculum = curricula.find((c) => c.status === "active") ?? curricula[0];
  curriculum ??= await academics.createCurriculum(admin.id, program.id, { versionLabel: "CDC-2078" });
  if (curriculum.status !== "active")
    curriculum = await academics.activateCurriculum(admin.id, curriculum.id);
  const curriculumId = curriculum.id;

  const ensure = async (
    code: string,
    parentCode: string | null,
    kind: "subject" | "chapter" | "topic",
    titleNe: string,
    titleEn: string,
  ) => {
    const ids = await academics.resolveNodeCodes(curriculumId, parentCode ? [code, parentCode] : [code]);
    const existing = ids.get(code);
    if (existing) return existing;
    const parentId = parentCode ? (ids.get(parentCode) ?? null) : null;
    return (await academics.createNode(admin.id, curriculumId, { parentId, kind, code, titleNe, titleEn }))
      .id;
  };

  const maths = "compulsory-mathematics";
  await ensure(maths, null, "subject", "अनिवार्य गणित", "Compulsory Mathematics");
  await ensure(`${maths}-sets`, maths, "chapter", "समूह", "Sets");
  const venn = await ensure(
    `${maths}-sets-venn-diagrams`,
    `${maths}-sets`,
    "topic",
    "भेन चित्र",
    "Venn diagrams",
  );
  const two = await ensure(
    `${maths}-sets-two-sets`,
    `${maths}-sets`,
    "topic",
    "दुई समूहका समस्या",
    "Problems with two sets",
  );
  const three = await ensure(
    `${maths}-sets-three-sets`,
    `${maths}-sets`,
    "topic",
    "तीन समूहका समस्या",
    "Problems with three sets",
  );
  await ensure(`${maths}-compound-interest`, maths, "chapter", "चक्रीय ब्याज", "Compound interest");
  const science = "science-technology";
  await ensure(science, null, "subject", "विज्ञान तथा प्रविधि", "Science and Technology");
  await ensure(`${science}-force`, science, "chapter", "बल", "Force");
  const sets = await ensure(`${maths}-sets`, maths, "chapter", "समूह", "Sets");
  return { venn, two, three, sets };
}

/** A small, real PDF formula sheet for the Sets chapter, so document files can be tried (D-076). */
async function formulaSheetPdf(): Promise<Buffer> {
  const doc = await PDFDocument.create();
  doc.setTitle("Sets: formula sheet");
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const page = doc.addPage([595, 842]);
  page.drawText("Sets: formula sheet", { x: 56, y: 770, size: 22, font: bold });
  page.drawText("SEE Compulsory Mathematics (demo file for local development)", {
    x: 56,
    y: 745,
    size: 11,
    font,
  });
  const lines = [
    "Two sets",
    "n(A or B) = n(A) + n(B) - n(A and B)",
    "Only A: n(A) - n(A and B)",
    "Neither: n(U) - n(A or B)",
    "Three sets",
    "n(A or B or C) = n(A) + n(B) + n(C) - n(A and B) - n(B and C) - n(C and A) + n(A and B and C)",
  ];
  let y = 700;
  for (const line of lines) {
    const heading = !line.includes("(");
    page.drawText(line, { x: 56, y, size: heading ? 14 : 11, font: heading ? bold : font, maxWidth: 480 });
    y -= heading ? 26 : 22;
  }
  return Buffer.from(await doc.save());
}

async function publishDocument(
  people: { author: AuthUser; reviewer: AuthUser; admin: AuthUser },
  nodeId: string,
  title: string,
) {
  const existing = await content.listItems({ q: title, limit: 50 });
  if (existing.items.some((i) => i.latest.title === title)) return false;
  const asset = await media.uploadDocument(people.author, await formulaSheetPdf());
  const v = await content.createItem(people.author, {
    kind: "document",
    questionType: null,
    body: {
      ne: [p("समूह अध्यायका सबै सूत्र एउटै पानामा।")],
      en: [p("Every formula in the Sets chapter on one page.")],
      document: { assetId: asset.id, type: "formula_sheet", language: "en", pages: 1, bytes: 1 },
    },
    answer: null,
    meta: { title },
  });
  await content.submit(people.author, v.id);
  await content.review(people.reviewer, v.id, {
    decision: "approve",
    checklist: { accurate: true, aligned: true, clear: true, fileReadable: true },
  });
  await content.publish(people.admin, v.id);
  await content.place(people.author, v.itemId, { nodeId, role: "resource" });
  return true;
}

// ── Content ───────────────────────────────────────────────────────────────────

async function publish(
  people: { author: AuthUser; reviewer: AuthUser; admin: AuthUser },
  nodeId: string,
  role: "lesson" | "note" | "example" | "practice",
  item: CreateItem,
) {
  const title = item.meta.title ?? "";
  const existing = await content.listItems({ q: title, limit: 50 });
  if (existing.items.some((i) => i.latest.title === title)) return false;
  const v = await content.createItem(people.author, item);
  await content.submit(people.author, v.id);
  await content.review(people.reviewer, v.id, {
    decision: "approve",
    checklist: { accurate: true, aligned: true, clear: true, solutionVerified: true, bilingual: true },
  });
  await content.publish(people.admin, v.id);
  await content.place(people.author, v.itemId, { nodeId, role });
  return true;
}

const vennLesson: CreateItem = {
  kind: "lesson",
  questionType: null,
  answer: null,
  meta: { title: "Venn diagrams and the union formula" },
  body: {
    ne: [
      p("भेन चित्रले समूहहरूलाई एउटा आयतभित्र खप्टिएका वृत्तहरूद्वारा देखाउँछ। आयतले सर्वव्यापक समूह $U$ जनाउँछ।"),
      callout("keyPoint", "$n(A)$ ले समूह $A$ का सदस्य संख्या जनाउँछ।"),
      h("दुई समूहका भागहरू"),
      list([
        "$A$ मात्र: $n_o(A) = n(A) - n(A\\cap B)$",
        "$B$ मात्र: $n_o(B) = n(B) - n(A\\cap B)$",
        "दुवैमा: $n(A\\cap B)$",
        "कुनैमा पनि नपर्ने: $n(\\overline{A\\cup B}) = n(U) - n(A\\cup B)$",
      ]),
      h("मुख्य सूत्र"),
      m("n(A\\cup B) = n(A) + n(B) - n(A\\cap B)"),
      p(
        "$n(A\\cap B)$ किन घटाउने? दुवै समूहमा पर्ने सदस्यहरू $n(A)$ मा पनि र $n(B)$ मा पनि गनिएका हुन्छन्, त्यसैले तिनीहरू दुई पटक गनिन्छन्।",
      ),
      callout("commonMistake", "$n(A)$ र $n(B)$ मात्र जोडेर उत्तर दिनु। साझा सदस्यहरू घटाउन नबिर्सनुहोस्।"),
    ],
    en: [
      p(
        "A Venn diagram shows sets as overlapping circles inside a rectangle. The rectangle is the universal set $U$.",
      ),
      callout("keyPoint", "$n(A)$ means the number of elements in set $A$."),
      h("The regions of two sets"),
      list([
        "Only $A$: $n_o(A) = n(A) - n(A\\cap B)$",
        "Only $B$: $n_o(B) = n(B) - n(A\\cap B)$",
        "Both: $n(A\\cap B)$",
        "Neither: $n(\\overline{A\\cup B}) = n(U) - n(A\\cup B)$",
      ]),
      h("The key formula"),
      m("n(A\\cup B) = n(A) + n(B) - n(A\\cap B)"),
      p(
        "Why subtract $n(A\\cap B)$? Elements in both sets are counted in $n(A)$ and again in $n(B)$, so they are counted twice.",
      ),
      callout(
        "commonMistake",
        "Adding $n(A)$ and $n(B)$ and stopping there. Always subtract the elements in both.",
      ),
    ],
  },
};

const vennExample: CreateItem = {
  kind: "question",
  questionType: "written_saq",
  meta: { title: "Worked example: students who like neither subject", marks: 2, difficulty: 2 },
  body: {
    ne: [
      p(
        "५० जना विद्यार्थीमध्ये ३० जनालाई गणित, २५ जनालाई विज्ञान र १० जनालाई दुवै विषय मन पर्छ। कति जनालाई कुनै पनि विषय मन पर्दैन?",
      ),
    ],
    en: [
      p(
        "In a class of 50 students, 30 like maths, 25 like science and 10 like both. How many like neither subject?",
      ),
    ],
  },
  answer: {
    type: "written_saq",
    modelAnswer: {
      ne: [
        step(1, "$n(U)=50$, $n(M)=30$, $n(S)=25$, $n(M\\cap S)=10$"),
        step(2, "$n(M\\cup S) = 30 + 25 - 10 = 45$"),
        step(3, "कुनै पनि मन नपर्ने $= n(U) - n(M\\cup S) = 50 - 45 = 5$ जना"),
      ],
      en: [
        step(1, "$n(U)=50$, $n(M)=30$, $n(S)=25$, $n(M\\cap S)=10$"),
        step(2, "$n(M\\cup S) = 30 + 25 - 10 = 45$"),
        step(3, "Neither $= n(U) - n(M\\cup S) = 50 - 45 = 5$ students"),
      ],
    },
    scheme: [
      { step: { ne: [p("$n(M\\cup S)=45$ निकालेको")], en: [p("Finds $n(M\\cup S)=45$")] }, marks: 1 },
      { step: { ne: [p("सही उत्तर ५ जना")], en: [p("Correct answer: 5 students")] }, marks: 1 },
    ],
  },
};

const setsNotes: CreateItem = {
  kind: "note",
  questionType: null,
  answer: null,
  meta: { title: "Sets: formulas to remember" },
  body: {
    ne: [
      list([
        "$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$",
        "$n_o(A) = n(A) - n(A\\cap B)$",
        "$n(\\overline{A\\cup B}) = n(U) - n(A\\cup B)$",
        "$n(A\\cup B\\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)$",
      ]),
      callout("tip", "परीक्षामा सधैं पहिले दिइएका मानहरू संकेतमा लेख्नुहोस्, त्यसपछि सूत्र लेख्नुहोस्।"),
    ],
    en: [
      list([
        "$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$",
        "$n_o(A) = n(A) - n(A\\cap B)$",
        "$n(\\overline{A\\cup B}) = n(U) - n(A\\cup B)$",
        "$n(A\\cup B\\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)$",
      ]),
      callout("tip", "In the exam, first write the given values in set notation, then the formula."),
    ],
  },
};

const twoSetsLesson: CreateItem = {
  kind: "lesson",
  questionType: null,
  answer: null,
  meta: { title: "Solving word problems with two sets" },
  body: {
    ne: [
      p("शब्द समस्यालाई चार चरणमा हल गर्नुहोस्:"),
      list(
        [
          "समूहहरूलाई नाम दिनुहोस्, जस्तै $M$ = गणित मन पराउने।",
          "दिइएका मानहरू संकेतमा लेख्नुहोस्।",
          "भेन चित्र बनाउनुहोस् र बीचको भाग ($A\\cap B$) बाट सुरु गर्नुहोस्।",
          "सूत्र प्रयोग गरी सोधिएको मान निकाल्नुहोस्।",
        ],
        true,
      ),
      callout("keyPoint", '"मात्र" भन्ने शब्द आयो भने $n_o(A)$ सोधिएको हो, $n(A)$ होइन।'),
    ],
    en: [
      p("Solve a word problem in four steps:"),
      list(
        [
          "Name the sets, for example $M$ = students who like maths.",
          "Write the given values in set notation.",
          "Draw the Venn diagram and fill the middle ($A\\cap B$) first.",
          "Use the formula to find what is asked.",
        ],
        true,
      ),
      callout("keyPoint", 'When a question says "only", it asks for $n_o(A)$, not $n(A)$.'),
    ],
  },
};

const threeSetsLesson: CreateItem = {
  kind: "lesson",
  questionType: null,
  answer: null,
  meta: { title: "Three sets: the inclusion–exclusion formula" },
  body: {
    ne: [
      p("तीन समूह हुँदा दुई-दुई समूहका साझा भाग घटाउँदा तीनवटैमा पर्ने भाग धेरै घट्छ, त्यसैले त्यसलाई फेरि जोडिन्छ।"),
      m("n(A\\cup B\\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)"),
    ],
    en: [
      p(
        "With three sets, subtracting each pair's overlap removes the middle region too many times, so it is added back once.",
      ),
      m("n(A\\cup B\\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)"),
    ],
  },
};

const practice = (title: string, ne: string, en: string, value: number): CreateItem => ({
  kind: "question",
  questionType: "numeric",
  meta: { title, marks: 1, difficulty: 2 },
  body: { ne: [p(ne)], en: [p(en)] },
  answer: { type: "numeric", value, tolerance: 0 },
});

const inl = (text: string) => parseInlineText(text);

const vennMcq: CreateItem = {
  kind: "question",
  questionType: "mcq",
  meta: { title: "Cardinality of a union", marks: 1, difficulty: 2, tags: ["sets"] },
  body: {
    ne: [p("यदि $n(A)=12$, $n(B)=9$ र $n(A\\cap B)=4$ भए $n(A\\cup B)$ कति हुन्छ?")],
    en: [p("If $n(A)=12$, $n(B)=9$ and $n(A\\cap B)=4$, what is $n(A\\cup B)$?")],
    options: [
      { id: "a", ne: inl("२१"), en: inl("21") },
      { id: "b", ne: inl("१७"), en: inl("17") },
      { id: "c", ne: inl("२५"), en: inl("25") },
      { id: "d", ne: inl("८"), en: inl("8") },
    ],
  },
  answer: {
    type: "mcq",
    correct: "b",
    whyWrong: {
      a: {
        ne: [p("यो $n(A)+n(B)$ मात्र हो। दुवैमा पर्ने ४ जना दुई पटक गनिए।")],
        en: [p("That is only $n(A)+n(B)$. The 4 in both were counted twice.")],
      },
      c: {
        ne: [p("साझा सदस्य घटाउनुपर्छ, जोड्ने होइन।")],
        en: [p("Subtract the elements in both sets; don't add them.")],
      },
      d: {
        ne: [p("यो $n(A)-n(A\\cap B)$, अर्थात् $A$ मात्र हो।")],
        en: [p("That is $n(A)-n(A\\cap B)$: only $A$.")],
      },
    },
    explanation: {
      ne: [p("$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=12+9-4=17$")],
      en: [p("$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=12+9-4=17$")],
    },
  },
};

const vennShort: CreateItem = {
  kind: "question",
  questionType: "short_exact",
  meta: { title: "Name of the empty set", marks: 1, difficulty: 1 },
  body: {
    ne: [p("कुनै पनि सदस्य नभएको समूहलाई के भनिन्छ? (अंग्रेजीमा लेख्न सकिन्छ)")],
    en: [p("What is a set with no elements called?")],
  },
  answer: {
    type: "short_exact",
    accepted: ["empty set", "null set", "void set", "रिक्त समूह", "खाली समूह"],
    caseSensitive: false,
    explanation: {
      ne: [p("यसलाई $\\emptyset$ वा $\\{\\}$ ले जनाइन्छ।")],
      en: [p("It is written $\\emptyset$ or $\\{\\}$.")],
    },
  },
};

const vennWritten: CreateItem = {
  kind: "question",
  questionType: "written_saq",
  meta: { title: "Students who like only one subject", marks: 2, difficulty: 3 },
  body: {
    ne: [
      p(
        "६० जना विद्यार्थीमध्ये ३५ जनालाई फुटबल, ३० जनालाई क्रिकेट र १२ जनालाई दुवै मन पर्छ। फुटबल मात्र मन पराउने कति जना छन्?",
      ),
    ],
    en: [
      p("Of 60 students, 35 like football, 30 like cricket and 12 like both. How many like only football?"),
    ],
  },
  answer: {
    type: "written_saq",
    modelAnswer: {
      ne: [step(1, "$n(F)=35$, $n(F\\cap C)=12$"), step(2, "$n_o(F)=n(F)-n(F\\cap C)=35-12=23$ जना")],
      en: [step(1, "$n(F)=35$, $n(F\\cap C)=12$"), step(2, "$n_o(F)=n(F)-n(F\\cap C)=35-12=23$ students")],
    },
    scheme: [
      {
        step: { ne: [p("$n_o(F)=n(F)-n(F\\cap C)$ सूत्र लेखेको")], en: [p("Writes $n_o(F)=n(F)-n(F\\cap C)$")] },
        marks: 1,
      },
      { step: { ne: [p("सही उत्तर २३ जना")], en: [p("Correct answer: 23 students")] }, marks: 1 },
    ],
  },
};

// ── Run ───────────────────────────────────────────────────────────────────────

try {
  const people = {
    admin: await staff("admin@studio.test", "Dev Admin", "academic_admin"),
    author: await staff("author@studio.test", "Dev Author", "author"),
    reviewer: await staff("reviewer@studio.test", "Dev Reviewer", "reviewer"),
  };
  const nodes = await syllabus(people.admin);
  const created = [
    await publish(people, nodes.venn, "lesson", vennLesson),
    await publish(people, nodes.venn, "example", vennExample),
    await publish(people, nodes.venn, "note", setsNotes),
    await publish(people, nodes.two, "lesson", twoSetsLesson),
    await publish(
      people,
      nodes.two,
      "practice",
      practice(
        "Only maths",
        "$n(M)=40$ र $n(M\\cap S)=15$ भए $n_o(M)$ कति?",
        "If $n(M)=40$ and $n(M\\cap S)=15$, find $n_o(M)$.",
        25,
      ),
    ),
    await publish(people, nodes.three, "lesson", threeSetsLesson),
    await publish(people, nodes.venn, "practice", vennMcq),
    await publish(people, nodes.venn, "practice", vennShort),
    await publish(people, nodes.venn, "practice", vennWritten),
    await publishDocument(people, nodes.sets, "Sets: formula sheet"),
  ].filter(Boolean).length;
  console.log(`demo content ready (${created} new items published)`);
} finally {
  await db.close();
}
