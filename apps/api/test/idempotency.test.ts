import { describe, expect, it } from "vitest";
import { hashRequestBody, validateIdempotencyKey } from "../src/lib/idempotency.js";

describe("idempotency helpers", () => {
  it("accepts non-whitespace ASCII keys of 8–128 characters and rejects malformed ones", () => {
    expect(validateIdempotencyKey("0190d6c4-1d1f-7000-8000-000000000001")).toBe(
      "0190d6c4-1d1f-7000-8000-000000000001",
    );
    expect(validateIdempotencyKey("  key-with-padding-123  ")).toBe("key-with-padding-123");
    expect(validateIdempotencyKey("short")).toBeNull();
    expect(validateIdempotencyKey("has space inside")).toBeNull();
    expect(validateIdempotencyKey("x".repeat(129))).toBeNull();
  });

  it("hashes request payloads deterministically and distinguishes different bodies", () => {
    const a1 = hashRequestBody({ versionId: "v1", answer: { type: "mcq", choice: "a" } });
    const a2 = hashRequestBody({ versionId: "v1", answer: { type: "mcq", choice: "a" } });
    const b = hashRequestBody({ versionId: "v1", answer: { type: "mcq", choice: "b" } });
    expect(a1).toBe(a2);
    expect(a1).not.toBe(b);
    expect(hashRequestBody(undefined)).toBe(hashRequestBody(null));
  });
});
