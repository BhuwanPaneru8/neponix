import { describe, expect, it } from "vitest";
import { en } from "./strings/en.js";
import { ne } from "./strings/ne.js";

describe("interface strings (D-082)", () => {
  it("has every string in both languages, with the same placeholders", () => {
    expect(Object.keys(ne).sort()).toEqual(Object.keys(en).sort());
    const holes = (s: string) => (s.match(/\{[a-z]+\}/gi) ?? []).sort();
    for (const key of Object.keys(en) as (keyof typeof en)[]) {
      expect(holes(ne[key]), key).toEqual(holes(en[key]));
      expect(ne[key].trim(), key).not.toBe("");
    }
  });
});
