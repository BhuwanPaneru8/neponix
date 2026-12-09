import { bsToGregorian } from "@elearning/contracts/calendar";
import { describe, expect, it } from "vitest";
import { NEPAL_EXAMS, resolveAllExams, resolveUpcomingExam } from "./exams-calendar.js";

describe("Nepal exam calendar & countdowns", () => {
  it("resolves an upcoming exam in the current BS year before its date passes", () => {
    const see = NEPAL_EXAMS.find((e) => e.id === "see");
    expect(see).toBeDefined();
    // 2083 Mangsir 24 (2026-12-09 AD): SEE in Chaitra 2083 (2083-12-15) is still ahead in 2083.
    const now = new Date("2026-12-09T06:00:00.000Z");
    const resolved = resolveUpcomingExam(see as NonNullable<typeof see>, now);
    expect(resolved.bsDate).toEqual({ year: 2083, month: 12, day: 15 });
    expect(resolved.adDateIso).toBe(
      bsToGregorian({ year: 2083, month: 12, day: 15 })?.toISOString().slice(0, 10),
    );
    expect(resolved.daysRemaining).toBeGreaterThan(80);
  });

  it("rolls past exams forward to the next Bikram Sambat year", () => {
    const neb12 = NEPAL_EXAMS.find((e) => e.id === "neb12");
    expect(neb12).toBeDefined();
    // 2083 Mangsir 24 (2026-12-09 AD): Baisakh 14, 2083 has already passed, so next is Baisakh 14, 2084.
    const now = new Date("2026-12-09T06:00:00.000Z");
    const resolved = resolveUpcomingExam(neb12 as NonNullable<typeof neb12>, now);
    expect(resolved.bsDate).toEqual({ year: 2084, month: 1, day: 14 });
    expect(resolved.bsLabelEn).toBe("14 Baisakh 2084");
    expect(resolved.daysRemaining).toBeGreaterThan(100);
  });

  it("returns 0 days remaining on the exact exam date and sorts all exams ascending", () => {
    const ioe = NEPAL_EXAMS.find((e) => e.id === "ioe");
    expect(ioe).toBeDefined();
    const onIoeDay = bsToGregorian({ year: 2083, month: 5, day: 10 }) as Date;
    const resolvedIoe = resolveUpcomingExam(ioe as NonNullable<typeof ioe>, onIoeDay);
    expect(resolvedIoe.daysRemaining).toBe(0);

    const all = resolveAllExams(new Date("2026-12-09T06:00:00.000Z"));
    expect(all).toHaveLength(NEPAL_EXAMS.length);
    for (let i = 1; i < all.length; i += 1) {
      expect((all[i] as (typeof all)[number]).daysRemaining).toBeGreaterThanOrEqual(
        (all[i - 1] as (typeof all)[number]).daysRemaining,
      );
    }
  });
});
