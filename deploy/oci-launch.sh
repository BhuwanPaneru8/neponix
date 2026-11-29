#!/usr/bin/env bash
# Launches the Neponix server on Oracle Cloud (ADR-0002), retrying while Oracle reports
# "Out of host capacity". Creates at most ONE instance named "neponix" and stops once it exists.
# Size: 1 OCPU / 6 GB Ampere A1, which fits inside the Always Free allowance next to another
# project's 1 OCPU / 6 GB, so a Pay As You Go account is never charged for it.
#   bash deploy/oci-launch.sh            # retries every WAIT seconds (default 300)
#   MAX_ATTEMPTS=1 bash deploy/oci-launch.sh
set -uo pipefail
export SUPPRESS_LABEL_WARNING=True PYTHONWARNINGS=ignore
T="${OCI_TENANCY:-$(grep '^tenancy' ~/.oci/config | head -1 | cut -d= -f2)}"
AD="${OCI_AD:-$(oci iam availability-domain list -c "$T" --query 'data[0].name' --raw-output)}"
KEY="${SSH_PUBKEY:-$HOME/.ssh/neponix_oracle.pub}"
WAIT="${WAIT:-300}"
MAX_ATTEMPTS="${MAX_ATTEMPTS:-0}"   # 0 = until it succeeds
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

  out=$(oci compute instance launch -c "$T" --availability-domain "$AD" --display-name neponix \
    --shape VM.Standard.A1.Flex --shape-config '{"ocpus":1,"memoryInGBs":6}' \
    --image-id "$IMAGE" --subnet-id "$SUBNET" --assign-public-ip true \
    --boot-volume-size-in-gbs 50 --ssh-authorized-keys-file "$KEY" \
    --query 'data.id' --raw-output 2>&1)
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
