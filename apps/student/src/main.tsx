import "@elearning/design/tokens.css";
import "@elearning/design/base.css";
import "@elearning/design/content.css";
// Headings: Mukta (Ek Type, SIL OFL), self-hosted, Latin only (21 KB). Nepali headings use the
// phone's own Devanagari font (Noto Sans Devanagari on Android) to save students' data (D-070).
import "@fontsource/mukta/latin-700.css";
import "./styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";
import { loadStrings } from "./lib/i18n.js";
import { getPrefs } from "./lib/prefs.js";

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root not found");

// English strings load on demand (D-082); fetch them before the first paint for English readers,
// so they never see Nepali flash first. Nepali, the default, is already here. (A promise, not a
// top-level await: that splits the first download into many small, heavier chunks.)
void loadStrings(getPrefs().locale)
  .catch(() => {
    // Offline before English was cached: Nepali stands in until it arrives.
  })
  .then(() => {
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });

// Installable app and offline copies of opened pages (D-050). Production only, so development
// always shows the latest code.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Not fatal: the app works without it, just not offline.
    });
  });
}
