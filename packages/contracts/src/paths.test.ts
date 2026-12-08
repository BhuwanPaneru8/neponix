import { describe, expect, it } from "vitest";
import { chapterPath, filePath, idFromSegment, nodePath, slugify, subjectPath, topicPath } from "./paths.js";

const id = "3c7ed22a-fbc3-4320-8776-37a57e747394";

describe("readable addresses (D-137)", () => {
  it("turns titles into short, plain words", () => {
    expect(slugify("Problems with Three Sets")).toBe("problems-with-three-sets");
    expect(slugify("Area & Volume (Mensuration)")).toBe("area-and-volume-mensuration");
    expect(slugify("Physics (Class 12)")).toBe("physics-class-12");
    expect(slugify("Students' Café: Q1, Q3")).toBe("students-cafe-q1-q3");
    expect(slugify("तीन समूहका समस्या")).toBe("");
    expect(slugify("a ".repeat(60)).length).toBeLessThanOrEqual(70);
  });

  it("puts the words first and the id last, and finds the id again", () => {
    const n = { id, titleEn: "Problems with three sets", titleNe: "तीन समूहका समस्या" };
    expect(topicPath(n)).toBe(`/learn/problems-with-three-sets-${id}`);
    expect(chapterPath(n)).toBe(`/chapters/problems-with-three-sets-${id}`);
    expect(subjectPath(n)).toBe(`/subjects/problems-with-three-sets-${id}`);
    expect(nodePath({ ...n, kind: "unit" })).toBe(`/chapters/problems-with-three-sets-${id}`);
    expect(filePath({ itemId: id, title: "Sets: formula sheet" })).toBe(`/files/sets-formula-sheet-${id}`);
    // A Nepali-only title keeps the bare id.
    expect(topicPath({ id, titleEn: "", titleNe: "नमुना" })).toBe(`/learn/${id}`);
    expect(idFromSegment(`problems-with-three-sets-${id}`)).toBe(id);
    expect(idFromSegment(id.toUpperCase())).toBe(id);
    expect(idFromSegment("sets")).toBeNull();
    expect(idFromSegment(`x${id}`)).toBeNull();
  });
});
