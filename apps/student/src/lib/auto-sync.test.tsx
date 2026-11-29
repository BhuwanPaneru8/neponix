import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const syncNow = vi.fn();
vi.mock("./sync.js", () => ({ syncNow: () => syncNow() }));

const { useAutoSync } = await import("./auto-sync.js");
const { toggleTopicDone, reloadPrefs } = await import("./prefs.js");

function Probe({ signedIn }: { signedIn: boolean }) {
  useAutoSync(signedIn);
  return null;
}
const mount = (signedIn: boolean) =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <Probe signedIn={signedIn} />
    </QueryClientProvider>,
  );

describe("background sync (D-081)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    reloadPrefs();
    syncNow.mockReset().mockResolvedValue({});
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("does nothing for visitors who are not signed in", async () => {
    mount(false);
    await act(() => vi.advanceTimersByTimeAsync(10_000));
    toggleTopicDone("t1", true);
    await act(() => vi.advanceTimersByTimeAsync(10_000));
    expect(syncNow).not.toHaveBeenCalled();
  });

  it("syncs on opening, then once a few seconds after a burst of changes", async () => {
    mount(true);
    await act(() => vi.advanceTimersByTimeAsync(1_100));
    expect(syncNow).toHaveBeenCalledTimes(1);
    // Three quick changes become one sync.
    toggleTopicDone("t1", true);
    toggleTopicDone("t2", true);
    toggleTopicDone("t3", true);
    await act(() => vi.advanceTimersByTimeAsync(3_000));
    expect(syncNow).toHaveBeenCalledTimes(1);
    await act(() => vi.advanceTimersByTimeAsync(1_500));
    expect(syncNow).toHaveBeenCalledTimes(2);
  });

  it("does not start another sync from the changes a sync makes", async () => {
    syncNow.mockImplementation(async () => {
      // Merging server state changes local stores while the sync runs.
      toggleTopicDone("from-server", true);
      return {};
    });
    mount(true);
    await act(() => vi.advanceTimersByTimeAsync(20_000));
    expect(syncNow).toHaveBeenCalledTimes(1);
  });

  it("syncs again when the connection comes back, and keeps quiet after a failure", async () => {
    syncNow.mockRejectedValueOnce(new Error("offline"));
    mount(true);
    await act(() => vi.advanceTimersByTimeAsync(1_100));
    expect(syncNow).toHaveBeenCalledTimes(1);
    await act(async () => {
      window.dispatchEvent(new Event("online"));
      await vi.advanceTimersByTimeAsync(600);
    });
    expect(syncNow).toHaveBeenCalledTimes(2);
  });
});
