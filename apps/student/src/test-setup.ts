// Tests render in both languages; load English up front as the app does for English readers (D-082).
import { loadStrings } from "./lib/i18n.js";

await loadStrings("en");
