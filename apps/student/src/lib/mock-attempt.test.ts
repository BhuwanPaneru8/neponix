import { beforeEach, describe, expect, it } from "vitest";
import {
  clearMockAttempt,
  loadMockAttempt,
  type MockAttempt,
  saveMockAttempt,
  secondsLeft,
} from "./mock-attempt.js";

const attempt = (overrides: Partial<MockAttempt> = {}): MockAttempt => ({
  mockId: "m1",
  sessionId: "s1",
  startedAt: "2026-11-30T08:00:00.000Z",
  endsAt: "2026-11-30T09:00:00.000Z",
  index: 1,
  mcqChoices: { v1: "a" },
  textInputs: {},
  writtenDone: {},
  ...overrides,
});

describe("saved mock attempts", () => {
  beforeEach(() => localStorage.clear());

  it("keeps one attempt per paper and clears it", () => {
    saveMockAttempt(attempt());
    saveMockAttempt(attempt({ mockId: "m2" }));
    const at = Date.parse("2026-11-30T08:30:00.000Z");
    expect(loadMockAttempt("m1", at)?.mcqChoices).toEqual({ v1: "a" });
    clearMockAttempt("m1");
    expect(loadMockAttempt("m1", at)).toBeNull();
    expect(loadMockAttempt("m2", at)).not.toBeNull();
  });

  it("drops an attempt a day after its time ran out, and survives broken storage", () => {
    saveMockAttempt(attempt());
    expect(loadMockAttempt("m1", Date.parse("2026-12-01T09:00:01.000Z"))).toBeNull();
    localStorage.setItem("learn.mock-attempts.v1", "{not json");
    expect(loadMockAttempt("m1")).toBeNull();
  });

  it("counts time left from the clock, never below zero", () => {
    const end = "2026-11-30T09:00:00.000Z";
    expect(secondsLeft(end, Date.parse("2026-11-30T08:59:58.500Z"))).toBe(2);
    expect(secondsLeft(end, Date.parse("2026-11-30T09:05:00.000Z"))).toBe(0);
  });
});
