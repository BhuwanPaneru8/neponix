import { describe, expect, it } from "vitest";
import { imageSrcSet } from "./media.js";
import { ContributionQuery, periodBounds } from "./reports.js";

describe("image srcset", () => {
  const id = "0190d6c4-1d1f-7000-8000-000000000001";
  it("lists every width when the original is large or unknown", () => {
    expect(imageSrcSet(id)).toBe(
      `/v1/media/images/${id}/480.webp 480w, /v1/media/images/${id}/960.webp 960w, /v1/media/images/${id}/1440.webp 1440w`,
    );
  });
  it("never claims a width larger than the original", () => {
    expect(imageSrcSet(id, 600)).toBe(
      `/v1/media/images/${id}/480.webp 480w, /v1/media/images/${id}/960.webp 600w`,
    );
  });
});

describe("contribution periods", () => {
  it("covers whole Nepal days, end inclusive", () => {
    const { start, end } = periodBounds({ from: "2026-11-01", to: "2026-11-30" });
    expect(start.toISOString()).toBe("2026-10-31T18:15:00.000Z");
    expect(end.toISOString()).toBe("2026-11-30T18:15:00.000Z");
  });
  it("refuses reversed or over-long periods", () => {
    expect(ContributionQuery.safeParse({ from: "2026-11-02", to: "2026-11-01" }).success).toBe(false);
    expect(ContributionQuery.safeParse({ from: "2025-01-01", to: "2026-11-01" }).success).toBe(false);
    expect(ContributionQuery.safeParse({ from: "2026-01-01", to: "2026-12-31" }).success).toBe(true);
  });
});
