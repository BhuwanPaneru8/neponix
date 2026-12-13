# Security Reviews

Changes in sensitive areas (engineering standards §4) need a **senior human security review** before they reach production. This file lists them, what to check, and their status.

| # | Change | Area | Status |
|---|---|---|---|
| SR-1 | Staff sign-in with Better Auth (M1 slice 4, D-034) | Authentication, sessions, roles | **Awaiting human review** |
| SR-2 | Audit-log append-only trigger and actor anonymisation (D-035) | Audit, personal data | **Awaiting human review** |
| SR-3 | Image upload and public delivery (D-044) | File upload, personal data (EXIF) | **Awaiting human review** |
| SR-4 | Contributor report and CSV export (D-043); bulk import (D-042) | Staff personal data, payments, data integrity | **Awaiting human review** |
| SR-5 | Public learning API and anonymous mistake reports (D-048, D-049) | Public endpoints, minors' data, abuse | **Awaiting human review** |
| SR-6 | Learner accounts, consent gate and cloud sync (D-057) | Authentication, **minors' data**, consent | **Awaiting human review**; legal review also needed |
| SR-7 | Staff governance: roles, suspension, password reset, session revocation (D-060) | Permissions, authentication | **Awaiting human review** |
| SR-8 | Teacher role and classrooms (D-059) | Permissions, **minors' data** | **Awaiting human review** |
| SR-10 | Production hosting: Caddy edge, Compose networks, secrets file, backups (ADR-0002) | Infrastructure, secrets, backups | **Awaiting human review** |
| SR-11 | Learner data export and self-service account deletion (D-066) | **Minors' data**, authentication, destructive operation | **Awaiting human review** |
| SR-9 | Backend hardening: trusted proxy, client IP, shared rate-limit store, idempotency keys, ops metrics and notices | Abuse protection, operations | **Awaiting human review** |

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

## SR-6: learner accounts, consent and sync

**What was built** (Antigravity, reviewed and hardened on 2026-11-28)
- Public email sign-up (`disableSignUp: false`, 10 per minute) creates a user with no staff roles. Studio returns 403 for such a user (tested).
- `/v1/consents` records terms and guardian consent. `/v1/sync` stores practice sessions, responses, topic completions and preferences, idempotently by client UUIDv7.
- **Consent gate** (`identity.assertMayStoreLearningData`): sync push and class join return 403 `age_required` until a birth year exists, and 403 `parental_consent_required` for an under-16 learner without active guardian consent (`test/consent.test.ts`).
- A birth year cannot be overwritten from the learner's session.

**Reviewer checklist**
- [ ] Guardian consent is a checkbox the child's own session submits, so it is *declared, not verified*. Decide whether that is acceptable for the pilot, or whether guardian SMS OTP is required first.
- [ ] A lawyer reviews Nepal's Individual Privacy Act 2075 and any rules for minors' data. Write the privacy notice and consent text that the app links to.
- [x] **Account deletion and data export** are implemented (D-066: `GET /v1/me/export`, `POST /v1/auth/delete-user`, cascading delete verified in `apps/api/test/account.test.ts`).
- [ ] Revoking consent stops further sync but keeps data already stored. Decide the retention rule: delete on revocation, or after a set period.
- [ ] Sign-up abuse: 10 per minute per IP. Decide on email verification and bot protection before launch (none today; no email sender is configured).
- [ ] The `/v1/sync` pull returns only the caller's own rows (`user_id = session user`). Confirm in `modules/sync/repo.ts`.

## SR-7: staff governance

- Routes under `/v1/studio/admin/staff*`, guarded for academic admins and owners. `assertCanManageStaffTarget` reserves elevated roles for owners. There is a last-owner guard and no self-suspension.
- [ ] Check every route calls the target guard *inside* the transaction (it does today; keep it that way).
- [ ] Admin password reset returns a generated password once in the response. Confirm it is never logged and that Studio shows it only once.
- [ ] Decide on 2FA for owners before launch.

## SR-8: classrooms

- Teachers manage only their own classes; admins manage all. The roster shows name and activity counts only, never email or birth year.
- Joining needs the consent gate and is limited to 10 tries per learner per minute.
- Assignments are limited to the class's own program and to published mocks; optional schedule windows (`opens_at < due_at`) are validated by Zod and enforced by a database CHECK constraint, and SQL/ORM queries are isolated in `modules/classrooms/repo.ts` (D-062, D-106).
- [x] Roster activity counts (`session_count`, `responses_count`, `accuracy_pct`, `last_active_at`) are scoped strictly to sessions belonging to the classroom's own `program_id` in `classroomsRepo.listMembersWithStats` (D-114; tested in `apps/api/test/classrooms.test.ts`). Decide later if teachers should further restrict to assigned-only nodes.
- [ ] Removing a learner from a class keeps their data; confirm this is the intended behaviour.

## SR-9: backend hardening

- `TRUST_PROXY` must list only our load balancer in production. With `true`, anyone can spoof `x-forwarded-for` and dodge rate limits.
- `RATE_LIMIT_STORE=postgres` for more than one instance. Its table is UNLOGGED (counters reset on a crash, which is acceptable).
- Idempotency keys are stored for 24 hours, scoped per route and user.
- `/v1/studio/ops/metrics` is guarded for staff with ops roles. `/v1/notices` is public and read-only.
- [ ] Production config refuses empty `CORS_ORIGINS` and a non-https `BETTER_AUTH_URL` (`config/env.ts`, tested).

## SR-10: production hosting (ADR-0002)

- [ ] `deploy/.env.production` is `chmod 600`, exists only on the VM, and its secrets are random (≥32 characters).
- [ ] The OCI security list allows only 22, 80 and 443. Postgres has no published port (verified locally).
- [ ] SSH is key-only (`bootstrap-vm.sh`). Consider restricting port 22 to known IPs.
- [ ] Backups contain minors' data. The offsite bucket is private, and the Customer Secret Key on the VM can reach only that bucket.
- [ ] `TRUST_PROXY` is the Compose edge subnet (`172.30.0.0/24`), so only Caddy's `X-Forwarded-For` is trusted.
- Content-Security-Policy (D-079) on the app's pages and scripts: only same-origin scripts, no `unsafe-inline` or `unsafe-eval` for scripts, no plugins, no framing. The policy is in `deploy/csp.json` and repeated in the Caddyfile (a unit test keeps them equal). The end-to-end tests run under it and fail on any violation. Inline styles are allowed (KaTeX and React style attributes). API and PDF responses are left out.
- [ ] Consider `report-to` for CSP violations once error tracking exists.

## SR-11: data export and account deletion (D-066)

- `GET /v1/me/export` returns only the caller's own rows. Tested: no credential material (password hash or session token) in the output. `no-store`, attachment, 5 per minute per learner.
- `POST /v1/auth/delete-user` needs the current password. A missing password returns 400, a wrong one is refused, staff get 403. The `/delete-user/callback` token route is refused outright, because no email-verification flow is configured.
- Tested: after deletion, no rows remain in users, profiles, consents, sessions, accounts, or the learner_* tables. The old cookie returns 401, and sign-in fails.
- [ ] Confirm the order of Better Auth's delete with our `beforeDelete` and `afterDelete` hooks: a failed audit write must not block deletion.
- [x] Backups still contain deleted accounts for up to 14 days (`backup.sh`), and the privacy page discloses this clearly in both English and Nepali (`privacyControlText` in `apps/student/src/lib/strings/{en,ne}.ts`).
- [ ] Decide how support verifies a guardian's deletion request when the learner has lost the password.

## SR-12: document file uploads (D-076)

**Senior human review required** (unsafe uploads, charter Part N).

- Only staff with the uploader roles (author, teacher, academic admin, owner) can upload. Reviewers and anonymous users are refused (tested).
- The body is checked by its bytes, not the declared type. It must start with `%PDF-`, open with pdf-lib, have at least one page, and not be encrypted. Broken, locked and non-PDF files are refused with a stable `code` (tested).
- The size limit is 25 MB, enforced by Fastify's `bodyLimit` before the body is read into memory. Only this route accepts `application/pdf` bodies.
- Storage keys are built from server UUIDs (`documents/<uuid>.pdf`), never from file names. The public route accepts only `<uuid>.pdf` (regex), so no path can be escaped (tested with `../`).
- Files are stored and served **byte for byte as uploaded** (no re-saving). Delivery sends `application/pdf`, `nosniff`, `inline` and a year-long immutable cache.
- A version's `pages` and `bytes` always come from the stored asset, never from the client. A file can only be attached to a `document` item, and a document can only be placed as a `resource` (tested).
- Documents go through the same two-person review as all content, with an extra checklist item: "file opens, every page is readable".
- Identical bytes are stored once: uploading a file that already exists returns the existing asset (staff only). The bulk import (D-077) resolves every path inside the chosen folder and refuses anything that leaves it (tested with `../`). It creates drafts only, never published items.
- [ ] PDFs can contain JavaScript and links. Browsers' built-in viewers sandbox them, but the risk is not zero. Before a large public launch, consider serving files from a separate cookie-less origin, or adding `Content-Security-Policy: sandbox` once it is tested with Android Chrome's viewer.
- [ ] Like images, a document's URL is public once known, even before it is published. The UUIDs can't be guessed, and Studio is the only place drafts are listed. Decide whether unpublished documents should be served only to staff.
- [ ] Uploaded PDFs keep their own metadata (author name, software). Authors should be told this, or the metadata should be stripped in a separate, tested step.
- [ ] There is no malware scanning. Consider ClamAV on the VM before teachers (not only staff) can upload.

## SR-13: saved items and daily practice sessions (D-078, D-080)

**Senior human review required** (learners' and minors' data).

- New learner data: `learner_saved` (topic or chapter ids and timestamps) and sessions of kind `today`. Neither holds free text or personal details.
- Both go through the existing sync route, behind sign-in and the consent gate (`assertMayStoreLearningData`). Each learner reads and writes only their own rows (`user_id` from the session, never from the body).
- `learner_saved` cascades on account deletion (tested in the deletion test) and appears in the data export (tested).
- The push accepts at most 500 saved items, and the `kind` must be `topic` or `chapter`, checked both by the contract and by a database CHECK (tested: an unknown kind is refused with 400).
- [x] Saved node ids are checked against the syllabus via `academics.describeNodes` during `/v1/sync` push so unknown or deleted node ids are pruned before writing `learner_saved` (D-113; tested in `apps/api/test/sync.test.ts` and `apps/api/test/account.test.ts`).

## SR-14: reading uploaded PDFs on the server (D-086)

**Senior human review required** (the server now parses untrusted files; extends SR-12).

- On upload, the API opens the PDF with pdf.js 6 (Mozilla) and draws its first page with @napi-rs/canvas, then reads the text of at most 3 pages. This runs only for files that already passed SR-12's checks, uploaded by staff with an uploader role.
- pdf.js 6 has no code-evaluation path (the old `isEvalSupported` option is gone). Scripts, forms and annotations in a PDF are not run. Fonts are drawn as paths and never installed. No network requests are made: fonts and character maps are read from the package folder.
- The work is bounded. The page is drawn at most 640 × 1280 pixels, text is cut at 2,000 characters, and everything stops after 20 seconds (`task.destroy()`). Failures never throw: the file is stored without a preview (tested with a broken file and a 1 ms limit).
- The previews are re-encoded by sharp to WebP at fixed widths (320, 640). Keys are built from server UUIDs (`documents/previews/<uuid>/<width>.webp`). The public route accepts only a UUID and a fixed list of file names (zod enum; tested: an unknown width gives 400 and an unknown file 404). The JPEG for link previews is made from the stored WebP when asked, never from the PDF.
- Extracted text is stored with the asset and used only for matching in search. It is never shown or sent to students, so a PDF cannot put text on a page through it. Text from old Nepali fonts such as Preeti is converted to Unicode Devanagari by a pure, zero-dependency mapper (`preeti.ts`, D-105), bounded to 2,000 characters, and kept only when it validates as real Devanagari; unconvertible font noise is dropped (tested).
- Delivery: `image/webp` or `image/jpeg`, `nosniff`, a year-long immutable cache and `cross-origin-resource-policy: cross-origin`, like images (SR-3).
- The backfill script (`read-documents.js`) only adds a `reading` to document assets. It never changes or deletes the PDF, and it runs again safely.
- [ ] Parsing runs inside the API process. A pathological PDF could hold the event loop for up to 20 seconds, or use a lot of memory, during an upload. That is acceptable while only staff upload. Before teachers or the public can upload, move reading to a worker thread or a separate process with a memory limit.
- [ ] Keep pdf.js and @napi-rs/canvas updated: both parse untrusted input. Add them to the dependency-update watch list.


## SR-15: learner sign-up with an email code, Google sign-in and a required mobile number (D-131)

**Senior human review required** (authentication, personal data of minors).

- Email sign-up now needs a 6-digit code sent to the address (Better Auth `emailOTP` plugin, `requireEmailVerification`). Sign-in with the password alone is refused until the code is entered (403, tested). Codes are stored hashed, expire after 10 minutes and allow 5 attempts; requests are rate-limited (send 3/min, verify 10/min, reset 3/min). Codes are never used to sign in: sign-in and change-email codes are not sent at all (tested).
- Password reset by an emailed code replaces the old "ask an admin" path (tested end to end). The reset request answers the same whether or not the email exists.
- "Continue with Google" is on only when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set. Accounts link only to Google (a trusted provider that confirms the email), so a Google sign-in joins an existing account with the same address instead of making a duplicate. Redirect targets are the site's own origin (`trustedOrigins`).
- A Nepali mobile number (+977 and 97/98 plus eight digits) is required at email sign-up and is checked and normalised on the server for sign-up and `update-user` (tested, including rejects). Google sign-ins without one are sent to `/account/complete` by the app before anything else. `phoneNumberVerified` is not an input; a learner cannot mark the number verified (tested). The number is not unique, because families share phones; it is not used to sign in.
- The number is new personal data. It is covered by the existing data export and account deletion (the `users` row), shown only to the learner, and not exposed to teachers (D-057 rules unchanged).
- Email goes through Resend's HTTPS API with the key from `RESEND_API_KEY`. Without the key, production refuses to pretend a code was sent; development prints it to the server log. The email contains only the code and plain text, no links.
- [ ] The number is not verified (no SMS gateway yet). Do not use it to identify a learner, reset access or contact guardians until it is.
- [ ] Before launch: set `RESEND_API_KEY` and verify the sending domain (SPF/DKIM) so codes do not land in spam; set the Google OAuth client with only `https://neponix.com/v1/auth/callback/google` as the redirect.
- [ ] Nepal's privacy law (Individual Privacy Act 2075) review for collecting minors' phone numbers is still owed (D-057).

## SR-16: the learner's own profile: read and edit name, mobile, school and district (D-136)

**Senior human review required** (personal data of minors; account security).

- New routes `GET /v1/me/profile` and `PATCH /v1/me/profile`, behind sign-in (`requireUser`; 401 without a session, tested). The user id always comes from the session, never from the body, so a learner reads and changes only their own row (tested with two learners).
- The PATCH body is a strict contract: only `name` (1–80 characters), `phoneNumber`, `schoolName` (up to 120) and `districtCode` (lower-case words and hyphens). Anything else, including `email` and `birthYear`, is refused with 400 (tested). The email stays fixed because it is the sign-in and recovery address. The birth year stays fixed because it decides guardian consent (D-057); the GET does not return it.
- The mobile number goes through the same `normalizeNepalMobile` check as sign-up (D-131) and is stored as `+977XXXXXXXXXX` (tested, including rejects). A changed number is marked unverified.
- Every change is audited as `account.profile_updated` with the **names** of the fields changed, never their values, so the audit log holds no contact details (D-035; tested).
- Rate limit: 10 changes a minute per learner. The state-changing request is covered by the existing origin check for POST/PUT/PATCH/DELETE.
- Password change in the app uses Better Auth's `/change-password`, which already forces `revokeOtherSessions` on the server and audits the change (SR-1). A Google-only learner sets a password through the existing emailed-code reset (SR-15), which creates the password account when there is none; no new auth path was added.
- Fixed with this change: the data export (D-066) now includes the mobile number (`account.phoneNumber`), which SR-15 said it covered but did not (tested).
- [ ] The school name is free text written by the learner and shown only to them. If it is ever shown to teachers or used in reports, review it for personal details first.

## SR-17: smart tests and difficulty calibration (D-138)

**Senior human review required** (learners' and minors' answers used in aggregate).

- `POST /v1/practice/build` is public, like the other practice routes, and accepts the learner's question history from their phone (item ids, counts, last result and time; no names or answers). It is used to choose questions and then discarded: nothing from the request is stored or logged. Strict contract (unknown fields refused), at most 5,000 histories and 600 KB, 30 requests a minute per address (tested).
- Difficulty is calibrated from `learner_responses` of signed-in learners: only `count(*)` and the count of fully correct auto-marked answers per question leave the query, never a user id. Results are cached per question for ten minutes. A question needs 5 answers before the counts count at all, and 30 before they weigh as much as the author's level, so one learner cannot move a rating.
- New index `learner_responses_item_idx` (migration 0016) keeps the count fast; it holds no new data.
- [ ] The privacy page should say that answers are counted, without names, to rate how hard questions are. Founder to approve the wording.

## SR-18: privacy page rewrite and capped server logs (D-160)

**Senior human review required** (what we tell learners, many of them minors, about their personal data).

The privacy page (`/privacy`, strings `privacy*` in `apps/student/src/lib/strings/en-pages.ts`) is rewritten so that every statement matches the code and the deployment. Each fact was checked before writing:
- **Account data:** name, email, mobile number (required, D-131) and birth year; school and district are optional (D-136, `packages/contracts/src/account.ts`). The mobile number is used only for account recovery, the same promise the sign-up form makes.
- **Google sign-in is live:** `/v1/auth-options` returns `google: true` on neponix.com. Better Auth stores `name`, `email` and `image` (the profile-picture link) in `users` (`apps/api/src/db/schema/identity.ts`). It uses the default OpenID scopes, so we post nothing and read nothing else.
- **Without an account:** progress stays in the browser's storage on the phone. `POST /v1/practice/check` marks an answer and stores nothing (no writes in `service.check`).
- **Difficulty calibration:** answers of signed-in learners are counted without names to rate how hard questions are (SR-17). This closes SR-17's open item.
- **Processors and places:**
  - Oracle Cloud, Hyderabad (operations runbook);
  - nightly backups kept 14 days, locally and in Object Storage, whose lifecycle rule deletes them after 14 days (`deploy/backup.sh`, `deploy/oci-setup-backups.sh`); Oracle encrypts block volumes and Object Storage at rest by default;
  - Resend for sign-in and reset codes (`apps/api/src/lib/mailer.ts`).
- **Cookies:** no analytics, advertising or tracking scripts (`apps/student/index.html` and the app have none). Only Better Auth's session cookies are set, and only when signing in.
- **Controls:** download and delete are under Profile → Sign-in and security. Deleting removes the account at once (SR-11), and backups age out within 14 days.
- **Contact:** contact.neponix@gmail.com, already public on /contact. The page shows a "Last updated" date.
- The page claims compliance with no law (charter).

**Found while checking:** Fastify's request log records each visitor's IP address, and Docker kept container logs with no size limit. `deploy/compose.yml` now caps the postgres, api and web logs at 3 × 10 MB each (`json-file`, `max-size`/`max-file`), so old entries are overwritten. The privacy page says so. This takes effect on the next deploy.

- [ ] Founder to read the new wording once before the next deploy.
- [ ] The legal notice still follows a lawyer's review (SR-6), including Nepal's Individual Privacy Act 2075 for minors' phone numbers (SR-15).
- [ ] If offsite backups are not yet configured on the server, the 14-day statement still holds for the local copies; check `rclone listremotes` there.

