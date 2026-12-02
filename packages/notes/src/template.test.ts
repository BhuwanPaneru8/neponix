import { describe, expect, it } from "vitest";
import { chapterLabel } from "./template.js";

describe("chapter label on the page", () => {
  it("uses the source's own word for the chapter", () => {
    expect(chapterLabel({ chapter: "Chapter 4", number: "4", language: "en" })).toBe("Chapter 4");
    expect(chapterLabel({ chapter: "Unit 9", number: "9", language: "en" })).toBe("Unit 9");
    expect(chapterLabel({ chapter: "Grammar 1", number: "1", language: "en" })).toBe("Grammar 1");
  });

  it("says पाठ on Nepali pages, and falls back to the chapter text without a number", () => {
    expect(chapterLabel({ chapter: "Unit 9", number: "9", language: "ne" })).toBe("पाठ 9");
    expect(chapterLabel({ chapter: "Revision", number: "", language: "en" })).toBe("Revision");
  });

  it("keeps a chapter word written in Nepali on Nepali pages", () => {
    expect(chapterLabel({ chapter: "एकाइ ५", number: "5", language: "ne" })).toBe("एकाइ ५");
  });
});
