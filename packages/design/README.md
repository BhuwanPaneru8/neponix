# @elearning/design

The design foundation shared by the student app and the Studio (D-040).

| File | What it holds |
|---|---|
| `tokens.css` | Colour scales, semantic colours (light and dark), type scale, spacing, radii, shadows, motion. **Every colour, size and duration in the apps comes from here.** |
| `base.css` | Reset, document typography (Nepali-aware line heights), focus rings, reduced motion. |
| `content.css` | Styles for lesson and question content rendered by `@elearning/renderer`. The Studio preview and the student app use this same file, so authors see exactly what students see. |

Import order: `tokens.css`, then `base.css`, then `content.css`, then app styles.

**Rules**

- Use semantic tokens (`--color-text-muted`), not scale steps (`--gray-500`), in app code.
- Text must meet WCAG 2.2 AA contrast in both themes. The semantic pairs here are chosen to.
- Use the system font stack. It costs no download on low-end phones, and Android ships Noto Sans Devanagari.
- Dark mode follows the device setting unless the app sets `data-theme="light"` or `"dark"` on `<html>`.
