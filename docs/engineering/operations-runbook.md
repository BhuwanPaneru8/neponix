# Operations runbook: Neponix on Oracle Cloud

Short and practical. The design is in [ADR-0002](../decisions/ADR-0002-hosting-oracle-free-tier.md) (D-064, D-119). The scripts and file-by-file details are in [`deploy/README.md`](../../deploy/README.md).

## What runs where

One Oracle Ampere A1 VM named `neponix`: Hyderabad, Ubuntu 24.04 arm64, 1 OCPU / 2–6 GB at launch (resizable up to 4 OCPU / 24 GB), 100 GB disk. Docker Compose runs three containers on it:

| Container | Job | Reachable from |
|---|---|---|
| `web` (Caddy) | HTTPS certificates, the student app and Studio, `/v1` proxy | Internet, ports 80 and 443 |
| `api` (Node 24, Fastify) | The API, page rendering for search engines, media on a volume | `web` only |
| `postgres` (16) | The database | `api` only (private network, no port) |

- **Addresses before a domain exists:** `https://<ip-with-dashes>.sslip.io` (student) and `https://studio.<ip-with-dashes>.sslip.io` (Studio).
- **Secrets:** they live only in `~/neponix/deploy/.env.production` on the VM (mode 600), generated there at first deploy. They are never in git or on the Mac.
- **Backups:** nightly at 02:30 Nepal time to `/var/backups/neponix` (14 days kept), then copied to the private `neponix-backups` bucket (14-day lifecycle).

## Now: the 1 GB micro (D-127)

Until Hyderabad has Arm capacity, Neponix runs on a free `VM.Standard.E2.1.Micro` (amd64, 1/8 OCPU burstable, 1 GB RAM, 50 GB disk), on the server that was `farmhq-micro`. The same three containers run, with the memory caps and small Postgres settings in `deploy/compose.micro.yml`, which `deploy.sh` adds by itself on any server under 2 GB. `~/.oci/neponix-micro.txt` on the Mac marks this state.

**It is a pilot server.** It serves tens of students at once well and hundreds slowly. Upgrade before SEE exam season, before any campaign, or when pages feel slow or `free -m` shows swap in steady use.

- **Deploying (always from the Mac, never `deploy.sh` alone):** merge to `main`, push, then
  ```bash
  bash deploy/ship-images.sh ubuntu@<ip> <APP_DOMAIN>
  ```
  It builds both images for `linux/amd64` from a clean copy of `origin/main`, loads them on the server, checks out the same commit there and runs `deploy.sh` without building. The site address is built into the web image, so a domain change also goes through this script.
- **Every other compose command goes through `bash deploy/dc.sh …`** (status, logs, `run --rm tools …`). A plain `docker compose -f deploy/compose.yml …` leaves out the small-memory file, and any command that starts a container then recreates Postgres and the API without their memory caps (it happened once, 2026-12-07).
- **FarmHQ** was backed up to `~/Backups/farmhq-2026-12-07` on the Mac before its server was reused: a `pg_dumpall`, `/opt/farmhq` and its Docker volumes, and its two app images.
- **The launch database** (`~/Backups/neponix-launch/`) was built on the Mac: migrations, then `seed:curriculum`. The seed's staff identities stay as suspended authors with no password and no role.

**Move to the Arm server** when the retry agent announces it (it no longer deploys by itself while the micro is live):
1. Provision it: `bash deploy/oci-provision-vm.sh <arm-ip>` (it builds there; Arm has the memory).
2. On the micro: `bash deploy/backup.sh`; copy the newest dump and the `media` volume to the Arm server; restore them there.
3. Point the domain (or the new `sslip.io` address) at the Arm server, check it, then stop the micro's stack. Delete `~/.oci/neponix-micro.txt`.

## Launch: how it happens

1. **Founder, once:** stop the NoteSwift retry agent so it stops competing for the same Arm allowance (D-119). This only unloads it; nothing is deleted:
   ```bash
   launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/com.noteswift-hyd.oci-retry.plist
   ```
2. **Automatic:** the Mac's `com.neponix.oci-retry` agent tries to create the VM every 6 minutes. Each attempt tries 1 OCPU / 6 GB, then 1 OCPU / 2 GB (`deploy/oci-launch.sh`). When a VM exists, the agent runs `deploy/oci-provision-vm.sh`, which:
   - clones `main` and bootstraps the VM;
   - writes the secrets and deploys;
   - waits for HTTPS;
   - runs a backup and a restore test.

   It then writes the addresses to `~/.oci/neponix-server.txt`, shows a notification, and turns itself off.
   - Watch progress: `tail -f ~/.oci/neponix-launch.log ~/.oci/neponix-provision.log`.
3. **Founder, after launch:** create the owner account in your own terminal. It prints a one-time password, so run it yourself and don't paste the output anywhere:
   ```bash
   ssh -i ~/.ssh/neponix_oracle ubuntu@<ip> "cd ~/neponix && bash deploy/dc.sh run --rm tools node dist/scripts/create-staff.js --email <your email> --name '<your name>' --role owner"
   ```
   Sign in to Studio and change the password.
4. **Check that launch worked:**
   - `curl -fsS https://<app>/v1/health/ready` returns OK;
   - the student app and Studio load over HTTPS;
   - `https://<app>/sitemap.xml` lists pages;
   - `https://studio.<…>/robots.txt` says `Disallow: /`.
5. **Recommended, once Oracle has room:** resize to 4 OCPU / 24 GB in the console (Instance → Edit shape). This reboots the VM for about a minute.

## Moving to a real domain

Done for `neponix.com` on 2026-12-07 (D-129). For another domain later:
1. At the registrar, point DNS `A` records at the server's IP: the domain itself, `www` and `studio`. On Cloudflare, keep them "DNS only" (grey cloud) until the certificates exist.
2. On the server, edit `deploy/.env.production`: `APP_DOMAIN`, `STUDIO_DOMAIN`, and `APP_ALIASES` (comma-separated names that redirect to the site, for example `www.<domain>, <old address>`; it defaults to `www.<APP_DOMAIN>`).
3. From the Mac: `bash deploy/ship-images.sh ubuntu@<ip> <APP_DOMAIN>`. The site address is built into the web image (`VITE_SITE_URL`), so the images are rebuilt. Caddy gets the certificates by itself.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console.

Sign-in sessions from the old address end, because cookies belong to a host.

## Sign-in settings (D-131)

Add to `deploy/.env.production` on the server (mode 600), then `bash deploy/dc.sh up -d api`:

| Setting | Where it comes from |
|---|---|
| `RESEND_API_KEY` | resend.com → API Keys (sending access only). Without it nobody can finish signing up. |
| `MAIL_FROM` | `Neponix <no-reply@neponix.com>`; the domain must be verified in Resend (DNS records at Namecheap). |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google Cloud → APIs & Services → Credentials → OAuth client (Web). Authorised redirect URI: `https://neponix.com/v1/auth/callback/google`. |

## Search engines (D-137)

Do these once after deploying D-137. They need the founder's accounts, so the code cannot do them.

1. **Redeploy the web container as well as the API**: the Caddyfile changed (sitemap files, `/llms.txt`, `/indexnow.txt`, and the page query passed to the renderer for redirects).
2. **Check the result**: `https://neponix.com/robots.txt` allows `/v1/catalog` and the other public API paths; `https://neponix.com/sitemap.xml` is an index of `sitemap-pages.xml`, `sitemap-topics.xml` and `sitemap-files.xml`; an old address such as `/learn/<id>` answers 301 to `/learn/<words>-<id>`.
3. **Google Search Console**: add a **Domain property** for `neponix.com` and verify it with the DNS TXT record Google gives (Namecheap → Advanced DNS → TXT, host `@`). Submit `https://neponix.com/sitemap.xml`. Then use **URL Inspection → Test live URL** on one lesson and one PDF page: the rendered screenshot must show the lesson, not an error (this is what D-137 fixed).
4. **Bing Webmaster Tools**: import the site from Search Console (one click) and submit the same sitemap. Bing also feeds DuckDuckGo, Yahoo and several AI assistants.
5. **IndexNow** (optional, for Bing and others to see new pages within hours): pick a random key (`openssl rand -hex 16`), set `INDEXNOW_KEY` in `deploy/.env.production`, redeploy, check `https://neponix.com/indexnow.txt` shows it, then after each content import run `INDEXNOW_KEY=<key> npm run seo:indexnow -w apps/api -- --since <YYYY-MM-DD>`.
6. **Watch weekly in Search Console**: Pages (indexed vs. "crawled, not indexed"), Core Web Vitals, and the queries that bring students. A chapter that gets impressions but few clicks needs a clearer title or description.

## Everyday operations (on the VM, in `~/neponix`)

| Task | Command |
|---|---|
| Deploy the latest `main` | `bash deploy/deploy.sh` |
| API logs | `bash deploy/dc.sh logs -f --tail 200 api` |
| Status | `bash deploy/dc.sh ps` |
| Backup now | `bash deploy/backup.sh` |
| Restore test (monthly; first Monday) | `bash deploy/restore-test.sh` |
| Roll back code | `git checkout <previous-sha> && SKIP_PULL=1 bash deploy/deploy.sh` (migrations only add things, D-058) |

## When things go wrong

- **Site down, VM up:** check `bash deploy/dc.sh ps`, then the API logs. Running `bash deploy/deploy.sh` again with `SKIP_PULL=1` restarts everything and re-checks health.
- **Certificate errors:** Caddy logs (`logs web`). Usually DNS doesn't point at the VM yet, or ports 80/443 are closed in the security list.
- **Restoring real data (destroys the current database; only after a failure):**
  1. Stop the API: `bash deploy/dc.sh stop api`.
  2. Restore: `bash deploy/dc.sh exec -T postgres pg_restore -U neponix -d neponix --clean --if-exists --no-owner < /var/backups/neponix/db-<stamp>.dump`.
  3. Start the API again with `bash deploy/deploy.sh` (`SKIP_PULL=1`).
  4. Restore media if needed: `bash deploy/dc.sh exec -T api tar -C /data -xzf - < /var/backups/neponix/media-<stamp>.tar.gz`.

  Offsite copies: `rclone copy neponix-offsite:neponix-backups/<file> /var/backups/neponix/`.
- **VM lost or reclaimed:** create a new one (`deploy/oci-launch.sh`), provision it (`deploy/oci-provision-vm.sh <ip>`), then restore the latest offsite dump as above. Keep the tenancy on Pay As You Go so Oracle doesn't reclaim an "idle" VM.

## Known gaps

- No uptime alerts or error tracking yet (roadmap, ship-readiness).
- One VM and one provider: backups also need a copy outside Oracle before wide promotion.
- An OCI budget only sends alerts. The real cost cap is the `free-tier-guard` quota.
