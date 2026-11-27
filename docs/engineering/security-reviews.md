# Security Reviews

Changes in sensitive areas (engineering standards §4) need a **senior human security review** before they reach production. This file lists them, what to check, and their status.

| # | Change | Area | Status |
|---|---|---|---|
| SR-1 | Staff sign-in with Better Auth (M1 slice 4, D-034) | Authentication, sessions, roles | **Awaiting human review** |
| SR-2 | Audit-log append-only trigger and actor anonymisation (D-035) | Audit, personal data | **Awaiting human review** |
| SR-3 | Image upload and public delivery (D-044) | File upload, personal data (EXIF) | **Awaiting human review** |
| SR-4 | Contributor report and CSV export (D-043); bulk import (D-042) | Staff personal data, payments, data integrity | **Awaiting human review** |
| SR-5 | Public learning API and anonymous mistake reports (D-048, D-049) | Public endpoints, minors' data, abuse | **Awaiting human review** |

## SR-1: staff sign-in

**What was built**
- Better Auth mounted at `/v1/auth/*` (`apps/api/src/modules/identity/auth.ts`).
- Email and password only. Public sign-up is disabled (tested). Staff accounts are created by `src/modules/identity/staff.ts` through the `staff:create` script.
- Session cookie: httpOnly, Secure in production (`useSecureCookies`), 7-day expiry, refreshed daily.
- Studio routes resolve the session, then load roles from `staff_roles`. Access is denied by default: 401 without a session, 403 without a matching role.
- Sign-in is rate-limited to 5 per minute per client, 100 per minute overall (in-memory store).
- Every sign-in and every staff account change is written to `audit_log`.

**Reviewer checklist**
- [ ] `BETTER_AUTH_SECRET` is generated per environment, stored in the secrets manager, and is ≥32 random bytes.
- [ ] `BETTER_AUTH_URL` and `CORS_ORIGINS` contain only our real origins in staging and production (CSRF and origin checks depend on them).
- [ ] The in-memory rate limiter is acceptable for a single API instance. **Before running more than one instance**, switch Better Auth's rate-limit storage to the database or a shared store.
- [ ] The password policy (12+ characters) is acceptable. Decide whether staff need 2FA before launch (Better Auth `twoFactor` plugin).
- [ ] The generated temporary password is printed to the terminal once. Confirm this is acceptable operationally. Staff can now change it in Studio → Account (D-045). Decide whether to **force** a change on first sign-in.
- [ ] Password change (`/v1/auth/change-password`) requires the current password, revokes other sessions, is rate-limited (5/min) and audited as `auth.password_change` (tested in `test/identity.test.ts`).
- [ ] Request logs redact `authorization`, `cookie` and `set-cookie` (`src/app.ts`).
- [ ] Better Auth version is pinned (1.7.28). Subscribe to its security advisories.

## SR-2: audit log

**What was built**
- A trigger rejects every UPDATE and DELETE on `audit_log`, except an update whose only change is `actor_user_id` going from a value to NULL (fired by `ON DELETE SET NULL` when a user is deleted). Both paths are tested.

**Reviewer checklist**
- [ ] The database role used by the API in production is not a superuser and does not own `audit_log`, so the trigger cannot be dropped or disabled through the app's connection.
- [ ] Audit retention period is agreed and documented.

## SR-3: image upload and delivery

**What was built**
- `POST /v1/studio/media/images` takes the raw image bytes. Only authors, admins and owners can upload. The body limit is 10 MB, and only `image/jpeg`, `image/png` and `image/webp` bodies are parsed; anything else gets 415.
- `sharp` reads the real format from the bytes and rejects other formats, SVG, animated images and images over 40 megapixels (decompression bombs). Every image is re-encoded to WebP, which drops all metadata, including EXIF GPS (tested).
- Files are stored under keys built from a server-generated UUID and a fixed width. The local storage driver also refuses any key that resolves outside its folder.
- `GET /v1/media/images/:id/:width.webp` is public, because students need images. Parameters are validated (UUID and an allowed width). The response sets `nosniff`, a year-long immutable cache, and `Cross-Origin-Resource-Policy: cross-origin` so the student app can load images from another origin.

**Reviewer checklist**
- [ ] Public, unguessable image URLs are acceptable. Published content is public anyway, but drafts' images are reachable by anyone who has the URL.
- [ ] `sharp`/libvips stays pinned and patched (it parses untrusted input). Consider processing in a separate worker with memory limits before large-scale use.
- [ ] Production storage (ADR-0002) uses a private bucket served through the CDN; the local-disk driver is development only (the server logs a warning in production).
- [ ] Upload rate limits per staff account, if abuse becomes a concern.

## SR-4: contributor report, CSV export and bulk import

**What was built**
- `GET /v1/studio/reports/contributions` (JSON) and `.csv` are restricted to academic admins and owners. They include staff names and emails. **Every view and export is written to the audit log** with the period.
- CSV cells starting with `=`, `+`, `-`, `@`, tab or CR are prefixed with an apostrophe, so spreadsheets never run them as formulas (CSV injection). This is tested. Responses are `no-store`.
- `POST /v1/studio/imports/questions` validates every row against the same schemas as single edits, refuses more than 500 rows (5 MB body limit), runs in one transaction (all or nothing) and audits each created item plus the batch. Imported questions are drafts, or go straight to review; they never skip the two-person rule.

**Reviewer checklist**
- [ ] The people allowed to see payment data (admins and owners) are the right ones.
- [ ] Retention of exported payment CSVs outside the system is covered by an internal policy.
- [ ] Decide whether to keep import audit at one entry per item, or only per batch, for very large imports.

## SR-5: public learning API and anonymous reports

**What was built**
- `GET /v1/catalog`, `/v1/curricula/:id/outline` and `/v1/nodes/:id` need no sign-in. They return only published versions in active curricula; drafts, archived items and draft or retired curricula give 404 (tested). Practice answer keys are never included (tested).
- `POST /v1/reports` accepts a reason and an optional note (max 1000 characters) for a **published** version only, with no account, rate-limited to 10 per minute per client (tested). The form tells students not to include personal details.
- The student app keeps language, subjects, optional school and district, and progress on the device only. No personal data is sent to the server in M2.

**Reviewer checklist**
- [ ] Rate limiting is in memory per API instance and keyed by client IP. Behind a proxy or CDN, set Fastify `trustProxy` correctly so the real client IP is used. Before running more than one instance, move to a shared store.
- [ ] Report notes are free text from (often minor) students and may contain personal data despite the warning. Agree retention, and show notes only to staff who triage reports (C-10, M6).
- [ ] Consider a CAPTCHA-free abuse control (for example a per-device token) if reports are spammed.
- [ ] Public responses are cacheable by shared caches; confirm no personalised data is ever added to these endpoints.
- [ ] `POST /v1/practice/check` reveals an answer key after any answer, rate-limited to 120 per minute per client. Practice is low-stakes, so this is acceptable for practice; **mock exams (M4) must not reveal keys until the paper is submitted.**
- [ ] Practice sets never include answer keys (tested in `test/practice.test.ts`).
