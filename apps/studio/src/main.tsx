import "@elearning/design/tokens.css";
import "@elearning/design/base.css";
import "katex/dist/katex.min.css";
import "@elearning/design/content.css";
import "./styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";
import { applyStoredTheme } from "./lib/theme.js";

applyStoredTheme();

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root not found");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
