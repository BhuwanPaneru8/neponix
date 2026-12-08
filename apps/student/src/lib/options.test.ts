import { describe, expect, it } from "vitest";
import { fairOrder, refersToOthers } from "./options.js";

const opt = (id: string, text: string) => ({ id, en: [{ t: "text" as const, v: text }] });
const four = [opt("a", "4"), opt("b", "5"), opt("c", "6"), opt("d", "7")];

describe("fairOrder", () => {
  it("keeps every option and is stable for the same seed", () => {
    const once = fairOrder(four, "session-1:q1");
    expect(once.map((o) => o.id).sort()).toEqual(["a", "b", "c", "d"]);
    expect(fairOrder(four, "session-1:q1")).toEqual(once);
  });

  it("spreads the first option across every position", () => {
    const seen = new Map<string, number>();
    for (let i = 0; i < 4000; i++) {
      const slot = fairOrder(four, `s${i}:q`).findIndex((o) => o.id === "a");
      seen.set(String(slot), (seen.get(String(slot)) ?? 0) + 1);
    }
    expect([...seen.keys()].sort()).toEqual(["0", "1", "2", "3"]);
    for (const count of seen.values()) expect(count).toBeGreaterThan(800);
  });

  it("keeps the author's order when an option points at the others", () => {
    expect(fairOrder([...four.slice(0, 3), opt("d", "All of the above")], "x")).toEqual([
      ...four.slice(0, 3),
      opt("d", "All of the above"),
    ]);
    expect(refersToOthers(opt("d", "Both A and B"))).toBe(true);
    expect(refersToOthers({ id: "d", ne: [{ t: "text", v: "माथिका सबै" }] })).toBe(true);
    expect(refersToOthers(opt("a", "Photosynthesis"))).toBe(false);
  });

  it("leaves missing or single options alone", () => {
    expect(fairOrder(undefined, "x")).toEqual([]);
    expect(fairOrder([opt("a", "x")], "x")).toEqual([opt("a", "x")]);
  });
});
