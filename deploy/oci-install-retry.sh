#!/usr/bin/env bash
# Installs and arms the Always Free Oracle Cloud setup on macOS:
#   1. Ensures SSH key (~/.ssh/neponix_oracle) exists
#   2. Provisions VCN, security list (22, 80, 443), and public subnet (deploy/oci-network.sh)
#   3. Provisions private offsite backup bucket + least-privilege IAM (deploy/oci-setup-backups.sh)
#   4. Installs macOS LaunchAgent (~/.oci/neponix-retry.sh + com.neponix.oci-retry.plist)
#      to retry A1 Free Tier launch every 6 minutes, automatically deploy & enable HTTPS once created,
#      save the live URLs to ~/.oci/neponix-server.txt, and unload itself when live.
#   5. Runs one immediate launch attempt right away.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
OCI_DIR="$HOME/.oci"
SSH_KEY="$HOME/.ssh/neponix_oracle"
RETRY_SCRIPT="$OCI_DIR/neponix-retry.sh"
PLIST="$HOME/Library/LaunchAgents/com.neponix.oci-retry.plist"
LABEL="com.neponix.oci-retry"
ACME_EMAIL="${ACME_EMAIL:-$(git -C "$REPO_DIR" config user.email 2>/dev/null || true)}"
: "${ACME_EMAIL:?set ACME_EMAIL or git config user.email for HTTPS certificate notices}"

mkdir -p "$HOME/.ssh" "$OCI_DIR" "$HOME/Library/LaunchAgents"
chmod 700 "$HOME/.ssh" "$OCI_DIR"

if [ ! -f "$SSH_KEY" ]; then
  echo "==> Creating SSH key $SSH_KEY"
  ssh-keygen -t ed25519 -f "$SSH_KEY" -N "" -C "neponix-oracle"
fi

echo "==> Step 1: Oracle Cloud networking (VCN + public subnet + 22/80/443 security list)"
bash "$REPO_DIR/deploy/oci-network.sh" >/dev/null

echo "==> Step 2: Private offsite backup bucket + least-privilege IAM"
bash "$REPO_DIR/deploy/oci-setup-backups.sh"

echo "==> Step 3: Installing background LaunchAgent ($LABEL)"
{
  printf '#!/usr/bin/env bash\n'
  printf 'set -uo pipefail\n'
  printf 'export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"\n'
  printf 'export SUPPRESS_LABEL_WARNING=True PYTHONWARNINGS=ignore\n'
  printf 'export ACME_EMAIL=%q\n' "$ACME_EMAIL"
  printf 'REPO_DIR=%q\n' "$REPO_DIR"
  printf 'OCI_DIR=%q\n' "$OCI_DIR"
  printf 'PLIST=%q\n' "$PLIST"
} > "$RETRY_SCRIPT"
cat >> "$RETRY_SCRIPT" <<'EOF'

LOCK_DIR="$OCI_DIR/neponix-retry.lock"
SERVER_INFO="$OCI_DIR/neponix-server.txt"
PROVISION_LOG="$OCI_DIR/neponix-provision.log"

if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  exit 0
fi
trap 'rmdir "$LOCK_DIR" 2>/dev/null || true' EXIT

# Stagger away from other retry agents on the 300s boundary to avoid TooManyRequests.
if [ "${NO_JITTER:-0}" != "1" ]; then
  sleep $((15 + RANDOM % 35))
fi

T="${OCI_TENANCY:-$(grep '^tenancy' "$OCI_DIR/config" | head -1 | cut -d= -f2)}"

MAX_ATTEMPTS=1 bash "$REPO_DIR/deploy/oci-launch.sh" || true

INSTANCE_ID="$(oci compute instance list -c "$T" --display-name neponix \
  --query "data[?\"lifecycle-state\"=='RUNNING'].id | [0]" --raw-output 2>/dev/null || true)"

if [[ "$INSTANCE_ID" == ocid1.instance* ]]; then
  PUBLIC_IP="$(oci compute instance list-vnics --instance-id "$INSTANCE_ID" \
    --query 'data[0]."public-ip"' --raw-output 2>/dev/null || true)"
  if [ -n "$PUBLIC_IP" ] && [ "$PUBLIC_IP" != "null" ]; then
    DASHED_IP="${PUBLIC_IP//./-}"
    APP_DOMAIN="${DASHED_IP}.sslip.io"
    STUDIO_DOMAIN="studio.${DASHED_IP}.sslip.io"
    # While Neponix is live on the 1 GB micro (D-127), the Arm server is announced, not deployed:
    # moving the live database to it is a deliberate step (operations runbook, "Move to the Arm server").
    if [ -f "$OCI_DIR/neponix-micro.txt" ]; then
      echo "$(date '+%Y-%m-%d %H:%M:%S') Arm server ready at $PUBLIC_IP; Neponix is on the micro, so it was not deployed" >> "$PROVISION_LOG"
      osascript -e "display notification \"Arm server ready at $PUBLIC_IP: time to move Neponix off the micro\" with title \"Neponix upgrade ready\" sound name \"Glass\"" 2>/dev/null || true
      launchctl bootout "gui/$(id -u)" "$PLIST" 2>/dev/null || true
    elif bash "$REPO_DIR/deploy/oci-provision-vm.sh" "$PUBLIC_IP" "$APP_DOMAIN" "$STUDIO_DOMAIN" >> "$PROVISION_LOG" 2>&1; then
      (
        umask 077
        cat > "$SERVER_INFO" <<INFO
PUBLIC_IP=$PUBLIC_IP
INSTANCE_ID=$INSTANCE_ID
APP_URL=https://$APP_DOMAIN
STUDIO_URL=https://$STUDIO_DOMAIN
PROVISIONED_AT=$(date -u +%Y-%m-%dT%H:%M:%SZ)
INFO
      )
      osascript -e "display notification \"Neponix is LIVE at https://$APP_DOMAIN\" with title \"Neponix hosting ready\" sound name \"Glass\"" 2>/dev/null || true
      launchctl bootout "gui/$(id -u)" "$PLIST" 2>/dev/null || true
    fi
  fi
fi
EOF
chmod 700 "$RETRY_SCRIPT"

cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>$RETRY_SCRIPT</string>
  </array>
  <key>StartInterval</key><integer>360</integer>
  <key>RunAtLoad</key><false/>
  <key>StandardOutPath</key><string>$OCI_DIR/neponix-retry.launchd.log</string>
  <key>StandardErrorPath</key><string>$OCI_DIR/neponix-retry.launchd.log</string>
</dict>
</plist>
EOF

launchctl bootout "gui/$(id -u)" "$PLIST" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "LaunchAgent loaded: $LABEL (retries every 360s)"

echo "==> Step 4: Running one immediate launch attempt now"
MAX_ATTEMPTS=1 NO_JITTER=1 bash "$RETRY_SCRIPT"

if [ -f "$OCI_DIR/neponix-server.txt" ]; then
  echo ""
  echo "=== Neponix provisioned and LIVE ==="
  cat "$OCI_DIR/neponix-server.txt"
else
  echo ""
  echo "Armed and retrying every 6 minutes in the background."
  echo "Recent launch log:"
  tail -n 5 "$OCI_DIR/neponix-launch.log" 2>/dev/null || true
  echo "Monitor: tail -f ~/.oci/neponix-launch.log ~/.oci/neponix-provision.log"
fi
