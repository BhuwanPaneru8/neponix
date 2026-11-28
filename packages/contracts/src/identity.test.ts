import { describe, expect, it } from "vitest";
import { needsParentalConsent, RecordConsentRequest } from "./identity.js";

describe("identity consent helpers", () => {
  it("flags learners under 16 as requiring parental consent", () => {
    expect(needsParentalConsent(null, 2026)).toBe(false);
    expect(needsParentalConsent(2012, 2026)).toBe(true); // age 14
    expect(needsParentalConsent(2011, 2026)).toBe(true); // age 15
    expect(needsParentalConsent(2010, 2026)).toBe(false); // age 16
    expect(needsParentalConsent(2009, 2026)).toBe(false); // age 17
  });

  it("requires parental consent to be granted by a guardian", () => {
    const valid = RecordConsentRequest.parse({
      kind: "parental",
      version: "2026-v1",
      grantedBy: "guardian",
      birthYear: 2012,
    });
    expect(valid.grantedBy).toBe("guardian");

    expect(() =>
      RecordConsentRequest.parse({
        kind: "parental",
        version: "2026-v1",
        grantedBy: "self",
        birthYear: 2012,
      }),
    ).toThrow(/guardian/);
  });
});
