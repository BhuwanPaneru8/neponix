import { registerStrings } from "../i18n.js";
import { enPages } from "./en-pages.js";

/**
 * Makes the on-demand screens' strings available (D-139). Imported by every screen and component
 * outside the first download; the first import registers them, the rest do nothing.
 */
registerStrings(enPages);
