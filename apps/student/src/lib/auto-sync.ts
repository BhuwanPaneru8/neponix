import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { subscribePractice } from "./practice.js";
import { subscribePrefs } from "./prefs.js";

/** Wait this long after the last change, so one practice session becomes one sync. */
const CHANGE_DELAY_MS = 4000;
/** Coming back to the app syncs again only if the last sync is older than this. */
const RESUME_AFTER_MS = 60_000;

/**
 * Background sync for signed-in learners (D-081): on opening the app, a few seconds after
 * practice, progress or saved items change, when the connection returns and when the app comes
 * back to the foreground. Failures are silent and retried on the next trigger; "Sync now" in Me
 * stays for when a learner wants to be sure.
 */
export function useAutoSync(signedIn: boolean): void {
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!signedIn) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let running = false;
    let lastRun = 0;
    let stopped = false;

    const run = async () => {
      if (running || stopped || (typeof navigator !== "undefined" && !navigator.onLine)) return;
      running = true;
      try {
        // Loaded on first use, so the sync code stays out of the first download.
        const { syncNow } = await import("./sync.js");
        await syncNow();
        // Teachers' assignments show as done from synced sessions.
        await queryClient.invalidateQueries({ queryKey: ["classrooms"] });
      } catch {
        // Offline, signed out elsewhere or consent pending: try again on the next trigger.
      } finally {
        running = false;
        lastRun = Date.now();
      }
    };
    const schedule = (delay: number) => {
      clearTimeout(timer);
      timer = setTimeout(() => void run(), delay);
    };
    // Changes made by sync itself (merging server state) must not start another sync.
    const onChange = () => {
      if (!running) schedule(CHANGE_DELAY_MS);
    };
    const onOnline = () => schedule(500);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - lastRun > RESUME_AFTER_MS) schedule(500);
    };

    schedule(1000);
    const offPractice = subscribePractice(onChange);
    const offPrefs = subscribePrefs(onChange);
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      clearTimeout(timer);
      offPractice();
      offPrefs();
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [signedIn, queryClient]);
}
