import { describe, expect, it } from "vitest";
import { matchScore, normalise } from "./search.js";

describe("search matching (D-067, D-085)", () => {
  it("normalises case, spaces, accents and Nepali digits", () => {
    expect(normalise("  Venn   Diagrams ")).toBe("venn diagrams");
    expect(normalise("मोडेल प्रश्न २०८१")).toBe("मोडेल प्रश्न 2081");
    expect(normalise("Café")).toBe("cafe");
  });

  it("ranks title starts above word starts above scattered words", () => {
    expect(matchScore("venn", ["Venn diagrams"])).toBe(3);
    expect(matchScore("diagram", ["Venn diagrams"])).toBe(2);
    expect(matchScore("diagrams venn", ["Venn diagrams"])).toBe(1);
    expect(matchScore("algebra", ["Venn diagrams"])).toBe(0);
    expect(matchScore("   ", ["Venn diagrams"])).toBe(0);
  });

  it("lets the place and type help a query find a file", () => {
    const title = ["Formula sheet"];
    const context = ["Sets", "समूह", "Compulsory Mathematics", "SEE Grade 10"];
    expect(matchScore("sets formula", title, context)).toBe(1);
    expect(matchScore("sets formula", title)).toBe(0);
  });

  it("ignores filler words and an optional plural s", () => {
    const context = ["Model question paper", "Compulsory Mathematics", "SEE Grade 10"];
    expect(matchScore("class 10 maths model question pdf", ["SEE 2081"], context)).toBe(1);
    expect(matchScore("२०८१ model questions", ["SEE 2081"], context)).toBe(1);
    expect(matchScore("pdf", ["SEE 2081"], context)).toBe(0);
  });
});
