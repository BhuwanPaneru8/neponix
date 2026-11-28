import { describe, expect, it } from "vitest";
import { computeWeakEtag, matchesIfNoneMatch } from "../src/lib/http-cache.js";

describe("http-cache", () => {
  it("computes deterministic weak ETags for payloads", () => {
    const tag1 = computeWeakEtag('{"ok":true}');
    const tag2 = computeWeakEtag('{"ok":true}');
    const other = computeWeakEtag('{"ok":false}');

    expect(tag1).toMatch(/^W\/"[A-Za-z0-9_-]{27}"$/);
    expect(tag1).toBe(tag2);
    expect(tag1).not.toBe(other);
  });

  it("matches If-None-Match headers per RFC weak comparison", () => {
    const etag = computeWeakEtag("hello");
    const strong = etag.replace(/^W\//, "");

    expect(matchesIfNoneMatch(undefined, etag)).toBe(false);
    expect(matchesIfNoneMatch("", etag)).toBe(false);
    expect(matchesIfNoneMatch(etag, etag)).toBe(true);
    expect(matchesIfNoneMatch(strong, etag)).toBe(true);
    expect(matchesIfNoneMatch("*", etag)).toBe(true);
    expect(matchesIfNoneMatch(`"other", ${etag}, "another"`, etag)).toBe(true);
    expect(matchesIfNoneMatch('"other", W/"different"', etag)).toBe(false);
  });
});
