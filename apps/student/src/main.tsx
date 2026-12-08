import "@elearning/design/tokens.css";
import "@elearning/design/base.css";
import "@elearning/design/content.css";
// Interface: Inter (Rasmus Andersson, SIL OFL), self-hosted, Latin only, three weights (D-130).
// Nepali text uses the phone's own Devanagari font (Noto Sans Devanagari on Android) to save data.
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "./styles.css";
import "./site.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root not found");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Installable app and offline copies of opened pages (D-050). Production only, so development
// always shows the latest code.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Not fatal: the app works without it, just not offline.
    });
  });
}
