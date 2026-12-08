import { describe, expect, it } from "vitest";
import { relativeDay } from "./dates.js";
import { PROVINCES } from "./districts.js";
import { formatNumber, translate } from "./i18n.js";
import { topicsInOrder } from "./outline.js";

describe("i18n", () => {
  it("formats Nepali content numbers in Nepali digits; the interface is English (D-130)", () => {
    expect(formatNumber(2078, "ne")).toBe("२०७८");
    expect(formatNumber(15, "en")).toBe("15");
    expect(translate("ne", "topicsDone", { done: 3, total: 12 })).toBe("3 of 12 topics done");
  });
});

describe("districts", () => {
  it("lists Nepal's 7 provinces and 77 districts with unique codes", () => {
    expect(PROVINCES).toHaveLength(7);
    const codes = PROVINCES.flatMap((p) => p.districts.map(([code]) => code));
    expect(codes).toHaveLength(77);
    expect(new Set(codes).size).toBe(77);
  });
});

describe("outline", () => {
  it("orders topics depth-first and keeps chapter-level leaves", () => {
    const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
    const leaf = (id: string, kind = "topic") => ({
      id,
      kind,
      code: id,
      titleNe: id,
      titleEn: id,
      counts: zero,
      children: [],
    });
    const subject = {
      ...leaf("s", "subject"),
      children: [{ ...leaf("c1", "chapter"), children: [leaf("t1"), leaf("t2")] }, leaf("c2", "chapter")],
    };
    expect(topicsInOrder([subject as never]).map((x) => x.topic.id)).toEqual(["t1", "t2", "c2"]);
  });
});

describe("relativeDay", () => {
  const now = new Date(2026, 10, 27, 10, 0);
  it("says today, yesterday and days ago in the learner's language", () => {
    expect(relativeDay(new Date(2026, 10, 27, 8).toISOString(), "ne", now)).toBe("आज");
    expect(relativeDay(new Date(2026, 10, 26, 23).toISOString(), "en", now)).toBe("Yesterday");
    expect(relativeDay(new Date(2026, 10, 24).toISOString(), "ne", now)).toBe("३ दिन अघि");
  });
});

describe("class page labels", () => {
  it("names the board syllabus plainly and hides Neponix's own version labels", async () => {
    const { syllabusLabel } = await import("./programs.js");
    expect(syllabusLabel("CDC-2078")).toBe("CDC 2078 syllabus");
    expect(syllabusLabel("CDC Basic 1–5 (2081)")).toBe("CDC 2081 syllabus");
    expect(syllabusLabel("Open-2082")).toBeNull();
  });

  it("orders classes the way students count: 10, 11, 12, then the other courses", async () => {
    const { mainClassesFirst } = await import("./programs.js");
    const codes = mainClassesFirst(
      ["english-communication", "neb-grade-12", "foundations-school", "see-grade-10", "neb-grade-11"].map(
        (code) => ({ code, nameEn: code }),
      ),
    ).map((p) => p.code);
    expect(codes).toEqual([
      "see-grade-10",
      "neb-grade-11",
      "neb-grade-12",
      "foundations-school",
      "english-communication",
    ]);
  });

  it("drops a file title's subject lead-in under a subject heading", async () => {
    const { withoutLeadIn } = await import("../components/FileRow.js");
    expect(withoutLeadIn("अनिवार्य गणित (Compulsory Mathematics): Model Paper 1")).toBe("Model Paper 1");
    expect(withoutLeadIn("अनिवार्य नेपाली: नमुना प्रश्नपत्र १, उत्तरसहित")).toBe("नमुना प्रश्नपत्र १, उत्तरसहित");
    expect(withoutLeadIn("Compulsory English: model paper 2")).toBe("Model paper 2");
    expect(withoutLeadIn("Model Paper 3")).toBe("Model Paper 3");
  });
});
