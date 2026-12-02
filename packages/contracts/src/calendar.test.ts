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

  it("rolls across 29-day and 32-day BS month boundaries and 365/366-day Chaitra year ends", () => {
    // 2081-01-01 = 2024-04-13. Baisakh(31) + Jestha(32) in 2081 => Jestha 32 = day offset 62 = 2024-06-14
    expect(gregorianToBs(new Date("2024-06-14T06:00:00.000Z"))).toEqual({ year: 2081, month: 2, day: 32 });
    expect(gregorianToBs(new Date("2024-06-15T06:00:00.000Z"))).toEqual({ year: 2081, month: 3, day: 1 });

    // BS 2081 Falgun has 29 days, Chaitra has 31 (total 366 days ending 2025-04-13 -> 2082-01-01 = 2025-04-14)
    expect(gregorianToBs(new Date("2025-03-13T06:00:00.000Z"))).toEqual({ year: 2081, month: 11, day: 29 });
    expect(gregorianToBs(new Date("2025-03-14T06:00:00.000Z"))).toEqual({ year: 2081, month: 12, day: 1 });
    expect(gregorianToBs(new Date("2025-04-13T06:00:00.000Z"))).toEqual({ year: 2081, month: 12, day: 31 });
    expect(gregorianToBs(new Date("2025-04-14T06:00:00.000Z"))).toEqual({ year: 2082, month: 1, day: 1 });

    // BS 2080 Chaitra has 30 days (365-day year ending 2024-04-12 -> 2081-01-01 = 2024-04-13)
    expect(gregorianToBs(new Date("2024-04-12T06:00:00.000Z"))).toEqual({ year: 2080, month: 12, day: 30 });
    expect(gregorianToBs(new Date("2024-04-13T06:00:00.000Z"))).toEqual({ year: 2081, month: 1, day: 1 });
  });

  it("returns null and falls back to ISO date for out-of-range dates", () => {
    expect(gregorianToBs(new Date("2017-01-01T06:00:00.000Z"))).toBeNull();
    expect(gregorianToBs(new Date("2031-01-01T06:00:00.000Z"))).toBeNull();
    expect(formatBsDate(new Date("2017-01-01T06:00:00.000Z"), "en")).toBe("2017-01-01");
    expect(formatBsDate(new Date("2031-01-01T06:00:00.000Z"), "ne")).toBe("2031-01-01");
  });
});
