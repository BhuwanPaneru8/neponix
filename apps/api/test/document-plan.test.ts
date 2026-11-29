import type { OutlineNode } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { type PlanInput, type ProgramOutline, planFiles } from "../src/scripts/documents/plan-core.js";

const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const n = (code: string, kind: string, titleEn: string, children: OutlineNode[] = []): OutlineNode =>
  ({ id: code, kind, code, titleNe: titleEn, titleEn, counts: zero, children }) as OutlineNode;

const programs: ProgramOutline[] = [
  {
    code: "see-grade-10",
    subjects: [
      n("compulsory-mathematics", "subject", "Compulsory Mathematics", [
        n("ci", "chapter", "Compound interest"),
        n("growth", "chapter", "Population Growth & Depreciation"),
        n("mensuration", "chapter", "Area & Volume (Mensuration)"),
      ]),
      n("optional-mathematics", "subject", "Optional Mathematics", [n("matrices", "chapter", "Matrices")]),
      n("science-technology", "subject", "Science and Technology"),
      n("computer-science", "subject", "Computer Science"),
      n("compulsory-nepali", "subject", "Compulsory Nepali"),
      n("optional-account", "subject", "Office Management & Accountancy"),
      n("optional-economics", "subject", "Optional Economics", [n("agri", "chapter", "Agriculture")]),
      n("social-studies", "subject", "Social Studies", [
        { ...n("federalism", "chapter", "Federalism in Nepal"), titleNe: "नेपालमा सङ्घीयता" } as OutlineNode,
      ]),
    ],
  },
  { code: "neb-grade-11", subjects: [n("c11-nepali", "subject", "Compulsory Nepali (Class 11)")] },
  { code: "neb-grade-12", subjects: [n("c12-physics", "subject", "Physics (Class 12)")] },
];

let sha = 0;
const file = (path: string, bytes = 200_000): PlanInput => ({ file: path, bytes, sha256: `sha-${++sha}` });
const plan = (...inputs: PlanInput[]) => planFiles(inputs, programs);

describe("bulk import plan (D-077)", () => {
  it("places a chapter's formula sheet on that chapter, from the folders and the file name", () => {
    const [row] = plan(file("Academic Department/Formula Sheet/class 10/Mathematic/Compound Interest.pdf"));
    expect(row).toMatchObject({
      status: "ready",
      program: "see-grade-10",
      nodeCode: "ci",
      type: "formula_sheet",
      language: "en",
      title: "Compound Interest",
      notes: "",
    });
    // Close but not identical chapter names still match; unrelated ones fall back to the subject.
    expect(
      plan(file("Formula Sheet/class 10/Mathematics/Population Growth & Compound Depreciation.pdf"))[0]
        ?.nodeCode,
    ).toBe("growth");
    const cylinder = plan(file("Formula Sheet/class 10/Mathematics/Cylinder, Sphere, and Hemisphere.pdf"))[0];
    expect(cylinder?.nodeCode).toBe("compulsory-mathematics");
    expect(cylinder?.notes).toContain("whole subject");
  });

  it("tells the language from 'Nepali' folders, and the Nepali subject from a folder of its own", () => {
    const opt = plan(file("Formula Sheet/class 10/Optional Mathematic Nepali/Matrices.pdf"))[0];
    expect(opt).toMatchObject({ nodeCode: "matrices", language: "ne" });
    const medium = plan(file("Notes/Class 10 Nepali Medium/Mathematics/Compound Interest.pdf"))[0];
    expect(medium).toMatchObject({ nodeCode: "ci", language: "ne" });
    const subject = plan(file("Class 11/Common Subjects/Nepali/Grammar.pdf"))[0];
    expect(subject).toMatchObject({ program: "neb-grade-11", nodeCode: "c11-nepali", language: "ne" });
  });

  it("matches Nepali file names to Nepali chapter titles, ignoring chapter numbers", () => {
    const row = plan(file("Notes/Class 10 Nepali Medium/Social Studies/Chapter_7 नेपालमा सङ्घीयता.pdf"))[0];
    expect(row).toMatchObject({ nodeCode: "federalism", language: "ne" });
  });

  it("recognises subjects by their usual folder names", () => {
    // "Optional" is only needed to tell two subjects apart.
    expect(plan(file("DPPs/Class 10/Economics/Agriculture.pdf"))[0]?.nodeCode).toBe("agri");
    expect(plan(file("Notes/Class 10/Mathematics/Matrices.pdf"))[0]?.nodeCode).toBe("compulsory-mathematics");
    expect(plan(file("DPPs/Class 10/SCIENCE/Force.pdf"))[0]?.nodeCode).toBe("science-technology");
    expect(plan(file("Notes/Class 10/Computer/Networks.pdf"))[0]?.nodeCode).toBe("computer-science");
    expect(plan(file("DPPs/Class 10/Accounts/Ledger.pdf"))[0]?.nodeCode).toBe("optional-account");
    // The deepest class wins.
    expect(plan(file("Class 11/Class 12 Physics/Waves.pdf"))[0]).toMatchObject({
      program: "neb-grade-12",
      nodeCode: "c12-physics",
    });
  });

  it("tells papers, worksheets and solutions apart", () => {
    const paths = [
      "Model_Papers/Class 10 Model Papers/Mathematics/Class-10-Compulsory-Mathematics-Model-Question-SET-1.pdf",
      "DPPs/Class 10/Mathematics/question/DPP 1.pdf",
      "DPPs/Class 10/Mathematics/solution/DPP 1.pdf",
    ];
    const rows = plan(...paths.map((p) => file(p)));
    const [paper, question, solution] = paths.map((p) => rows.find((r) => r.file === p));
    expect(paper).toMatchObject({
      type: "model_paper",
      nodeCode: "compulsory-mathematics",
      title: "Class 10 Compulsory Mathematics Model Question SET 1",
    });
    expect(question).toMatchObject({ type: "worksheet", title: "DPP 1" });
    expect(solution).toMatchObject({ type: "solutions", title: "DPP 1 (solutions)" });
    expect(plan(file("Class 12/PYQs/Physics/2079.pdf"))[0]?.type).toBe("past_paper");
  });

  it("flags what cannot go straight in, and explains why", () => {
    const dup = { file: "Notes/Class 10/Mathematics/Copy/Compound Interest.pdf", bytes: 10, sha256: "same" };
    const rows = plan(
      file("The Content Master Sheet/Class 10/Economics master.pdf"),
      file("Notes/Class 10/Science/Light.docx"),
      file("Notes/Class 10/Science/diagram.png"),
      file("Notes/Class 10/Science/Big scan.pdf", 40 * 1024 * 1024),
      file("NOTE SWIFT WEB.in/Books/Class 12/Physics.pdf"),
      file("Loose/handout.pdf"),
      { ...dup, file: "Notes/Class 10/Mathematics/Compound Interest.pdf" },
      dup,
    );
    const status = Object.fromEntries(rows.map((r) => [r.file, r.status]));
    expect(status["The Content Master Sheet/Class 10/Economics master.pdf"]).toBe("internal");
    expect(status["Notes/Class 10/Science/Light.docx"]).toBe("convert_to_pdf");
    expect(status["Notes/Class 10/Science/diagram.png"]).toBe("not_a_document");
    expect(status["Notes/Class 10/Science/Big scan.pdf"]).toBe("too_big");
    expect(status["NOTE SWIFT WEB.in/Books/Class 12/Physics.pdf"]).toBe("check_rights");
    expect(status["Loose/handout.pdf"]).toBe("needs_node");
    // The first copy is kept; the second is marked as its duplicate.
    expect(status["Notes/Class 10/Mathematics/Compound Interest.pdf"]).toBe("ready");
    expect(status["Notes/Class 10/Mathematics/Copy/Compound Interest.pdf"]).toBe("duplicate");
    expect(rows.find((r) => r.status === "duplicate")?.notes).toContain("Compound Interest.pdf");
  });
});
