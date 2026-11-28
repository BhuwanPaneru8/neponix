# ADR-0002: Hosting on Oracle Cloud (Always Free) for staging and pilot

- **Status:** Accepted (founder chose Oracle, 2026-11-28; the design is delegated)
- **Supersedes:** the open hosting question in D-030
- **Decision log:** D-064

## Context

Neponix needs a staging environment and a pilot environment before February 2027. Costs must stay near zero until the product shows real learning value (charter §3.2 and Part K). The founder chose **Oracle Cloud Infrastructure (OCI) Always Free**.

Facts verified on 2026-11-28; recheck them before relying on them:
- **Arm compute.** Always Free includes Ampere A1 (arm64) compute. Several reports in mid-2026 say the allowance was **halved to 2 OCPUs and 12 GB RAM in total** (previously 4 and 24). Going over the allowance disables the A1 instances, and they are deleted after 30 days unless the account is upgraded.
- **Idle reclamation.** Oracle may reclaim an instance it treats as idle: under 20% CPU at the 95th percentile over 7 days, with network and memory thresholds too. A low-traffic pilot will look idle. Older Oracle notices say this applies only to **unpaid** Free Tier accounts. Upgrading to Pay As You Go keeps Always Free resources at no charge.
- **Other free resources.** About 200 GB of block storage and a small object storage allowance. There is no SLA.

## Decision

**One Ampere A1 VM running Docker Compose.** It hosts the whole platform: the modular monolith, as ADR-0001 intends.

```
Internet ──443──► Caddy (TLS, static apps, security headers)
                    ├─ app domain     → student PWA files;  /v1/* → api:4010
                    └─ studio domain  → Studio files;       /v1/* → api:4010
                  api (Node 24, Fastify)  ──►  postgres:16 (private network only)
                  volumes: pgdata, media, caddy certs;  nightly backups → disk + offsite copy
```

- **VM:** Ubuntu 24.04 (arm64), 2 OCPUs and 12 GB, a 100 GB boot volume, in the region closest to Nepal that the tenancy has (Mumbai or Hyderabad).
- **Same origin for the API.** Each app calls `/v1` on its own host, so there is no cross-site cookie and no CORS in normal use. `CORS_ORIGINS` lists both hosts for Better Auth's origin check.
- **TLS:** Caddy with automatic Let's Encrypt certificates. Without a domain yet, use `<ip>.sslip.io` hostnames for staging.
- **Database:** Postgres 16 in a container, never exposed to the internet. Migrations run with `node dist/scripts/migrate.js`, using the migration files and snapshots from D-058.
- **Media:** local disk on a Docker volume (the existing `LocalStorage` adapter). Object storage, using OCI's S3-compatible API, is the next step once usage grows. The adapter interface already allows it.
- **Backups:**
  - Nightly `pg_dump -Fc` and a media archive, kept 14 days on the VM.
  - When `rclone` is configured, they are copied offsite to OCI Object Storage.
  - `restore-test.sh` restores the latest dump into a scratch database and checks it. **Run it after the first backup and monthly.**
- **Deploy:** on the VM, `git pull`, `docker compose build`, run migrations, `up -d`, then a health check (`deploy/deploy.sh`). Images build on the VM, which is also arm64, so no registry is needed. CI-driven deploys come later.
- **Firewall:** OCI security list and `iptables` allow only 22, 80 and 443. Password SSH is disabled. Automatic security updates are on.

## Options considered

| Option | Why not (now) |
|---|---|
| OCI Free with managed services (Autonomous DB) | Autonomous DB is Oracle Database, not PostgreSQL; ADR-0001 stays on Postgres |
| Kubernetes (OKE) | Far more complexity than one small VM needs (charter §3.3) |
| Paid VPS or managed Postgres (other provider) | Costs money before the pilot proves value; we can move later, since everything is containers plus `pg_dump` |

## Consequences and risks

- **No SLA, one VM, one provider.** This is acceptable for staging and a pilot, but **not** proof of production readiness (charter Part M). Backups must also be copied off OCI before public launch.
- **Reclamation risk.** **We strongly recommend upgrading the tenancy to Pay As You Go** (a card is required; Always Free usage stays free). This is the founder's decision because it involves payment details.
- **Capacity.** A1 capacity is often unavailable in popular regions, so creating the VM can take retries.
- **Resource split.** The free A1 allowance is shared by every VM in the tenancy. If another project already uses part of it, Neponix gets the remainder.
- **Missing pieces.** Error tracking, uptime alerts and an SMS gateway are not part of this ADR. Uptime alerts are next. SMS is needed for verified guardian consent (D-057).

## Sources
- Oracle, Always Free resources: https://docs.oracle.com/iaas/Content/FreeTier/resourceref.htm
- Linux Today, A1 allowance cut: https://www.linuxtoday.com/blog/oracle-quietly-cuts-free-tier-ampere-a1-resources-in-half/
- InfoQ, free tier limits (2026): https://infoq.com/news/2026/07/oracle-cloud-free-tier-limits/
