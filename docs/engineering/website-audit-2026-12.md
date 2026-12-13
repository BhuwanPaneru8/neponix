# Website audit, December 2026

**Date:** 2026-12-10
**Scope:** the public website at https://neponix.com (`apps/student`) and the API's public and SEO routes (`apps/api`). The native app is out of scope.
**Method:**
- The live site was checked in a phone viewport (375 × 812, light and dark) and in the browser pane's own width.
- Headers, status codes, sitemaps and server-rendered HTML were fetched with `curl`.
- Lesson pages from the topic sitemap were scanned for raw markup.
- A local production build was measured (`vite build`, `scripts/check-bundle.mjs`), and the code was read.
- The live server runs commit `6c30404`. Fixes below are in the working tree and reach the site with the next deploy.

**Status key:**
- **Fixed:** changed, tested, and recorded in the decision log.
- **Deferred:** not changed now, with the reason given.

Findings are ranked by impact on a new visitor on a cheap Android phone and paid mobile data, the SEE-season marketing audience.

## Summary

| # | Finding | Area | Impact | Status |
|---|---|---|---|---|
| 1 | Raw `**bold**` and `{{term\|gloss}}` markup shown in lessons and search snippets | Content, SEO | High | Fixed (D-153) |
| 2 | Home downloads all nine class outlines (about 113 KB gzipped) on a first visit | Performance | High | Fixed (D-154) |
| 3 | Service worker downloads about 770 KB more right after a first visit | Performance, data cost | High | Fixed (D-156) |
| 4 | Service worker never refreshes its file list after a deploy; old files pile up | Reliability, storage | High | Fixed (D-156) |
| 5 | Four Inter font files (97 KB), found late | Performance | Medium-high | Fixed (D-155) |
| 6 | Sign-in "Password" label names the "Forgot password?" button, not the field | Accessibility (WCAG 1.3.1, 4.1.2) | Medium-high | Fixed (D-158) |
| 7 | No Brotli; static files compressed on every request | Performance | Medium | Fixed (D-157) |
| 8 | PDF reader shows blank white sheets until pdf.js draws page 1 | UX on weak networks | Medium | Fixed (D-158) |
| 9 | Chapter descriptions say "1 practice questions" | SEO, copy | Medium | Fixed (D-158) |
| 10 | Icons, screenshots and share image sent without `Cache-Control` | Performance | Low-medium | Fixed (D-157) |
| 11 | Sign-in and other private pages keep the generic site title in the tab | UX, accessibility (WCAG 2.4.2) | Low-medium | Fixed (D-158) |
| 12 | "Save offline" button misaligned beside Save and Share on chapter pages | Visual polish | Low | Fixed (D-158) |
| 13 | `Cache-Control` sent twice on `/` | Hygiene | Low | Fixed (D-157) |
| 14 | "About Neponix · Neponix" page title | SEO polish | Low | Fixed (D-158) |
| 15 | Unused `@fontsource/mukta` dependency; stale "three weights" comment | Maintainability | Low | Fixed (D-155) |
| 16 | `npm run check` failed on the branch: QR-code SVGs in `docs/marketing/print/` had no title | Tooling, accessibility | Low | Fixed |
| 17 | End-to-end suite stale since D-130: all 10 tests failed, so the axe and offline checks guarded nothing | Quality, accessibility | High | Fixed |
| 17a | Wide formulas scroll sideways but cannot be reached by keyboard; their inner KaTeX element scrolled too | Accessibility (WCAG 2.1.1) | Medium | Fixed (D-158) |
| 17b | "Report a mistake" on note cards: 4.26:1 contrast in dark mode | Accessibility (WCAG 1.4.3) | Medium | Fixed (D-158) |
| 17c | GPA calculator's grading table scrolls sideways but cannot be reached by keyboard | Accessibility (WCAG 2.1.1) | Medium | Fixed (D-158) |
| 18 | Home's weekly goal says "1 topics" | Copy | Low | Fixed (D-158) |
| 19 | Sign-up's "Check your email" step titled "Sign in" in the tab | UX | Low | Fixed (D-158) |
| 19a | `/v1/model-papers` at p50 4.2 s under 150 visitors: rebuilt from the database on every request | Performance, capacity | High | Fixed (D-159) |
| 19b | Privacy page out of date with the site (mobile number, Google, processors, cookies, section names, contact, date) | Privacy, trust | Medium-high | Fixed (D-160, SR-18) |
| 19c | Server logs hold IP addresses and had no size limit | Privacy, operations | Medium | Fixed (D-160) |
| 20 | Initial JavaScript at 140 KB gzip, close to the 150 KB budget | Performance | Watch | Deferred |
| 21 | `/classes/x/` (trailing slash) answers 200 instead of redirecting | SEO | Low | Deferred |
| 22 | Class page repeats "Learn topic by topic" (overview card, then section) | Visual polish | Low | Deferred |
| 23 | `Exams.tsx` lazy route is also imported statically (build warning) | Hygiene | Low | Deferred |
| 24 | `access-control-allow-credentials: true` on every response | Hygiene | Low | Deferred |
| 25 | Lab Core Web Vitals not measured on a throttled real device | Measurement gap | — | Deferred |

## Findings

### 1. Raw markup in lessons (fixed, D-153)
50 of the first 60 lessons in `sitemap-topics.xml` contain literal markup in their served HTML. In the Venn diagrams lesson the first sentence reads:

> In a {{Venn Diagram|भेन-चित्र}}, a rectangle represents…

Bold phrases also appear as `**सामान्य स्वस्थ तौल**`. The same text reached Google: the lesson's meta description starts with the `{{…}}` markup.

- **Cause:** the curriculum sources use `**…**` 19,426 times across 77 files, and `{{term|gloss}}` 157 times. `parseInlineText` only understood `$maths$`.
- **Fix:** the shared text layer turns both forms into formatting, at authoring time and at display time. Already-published lessons are therefore fixed without republishing.
- **Tests:** `packages/contracts/src/text.test.ts`, `packages/renderer/src/renderer.test.tsx`, `apps/api/test/seo-html.test.ts`.

### 2. Home downloads every class outline (fixed, D-154)
Home called `useAllOutlines()`, which fetched nine `/v1/curricula/:id/outline` responses. Their gzipped sizes were 33.7, 19.6, 20.8, 5.8, 6.2, 3.9, 5.9, 10.9 and 5.8 KB, about 113 KB in total, just to show subject names and counts. It also fetched the default class outline for a "today" plan that visitors never see.

**Fix:**
- New `GET /v1/catalog/subjects` returns subject summaries for every class in one small, ETag-cached response.
- The today plan loads only for learners who have started.

**Tests:** `apps/api/test/learn.test.ts`, and `apps/student/src/App.test.tsx`, which asserts that Home requests no outline.

### 3–4. Service worker precache (fixed, D-156)
**Before:**
- Install fetched every built file: 88 URLs, about 1.9 MB raw and about 770 KB on the wire. That covered all routes, the PDF reader (pdf.js, 444 KB raw) and 20 KaTeX fonts, on the visitor's first page view.
- `sw.js` never changed between builds, so browsers never reinstalled it. Its precache list stayed frozen at the first install, and hashed files from old builds were never deleted.

**After:**
- Install caches only `core`: the shell plus what `index.html` loads, which the visit already downloaded.
- "Save offline" on a chapter asks the worker for `full` and waits until it is done.
- Each build stamps a version into `sw.js`, so every deploy installs a new worker. Its activation deletes hashed assets that are no longer in `full`.

**Tests:** `apps/student/src/lib/offline-packs.test.ts`. The offline end-to-end tests (D-050, M5) still apply.

### 5. Fonts (fixed, D-155)
**Before:** four static Inter files (400, 500, 600 and 700; 23.7–24.5 KB each, 97 KB in total). The browser only discovered them after downloading and parsing the stylesheet.

**After:** one Latin variable file (48 KB), declared in `src/fonts.css` and preloaded from `index.html`. Nepali text still uses the phone's own Devanagari font.

### 6. Sign-in password label (fixed, D-158)
`Field` wrapped the label text, the "Forgot password?" button and the input in one `<label>`. A label names its first labelable descendant, so the button took the name "Password" and the password input had no accessible name. The link now sits outside the label.

**Test:** `apps/student/src/Profile.test.tsx`; it failed before the fix.

### 7. Compression (fixed, D-157)
Caddy compressed on the fly with gzip or zstd at default levels. The web image now writes Brotli (quality 11) and gzip copies at build time, and Caddy serves them with `precompressed br gzip`.
- Main script: 72.5 KB Brotli against 83.5 KB gzip-9.
- Saves about 15% on every script and stylesheet, and server CPU on each request.

### 8. PDF reader on slow networks (fixed, D-158)
The reader opened onto white placeholder sheets until pdf.js (about 130 KB gzip) and the PDF had both loaded. The file's 640 px preview image, which the file page has usually already fetched, now sits under page 1's canvas until the page is drawn. The page list also reports `aria-busy` while loading.

### 9. "1 practice questions" (fixed, D-158)
The SEO chapter description built its count with a fixed plural, in `apps/api/src/modules/seo/pages.ts`. It is now singular for one question.

**Test:** an assertion in `apps/api/test/seo-pages.test.ts`.

### 10, 13. Cache headers (fixed, D-157)
**Before:**
- `/icons/*`, `/showcase/*`, `/favicon.*` and `/og-image.png` had no `Cache-Control`, so phones revalidated them by heuristic.
- `/` carried `cache-control: no-cache` twice: once from Caddy's `@fresh` matcher and once from the API that renders it.

**After:**
- The static files get a one-day `Cache-Control`.
- `/` was dropped from Caddy's `no-cache` list, so the header appears once.
- `/sw-precache.json` is now always revalidated.

### 11. Private page titles (fixed, D-158)
The server sends private pages (`/account`, `/me`, `/search`…) with the site's generic head. The app then kept that head because the server had rendered the page, so the sign-in tab read "Neponix · Free notes…". The app now names private pages itself, for example "Sign in · Neponix".

**Test:** `apps/student/src/Profile.test.tsx`.

### 12. "Save offline" alignment (fixed, D-158)
At 375 px the chapter actions wrap. "Save offline" used `button--ghost`, which has 20 px padding inside an invisible border, so on its own line it looked indented and out of style next to the outlined Save and Share pills. It now uses the same pill and has a disabled state.

### 14. Double brand in titles (fixed, D-158)
`injectPage` always appended " · Neponix", so the About page's title read "About Neponix · Neponix". Titles that already name Neponix are now left as they are.

**Test:** `apps/api/test/seo-html.test.ts`.

### 15. Dependencies (fixed, D-155)
`@fontsource/mukta` was a student-app dependency that nothing imported, and `@fontsource/inter` is replaced. Both were removed from `apps/student`; `packages/notes` keeps its own fonts.

### 16. Check failing on marketing files (fixed)
Four generated QR-code SVGs in `docs/marketing/print/`, committed in `1b75e47`, failed Biome's `noSvgWithoutTitle` rule, so `npm run check` failed for the whole branch. Each now has `role="img"` and a "QR code: neponix.com" title. The file content is otherwise unchanged.

### 17. Stale end-to-end suite (fixed)
`e2e/student.spec.ts` still described the interface from before the redesign (D-130): Nepali home headings, a bottom tab bar and a `/subjects` subject list. All 10 tests failed, including:
- the axe accessibility sweep in both themes;
- both offline tests;
- the under-16 sign-up with guardian consent.

So none of them had guarded anything since D-130. The suite now follows today's journeys: home, class, subject, lesson, practice, PDF reader, sign-up with an email code, and weekly goal. Changes:
- The axe sweep covers about twenty screens, including the PDF reader, Tests, model papers, the GPA calculator and the exam calendar.
- New: a check that a first visit caches only what it loaded (D-156).
- The sign-up test sets a known email code in the test database, because development only logs the code (D-131).

### 17a–c. Accessibility bugs the stale suite had hidden (fixed, D-158)
The restored axe sweep found three serious issues on the live code.
- **Wide display formulas:** they scroll sideways on a phone but could not take keyboard focus. A display formula now becomes focusable only while it overflows, so formulas that fit add no tab stops. A CSS ordering slip also made KaTeX's inner element a second scroll box; now only the formula's own box scrolls.
  - Test: `packages/renderer/src/renderer.test.tsx`.
- **"Report a mistake" contrast:** on the tinted note card in dark mode the link measured 4.26:1. It now uses the muted text colour.
  - The design contrast test now checks text on the note card's tint, and composites translucent dark-theme tints over the surface they sit on.
- **GPA calculator:** the grading scale table, which scrolls on phones, now takes keyboard focus.

### 18–19. Small copy and title fixes (fixed, D-158)
- Home's weekly goal now says "0 questions · 1 topic", with the singular for one.
- During sign-up, the tab follows the step on screen: Create account, Check your email, Reset your password.

### 19a. Model papers under load (fixed, D-159)
Load test against the live site (150 visitors for 30 s): `/v1/model-papers` p50 4,236 ms and p95 4,626 ms, while HTML pages stayed near 110 ms. At 300 visitors the single API process sat at 107% CPU and p95 reached 10.2 s, with no errors. Each request rebuilt the list from the database.
- **Fix:** the catalog, class outlines and the model-papers list are kept in the process for 60 s, the `max-age` browsers already get. Concurrent misses share one computation.
- **Local check:** 300 simultaneous requests gave p50 of about 45 ms.
- **Not done yet:** re-run the load test after the next deploy (`USERS=150 SECONDS=30 node loadtest2.mjs`, from the architecture session's scratchpad) and record the numbers here.

### 19b–c. Privacy page and logs (fixed, D-160)
The page now matches the code and the deployment, each fact checked first (SR-18). Checking it turned up uncapped Docker logs holding IP addresses. They are now capped at 3 × 10 MB per container.

### 20. JavaScript budget (deferred)
The initial JavaScript is 140.2 KB gzip against the 150 KB budget, mostly `react-dom` and React Router; the live build measured 149.5 KB. Brotli brings the transfer to about 120 KB.

**Why deferred:** nothing is over budget. Splitting further (for example, deferring React Router's data APIs) is a larger refactor with regression risk during the SEE campaign. Revisit before adding any first-load feature.

### 21. Trailing-slash duplicates (deferred)
`/classes/see-grade-10/` answers 200 with the same page.

**Why deferred:** its canonical link already points to the slashless address, so search engines merge the two. A 301 belongs in `apps/api/src/modules/seo/routes.ts`, which has other uncommitted work in progress.

### 22. Repeated "Learn topic by topic" (deferred)
On the class page, an overview card titled "Learn topic by topic" links to the section of the same name just below it.

**Why deferred:** the card works as a jump link and states the count ("201 topics"). Changing the class-page layout is a design decision better made with the founder's planned graphics (D-130 plain-backgrounds note).

### 23. `Exams.tsx` imported both ways (deferred)
The build warns that the lazy `Exams` route is also imported statically by `ClassHub` and `Subjects`, so it is not split out. This has no effect on the first load, because those pages are lazy themselves. It can be cleaned up when the Tests and Exams pages are next touched.

### 24. CORS header on every response (deferred)
`@fastify/cors` adds `access-control-allow-credentials: true` to all responses, including HTML, even without an allowed origin. Browsers ignore it without `Access-Control-Allow-Origin`, so it is harmless.

**Why deferred:** changing CORS is a security-configuration change that needs the senior review in standards §4.

### 25. Field measurement (deferred)
The browser pane could not give trustworthy timings: it runs as a background page, and it recorded a 4.7 s first contentful paint with everything served from the service worker. The changes above cut bytes and requests, which is what dominates on 3G.

**Next step:** once deployed, run Lighthouse with mobile throttling on Home, a class page, a lesson and a PDF file page, and record the results here. Also record Search Console's Core Web Vitals report once there is enough traffic.

## Checked and fine

- **Status codes:**
  - Unknown class, chapter and topic addresses return 404 with `noindex`.
  - `www` returns a 301 to the apex domain.
  - `http` returns a 308 to `https`.
- **SEO head:** each SEO page has one `<h1>`, a canonical link, a description of 155 characters or fewer, BreadcrumbList and page-type JSON-LD, and an Open Graph image.
- **Sitemaps:** a sitemap index with pages, topics (670 URLs) and files (865 URLs), each with `lastmod`.
- **Crawling:**
  - `robots.txt` keeps private pages and the API out of the index, but allows the public reads that rendering needs.
  - Hashed assets are `immutable` for one year.
  - Public API reads have ETags, with `max-age=60, stale-while-revalidate=86400`.
- **Security headers:** strict CSP, HSTS, `nosniff`, `frame-ancestors 'none'`, and a Permissions-Policy.
- **Accessibility basics:**
  - A skip link, `lang="en"`, and labelled search fields.
  - Home's class tabs follow the ARIA tab pattern, with arrow keys.
  - The PDF reader is a modal dialog that closes with Escape or Back.
  - The end-to-end suite runs axe on key screens in both themes (D-052).
- **No console errors** on Home, a class page, a chapter, a lesson, a PDF file page or sign-in.
- **PDF loading:** pdf.js and the worker load only when a PDF is opened, and pages render only as they come near the screen.
