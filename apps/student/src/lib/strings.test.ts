import { describe, expect, it } from "vitest";
import { en } from "./strings/en.js";

describe("interface strings (D-130: English only)", () => {
  it("has no empty string and no placeholder left unnamed", () => {
    for (const [key, text] of Object.entries(en)) {
      expect(text.trim(), key).not.toBe("");
      expect(text, key).not.toMatch(/\{\s*\}/);
    }
  });
});
