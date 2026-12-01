import { describe, expect, it } from "vitest";
import { formatBsDate, formatBsDateTime, gregorianToBs } from "./calendar.js";

describe("Bikram Sambat calendar utility", () => {
  it("maps known Nepal New Year (Baisakh 1) dates accurately in NST", () => {
    expect(gregorianToBs(new Date("2023-04-14T06:00:00.000Z"))).toEqual({
      year: 2080,
      month: 1,
      day: 1,
    });
    expect(gregorianToBs(new Date("2024-04-13T06:00:00.000Z"))).toEqual({
      year: 2081,
      month: 1,
      day: 1,
    });
    expect(gregorianToBs(new Date("2025-04-14T06:00:00.000Z"))).toEqual({
      year: 2082,
      month: 1,
      day: 1,
    });
    expect(gregorianToBs(new Date("2026-04-14T06:00:00.000Z"))).toEqual({
      year: 2083,
      month: 1,
      day: 1,
    });
    expect(gregorianToBs(new Date("2027-04-14T06:00:00.000Z"))).toEqual({
      year: 2084,
      month: 1,
      day: 1,
    });
  });

  it("accounts for UTC+05:45 Nepal time around midnight", () => {
    // 2026-04-13T18:30:00Z is 2026-04-14 00:15 in Nepal (Baisakh 1, 2083).
    expect(gregorianToBs(new Date("2026-04-13T18:30:00.000Z"))).toEqual({
      year: 2083,
      month: 1,
      day: 1,
    });
  });

  it("formats Bikram Sambat dates in Nepali Devanagari and English", () => {
    const newYear2083 = new Date("2026-04-14T06:00:00.000Z");
    expect(formatBsDate(newYear2083, "ne")).toBe("१ बैशाख २०८३");
    expect(formatBsDate(newYear2083, "en")).toBe("1 Baisakh 2083");
  });

  it("formats Bikram Sambat date-times in Nepal time (UTC+05:45) across midnight", () => {
    // 2026-04-13T18:30:00Z is 2026-04-14 00:15 NST -> 1 Baisakh 2083, 00:15
    const justAfterMidnightNst = new Date("2026-04-13T18:30:00.000Z");
    expect(formatBsDateTime(justAfterMidnightNst, "ne")).toBe("१ बैशाख २०८३, ००:१५");
    expect(formatBsDateTime(justAfterMidnightNst, "en")).toBe("1 Baisakh 2083, 00:15");
    expect(formatBsDateTime(new Date("invalid"), "en")).toBe("");
  });
});
