# Deploying Neponix on Oracle Cloud (ADR-0002)

The day-to-day runbook (launch, domain, operations, restore) is [`docs/engineering/operations-runbook.md`](../docs/engineering/operations-runbook.md).

One Ampere A1 VM runs everything with Docker Compose: Caddy (HTTPS and the two web apps), the API and PostgreSQL. This folder holds everything needed to run it.

| File | What it does |
|---|---|
| `compose.yml` | The production stack. Postgres is on a private network with no public port. |
| `Dockerfile.api`, `Dockerfile.web` | Production images (arm64 and amd64). |
| `Caddyfile` | HTTPS, security headers, caching, `/v1` proxy, and `noindex` on Studio. |
| `bootstrap-vm.sh` | One-time server setup: Docker, firewall, keys-only SSH, swap, security updates, nightly backup job. |
| `deploy.sh` | Pull, build, migrate, start, health check. |
| `backup.sh` / `restore-test.sh` | Nightly backup (with an optional offsite copy) and a proven restore. |
| `oci-setup-backups.sh` | Idempotently creates the private `neponix-backups` bucket (14-day retention), least-privilege IAM, and `~/.oci/neponix-rclone.conf`. |
| `oci-provision-vm.sh` | Clones, bootstraps, configures `.env.production` + `rclone`, deploys with HTTPS (`sslip.io` or custom domain), and runs backup + restore verification. |
| `oci-install-retry.sh` | One-command Always Free setup on macOS: networking + offsite backups + `launchd` retry every 6 min that auto-provisions the VM when A1 capacity opens. |

## 0. One-command Always Free setup (macOS with `oci` CLI)

```bash
bash deploy/oci-install-retry.sh
```

Monitor progress while Oracle Cloud A1 capacity opens (`tail -f ~/.oci/neponix-launch.log ~/.oci/neponix-provision.log`). Once provisioned, live URLs are written to `~/.oci/neponix-server.txt` and the retry agent unloads automatically. To switch from `sslip.io` to a custom domain later, point DNS `A` records for `APP_DOMAIN` and `STUDIO_DOMAIN` at the VM's public IP, update `deploy/.env.production` on the VM, and run `SKIP_PULL=1 bash deploy/deploy.sh`.

Verified locally on arm64 (2026-11-28):
- Both images build.
- Migrations apply.
- HTTPS works for both hosts, with headers and caching.
- Staff sign-in works through the proxy. The cookie is `__Secure-`, HttpOnly, Secure and SameSite=Lax. A foreign origin gets 403.
- Postgres is not exposed.
- Backup and restore round-trip.

**Not yet verified on Oracle itself.**

## 1. Founder steps in the Oracle console (about 15 minutes)

Claude does not handle your Oracle password or payment details. Do these steps yourself:

1. **(Strongly recommended) Upgrade the tenancy to Pay As You Go.** Billing & Cost Management → Upgrade. Always Free resources stay free. Unpaid accounts can have "idle" VMs reclaimed, and a pilot with little traffic looks idle. Optionally set a budget alert at a small amount.
2. **Create an SSH key on your Mac** for this server only:
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/neponix_oracle -C neponix-oracle
   ```
3. **Create the VM:** Compute → Instances → Create.
   - Image: **Canonical Ubuntu 24.04** (not "Minimal").
   - Shape: **Ampere → VM.Standard.A1.Flex**, 2 OCPU and 12 GB, or whatever is left of the free allowance if another project already uses part of it.
   - Networking: a new VCN with a **public subnet**, and **Assign a public IPv4 address**.
   - SSH keys: **paste** the contents of `~/.ssh/neponix_oracle.pub`.
   - Boot volume: 100 GB.
   - If the console reports "Out of capacity", retry later or pick another availability domain.
4. **Open the ports:** Networking → VCN → the subnet's **Security List** → Add Ingress Rules, source `0.0.0.0/0`:
   - TCP **80**;
   - TCP **443**;
   - UDP **443** (HTTP/3, optional).

   Port 22 is already open.
5. **Hostnames.**
   - **With a domain:** create DNS `A` records for `APP_DOMAIN` (for example `neponix.com.np` or `app.neponix…`) and `STUDIO_DOMAIN` (for example `studio.neponix…`), both pointing at the VM's public IP.
   - **Without a domain yet:** use `<ip-with-dashes>.sslip.io` and `studio.<ip-with-dashes>.sslip.io`. They resolve to the IP automatically and get real certificates.
6. **Send Claude:** the public IP, the hostnames, and an email address for certificate notices. No passwords.

## 2. Server setup (Claude does this over SSH)

```bash
ssh -i ~/.ssh/neponix_oracle ubuntu@<ip>
git clone <repo-url> neponix && cd neponix
bash deploy/bootstrap-vm.sh        # then log out and back in
cp deploy/.env.production.example deploy/.env.production
# fill in domains, email, and two random secrets (openssl rand ...), then:
chmod 600 deploy/.env.production
bash deploy/deploy.sh
docker compose -f deploy/compose.yml --env-file deploy/.env.production run --rm tools \
  node dist/scripts/create-staff.js --email <you> --name "<name>" --role owner   # prints a one-time password
bash deploy/backup.sh && bash deploy/restore-test.sh
```

**Getting the code onto the VM.** The repository has no remote yet. Pick one:
- **Push from the Mac over SSH (no GitHub needed):** create a bare repo on the VM (`git init --bare ~/neponix.git`), add it locally (`git remote add oracle ubuntu@<ip>:neponix.git`), `git push oracle main`, then clone it on the VM.
- **Private GitHub repo:** the VM needs a read-only **deploy key** (`ssh-keygen` on the VM, then GitHub → Settings → Deploy keys). GitHub also enables CI (`.github/workflows/ci.yml` already exists).

Either way, only **committed** code is deployed.

## 3. Offsite backups (after the first deploy)

1. In OCI, create an Object Storage bucket named `neponix-backups`.
2. Create a **Customer Secret Key**: Profile → Customer secret keys.
3. On the VM, run `rclone config` and add an S3 remote named `neponix-offsite`:
   - provider: Other;
   - endpoint: `https://<namespace>.compat.objectstorage.<region>.oraclecloud.com`.

`backup.sh` copies each night's files there automatically.

**Before public launch, also copy backups outside Oracle**, because a single provider is a single point of failure.

## Everyday operations

| Task | Command (on the VM, in the repo folder) |
|---|---|
| Deploy the latest `main` | `bash deploy/deploy.sh` |
| Logs | `docker compose -f deploy/compose.yml --env-file deploy/.env.production logs -f api` |
| Draw first-page previews for files uploaded before D-086 (once; safe to repeat) | `docker compose -f deploy/compose.yml --env-file deploy/.env.production exec api node dist/scripts/read-documents.js` |
| Restore test (monthly) | `bash deploy/restore-test.sh` |
| Roll back | `git checkout <previous-sha> && SKIP_PULL=1 bash deploy/deploy.sh`. Migrations only add things (D-058), so older code runs on the newer schema |

## Known gaps (tracked in the roadmap)

- No uptime alerts or error tracking yet.
- Media is on the VM's disk; object storage comes when uploads grow.
- The API's in-memory rate limiter is fine for one instance. Switch to `RATE_LIMIT_STORE=postgres` before running a second.
