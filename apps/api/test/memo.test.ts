import { afterEach, describe, expect, it, vi } from "vitest";
import { memoize } from "../src/lib/memo.js";

describe("memoize (D-159)", () => {
  afterEach(() => vi.useRealTimers());

  it("shares one computation between concurrent callers and keeps it for its lifetime", async () => {
    vi.useFakeTimers();
    let calls = 0;
    const get = memoize(60_000, async (k: string) => {
      calls += 1;
      return `${k}:${calls}`;
    });
    const [a, b] = await Promise.all([get("x"), get("x")]);
    expect([a, b, calls]).toEqual(["x:1", "x:1", 1]);
    vi.advanceTimersByTime(59_000);
    expect(await get("x")).toBe("x:1");
    vi.advanceTimersByTime(2_000);
    expect(await get("x")).toBe("x:2");
    expect(await get("y")).toBe("y:3");
  });

  it("never keeps a failure", async () => {
    let fail = true;
    const get = memoize(60_000, async () => {
      if (fail) throw new Error("db down");
      return "ok";
    });
    await expect(get(undefined)).rejects.toThrow("db down");
    fail = false;
    expect(await get(undefined)).toBe("ok");
  });

  it("drops the oldest key beyond its size limit, and clears on demand", async () => {
    let calls = 0;
    const get = memoize(
      60_000,
      async (k: number) => {
        calls += 1;
        return k;
      },
      2,
    );
    await get(1);
    await get(2);
    await get(3);
    await get(1); // recomputed: 1 was dropped
    expect(calls).toBe(4);
    get.clear();
    await get(3);
    expect(calls).toBe(5);
  });
});
