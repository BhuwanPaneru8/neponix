#!/usr/bin/env bash
# Launches the Neponix server on Oracle Cloud (ADR-0002), retrying while Oracle reports
# "Out of host capacity". Creates at most ONE instance named "neponix" and stops once it exists.
# Size (D-119): start small (1 OCPU / 6 GB, then 1 OCPU / 2 GB) because Hyderabad rarely has room
# for more, then resize up to the whole free allowance, 4 OCPU / 24 GB, in the console
# (Compute -> Instance -> Edit shape) without rebuilding. Boot volume 100 GB.
#   bash deploy/oci-launch.sh            # retries every WAIT seconds (default 300)
#   MAX_ATTEMPTS=1 bash deploy/oci-launch.sh
#   SIZES="2:12" BOOT_GB=50 bash deploy/oci-launch.sh
set -uo pipefail
export SUPPRESS_LABEL_WARNING=True PYTHONWARNINGS=ignore
T="${OCI_TENANCY:-$(grep '^tenancy' ~/.oci/config | head -1 | cut -d= -f2)}"
AD="${OCI_AD:-$(oci iam availability-domain list -c "$T" --query 'data[0].name' --raw-output)}"
KEY="${SSH_PUBKEY:-$HOME/.ssh/neponix_oracle.pub}"
WAIT="${WAIT:-300}"
MAX_ATTEMPTS="${MAX_ATTEMPTS:-0}"   # 0 = until it succeeds
SIZES="${SIZES:-1:6 1:2}"           # OCPU:GB, small first (D-119): small asks find room sooner; resize up later
BOOT_GB="${BOOT_GB:-100}"
LOG="${LOG:-$HOME/.oci/neponix-launch.log}"
DIR="$(cd "$(dirname "$0")" && pwd)"

log() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*" | tee -a "$LOG"; }

SUBNET="$(bash "$DIR/oci-network.sh" 2>/dev/null | tail -1)"
IMAGE="$(oci compute image list -c "$T" --operating-system 'Canonical Ubuntu' --operating-system-version '24.04' \
  --shape VM.Standard.A1.Flex --sort-by TIMECREATED --sort-order DESC --query 'data[0].id' --raw-output)"
[[ "$SUBNET" == ocid1.subnet* && "$IMAGE" == ocid1.image* ]] || { log "missing subnet or image"; exit 2; }

existing() {
  oci compute instance list -c "$T" --display-name neponix \
    --query "data[?\"lifecycle-state\"!='TERMINATED' && \"lifecycle-state\"!='TERMINATING'].id | [0]" --raw-output 2>/dev/null
}

attempt=0
while :; do
  attempt=$((attempt + 1))
  id="$(existing)"
  if [[ "$id" == ocid1.instance* ]]; then log "neponix already exists: $id"; break; fi

  out=""
  for size in $SIZES; do
    ocpus="${size%%:*}"; mem="${size##*:}"
    out=$(oci compute instance launch -c "$T" --availability-domain "$AD" --display-name neponix \
      --shape VM.Standard.A1.Flex --shape-config "{\"ocpus\":$ocpus,\"memoryInGBs\":$mem}" \
      --image-id "$IMAGE" --subnet-id "$SUBNET" --assign-public-ip true \
      --boot-volume-size-in-gbs "$BOOT_GB" --ssh-authorized-keys-file "$KEY" \
      --query 'data.id' --raw-output 2>&1)
    [[ "$out" == ocid1.instance* ]] && { log "launched at $ocpus OCPU / $mem GB"; break; }
    # Only a capacity shortage is worth trying smaller; any other error is reported below.
    echo "$out" | grep -q "Out of host capacity" || break
    sleep 20   # spaced out: Oracle rate-limits launch calls per tenancy
  done
  if [[ "$out" == ocid1.instance* ]]; then
    log "CREATED: $out"
    for _ in $(seq 1 40); do
      st=$(oci compute instance get --instance-id "$out" --query 'data."lifecycle-state"' --raw-output 2>/dev/null)
      [ "$st" = "RUNNING" ] && break
      sleep 15
    done
    ip=$(oci compute instance list-vnics --instance-id "$out" --query 'data[0]."public-ip"' --raw-output 2>/dev/null)
    log "STATE=$st PUBLIC_IP=$ip"
    osascript -e "display notification \"neponix is $st at $ip\" with title \"Neponix server created\" sound name \"Glass\"" 2>/dev/null
    exit 0
  fi

  code=$(echo "$out" | grep -o '"code": "[^"]*"' | head -1)
  msg=$(echo "$out" | grep -o '"message": "[^"]*"' | head -1)
  log "attempt $attempt: $code $msg"
  if echo "$out" | grep -q -e LimitExceeded -e NotAuthorized -e InvalidParameter -e NotAuthenticated; then
    log "Stopping: this error needs a fix, not a retry."; exit 2
  fi
  if [ "$MAX_ATTEMPTS" -gt 0 ] && [ "$attempt" -ge "$MAX_ATTEMPTS" ]; then exit 1; fi
  echo "$out" | grep -q TooManyRequests && sleep 120
  sleep "$WAIT"
done
