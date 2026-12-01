#!/usr/bin/env bash
# End-to-end provisioning & deployment of a fresh Oracle Cloud Ubuntu 24.04 (arm64) VM (ADR-0002):
#   bash deploy/oci-provision-vm.sh <PUBLIC_IP> [APP_DOMAIN] [STUDIO_DOMAIN]
# Without custom domains, defaults to <ip-dashes>.sslip.io and studio.<ip-dashes>.sslip.io (free Let's Encrypt HTTPS).
# Never echoes secrets or passwords to logs.
set -euo pipefail

PUBLIC_IP="${1:?Usage: bash deploy/oci-provision-vm.sh <PUBLIC_IP> [APP_DOMAIN] [STUDIO_DOMAIN]}"
DASHED_IP="${PUBLIC_IP//./-}"
APP_DOMAIN="${2:-${DASHED_IP}.sslip.io}"
STUDIO_DOMAIN="${3:-studio.${DASHED_IP}.sslip.io}"
ACME_EMAIL="${ACME_EMAIL:?set ACME_EMAIL to the address that should receive certificate notices}"
SSH_KEY="${SSH_KEY:-$HOME/.ssh/neponix_oracle}"
RCLONE_CONF="${RCLONE_CONF:-$HOME/.oci/neponix-rclone.conf}"
REPO_URL="${REPO_URL:-https://github.com/BhuwanPaneru8/neponix.git}"
SSH_OPTS=(-i "$SSH_KEY" -o StrictHostKeyChecking=accept-new -o BatchMode=yes -o ConnectTimeout=15)

echo "==> Waiting for SSH on ubuntu@$PUBLIC_IP"
ready=0
for _ in $(seq 1 36); do
  if ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" "true" >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 5
done
[ "$ready" = "1" ] || { echo "Timed out waiting for SSH on $PUBLIC_IP" >&2; exit 1; }

echo "==> Cloning/updating repository and bootstrapping VM (Docker, firewall, swap, nightly backup cron)"
ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" bash -s -- "$REPO_URL" <<'REMOTE_BOOT'
set -euo pipefail
REPO_URL="$1"
if [ ! -d "$HOME/neponix/.git" ]; then
  git clone "$REPO_URL" "$HOME/neponix"
else
  git -C "$HOME/neponix" pull --ff-only
fi
bash "$HOME/neponix/deploy/bootstrap-vm.sh"
REMOTE_BOOT

if [ -s "$RCLONE_CONF" ]; then
  echo "==> Installing offsite backup config (~/.config/rclone/rclone.conf)"
  ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" \
    'mkdir -p "$HOME/.config/rclone" && chmod 700 "$HOME/.config/rclone" && umask 077 && cat > "$HOME/.config/rclone/rclone.conf" && chmod 600 "$HOME/.config/rclone/rclone.conf"' \
    < "$RCLONE_CONF"
fi

echo "==> Generating production env (if missing) and deploying stack"
# Fresh SSH session ensures the ubuntu user has the docker group from bootstrap-vm.sh.
ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" bash -s -- "$APP_DOMAIN" "$STUDIO_DOMAIN" "$ACME_EMAIL" <<'REMOTE_DEPLOY'
set -euo pipefail
APP_DOMAIN="$1"
STUDIO_DOMAIN="$2"
ACME_EMAIL="$3"
ENV_FILE="$HOME/neponix/deploy/.env.production"
if [ ! -s "$ENV_FILE" ]; then
  umask 077
  PG_PW="$(openssl rand -base64 48 | tr -d '/+=' | cut -c1-48)"
  AUTH_SEC="$(openssl rand -base64 48 | tr -d '/+=' | cut -c1-48)"
  cat > "$ENV_FILE" <<EOF
APP_DOMAIN=$APP_DOMAIN
STUDIO_DOMAIN=$STUDIO_DOMAIN
ACME_EMAIL=$ACME_EMAIL
POSTGRES_PASSWORD=$PG_PW
BETTER_AUTH_SECRET=$AUTH_SEC
EOF
  chmod 600 "$ENV_FILE"
fi
bash "$HOME/neponix/deploy/deploy.sh"
REMOTE_DEPLOY

echo "==> Waiting for HTTPS endpoints (Caddy Let's Encrypt certificate)"
https_ok=0
for _ in $(seq 1 18); do
  if curl -fsS --max-time 10 "https://${APP_DOMAIN}/v1/health/ready" >/dev/null 2>&1 \
    && curl -fsSI --max-time 10 "https://${STUDIO_DOMAIN}/" >/dev/null 2>&1; then
    https_ok=1
    break
  fi
  sleep 5
done
[ "$https_ok" = "1" ] || { echo "HTTPS endpoints did not respond within 90s for $APP_DOMAIN / $STUDIO_DOMAIN" >&2; exit 1; }

echo "==> Running backup + offsite upload + restore test"
ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" \
  'bash "$HOME/neponix/deploy/backup.sh" && bash "$HOME/neponix/deploy/restore-test.sh"'

cat <<SUMMARY

Neponix is LIVE (100% Always Free):
  Public IP: $PUBLIC_IP
  Student:   https://$APP_DOMAIN
  Studio:    https://$STUDIO_DOMAIN

Create your owner staff account (prints a one-time password in your terminal):
  ssh -i "$SSH_KEY" ubuntu@$PUBLIC_IP "cd ~/neponix && docker compose -f deploy/compose.yml --env-file deploy/.env.production run --rm tools node dist/scripts/create-staff.js --email $ACME_EMAIL --name 'Founder' --role owner"
SUMMARY
