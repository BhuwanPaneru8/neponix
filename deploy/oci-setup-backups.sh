#!/usr/bin/env bash
# Idempotently sets up Always Free offsite backups on Oracle Cloud (ADR-0002, SR-10, SR-11):
# - Private bucket `neponix-backups` (NoPublicAccess, Standard tier, within 20 GB Always Free)
# - 14-day Object Lifecycle Policy (auto-deletes old dumps after 14 days, matching local retention)
# - Least-privilege Identity Domain user `neponix-backup`, group `neponix-backup-group`, and policy
#   `neponix-backup-policy` scoped strictly to `neponix-backups`
# - `~/.oci/neponix-rclone.conf` (chmod 600) with a Customer Secret Key (never printed to stdout)
set -euo pipefail
export SUPPRESS_LABEL_WARNING=True PYTHONWARNINGS=ignore

PROFILE="${OCI_PROFILE:-DEFAULT}"
CONFIG_FILE="${OCI_CONFIG_FILE:-$HOME/.oci/config}"
RCLONE_CONF="${RCLONE_CONF:-$HOME/.oci/neponix-rclone.conf}"
BUCKET="${BACKUP_BUCKET:-neponix-backups}"
USER_NAME="neponix-backup"
# Needed only the first time, when the backup user is created (Oracle requires an email).
BACKUP_USER_EMAIL="${BACKUP_USER_EMAIL:-}"
GROUP_NAME="neponix-backup-group"
POLICY_NAME="neponix-backup-policy"
OCI=(oci --profile "$PROFILE")

read_cfg() {
  awk -v prof="[$PROFILE]" -v key="$1" '
    $0 == prof { in_sec = 1; next }
    /^\[/ { in_sec = 0 }
    in_sec && $0 ~ "^" key "=" { sub("^" key "=", ""); print; exit }
  ' "$CONFIG_FILE"
}

T="${OCI_TENANCY:-$(read_cfg tenancy)}"
REGION="${OCI_REGION:-$(read_cfg region)}"
REGION="${REGION:-ap-hyderabad-1}"
[ -n "$T" ] || { echo "Could not find tenancy OCID in $CONFIG_FILE [$PROFILE]" >&2; exit 1; }

NS="$("${OCI[@]}" os ns get --query 'data' --raw-output)"
DOMAIN_URL="$("${OCI[@]}" iam domain list -c "$T" --query "data[?\"display-name\"=='Default'].url | [0]" --raw-output)"
[ -n "$NS" ] && [ -n "$DOMAIN_URL" ] && [ "$DOMAIN_URL" != "null" ] || {
  echo "Could not resolve Object Storage namespace or Default Identity Domain URL" >&2
  exit 1
}

echo "==> Private bucket: $BUCKET (namespace $NS, region $REGION)"
if ! "${OCI[@]}" os bucket get --namespace-name "$NS" --bucket-name "$BUCKET" >/dev/null 2>&1; then
  "${OCI[@]}" os bucket create -c "$T" --namespace-name "$NS" --name "$BUCKET" \
    --public-access-type NoPublicAccess --storage-tier Standard >/dev/null
  echo "Created private bucket $BUCKET"
else
  "${OCI[@]}" os bucket update --namespace-name "$NS" --bucket-name "$BUCKET" \
    --public-access-type NoPublicAccess >/dev/null
  echo "Verified private bucket $BUCKET"
fi

echo "==> 14-day Object Lifecycle Policy (SR-11 retention limit)"
"${OCI[@]}" os object-lifecycle-policy put --namespace-name "$NS" --bucket-name "$BUCKET" --force \
  --items '[{"name":"delete-after-14-days","action":"DELETE","timeAmount":14,"timeUnit":"DAYS","isEnabled":true}]' >/dev/null

echo "==> Least-privilege IAM user ($USER_NAME), group ($GROUP_NAME), policy ($POLICY_NAME)"
USER_JSON="$("${OCI[@]}" identity-domains users list --endpoint "$DOMAIN_URL" \
  --filter "userName eq \"$USER_NAME\"" --output json 2>/dev/null || echo '{"data":{"resources":[]}}')"
read -r USER_SCIM_ID USER_OCID < <(printf '%s' "$USER_JSON" | python3 -c '
import json, sys
res = json.load(sys.stdin).get("data", {}).get("resources", [])
print(res[0].get("id", "") if res else "", res[0].get("ocid", "") if res else "")
')

if [ -z "$USER_SCIM_ID" ]; then
  [ -n "$BACKUP_USER_EMAIL" ] || { echo "Set BACKUP_USER_EMAIL to create the $USER_NAME user" >&2; exit 1; }
  CREATED_USER="$("${OCI[@]}" identity-domains user create --endpoint "$DOMAIN_URL" \
    --schemas '["urn:ietf:params:scim:schemas:core:2.0:User"]' \
    --user-name "$USER_NAME" \
    --display-name "Neponix Backup" \
    --name '{"givenName":"Neponix","familyName":"Backup"}' \
    --emails "[{\"primary\":true,\"type\":\"work\",\"value\":\"$BACKUP_USER_EMAIL\"}]" \
    --active true --output json)"
  read -r USER_SCIM_ID USER_OCID < <(printf '%s' "$CREATED_USER" | python3 -c '
import json, sys
d = json.load(sys.stdin).get("data", {})
print(d.get("id", ""), d.get("ocid", ""))
')
  echo "Created Identity Domain user $USER_NAME"
fi
[ -n "$USER_SCIM_ID" ] && [ -n "$USER_OCID" ] || { echo "Failed to resolve $USER_NAME OCID" >&2; exit 1; }

GROUP_JSON="$("${OCI[@]}" identity-domains groups list --endpoint "$DOMAIN_URL" \
  --filter "displayName eq \"$GROUP_NAME\"" --output json 2>/dev/null || echo '{"data":{"resources":[]}}')"
GROUP_SCIM_ID="$(printf '%s' "$GROUP_JSON" | python3 -c '
import json, sys
res = json.load(sys.stdin).get("data", {}).get("resources", [])
print(res[0].get("id", "") if res else "")
')"

if [ -z "$GROUP_SCIM_ID" ]; then
  "${OCI[@]}" identity-domains group create --endpoint "$DOMAIN_URL" \
    --schemas '["urn:ietf:params:scim:schemas:core:2.0:Group"]' \
    --display-name "$GROUP_NAME" \
    --members "[{\"type\":\"User\",\"value\":\"$USER_SCIM_ID\"}]" >/dev/null
  echo "Created Identity Domain group $GROUP_NAME"
fi

POLICY_ID="$("${OCI[@]}" iam policy list -c "$T" --query "data[?name=='$POLICY_NAME'].id | [0]" --raw-output 2>/dev/null || true)"
STATEMENTS="[
  \"Allow group 'Default'/'$GROUP_NAME' to read buckets in tenancy where target.bucket.name='$BUCKET'\",
  \"Allow group 'Default'/'$GROUP_NAME' to manage objects in tenancy where target.bucket.name='$BUCKET'\"
]"
if [ -z "$POLICY_ID" ] || [ "$POLICY_ID" = "null" ]; then
  "${OCI[@]}" iam policy create -c "$T" --name "$POLICY_NAME" \
    --description "Least-privilege backup access for $BUCKET only" \
    --statements "$STATEMENTS" >/dev/null
  echo "Created bucket-scoped IAM policy $POLICY_NAME"
else
  "${OCI[@]}" iam policy update --policy-id "$POLICY_ID" --force --version-date "" --statements "$STATEMENTS" >/dev/null
  echo "Updated bucket-scoped IAM policy $POLICY_NAME"
fi

if [ ! -s "$RCLONE_CONF" ]; then
  echo "==> Generating Customer Secret Key -> $RCLONE_CONF (chmod 600)"
  mkdir -p "$(dirname "$RCLONE_CONF")"
  (
    umask 077
    "${OCI[@]}" iam customer-secret-key create --user-id "$USER_OCID" \
      --display-name "neponix-vm-backup-$(date +%Y%m%d)" --output json \
    | RCLONE_OUT="$RCLONE_CONF" S3_REGION="$REGION" S3_NS="$NS" python3 -c '
import json, os, sys
d = json.load(sys.stdin).get("data", {})
ak, sk = d.get("id", ""), d.get("key", "")
if not ak or not sk:
    raise SystemExit("Missing Customer Secret Key fields from OCI response")
conf = f"""[neponix-offsite]
type = s3
provider = Other
env_auth = false
access_key_id = {ak}
secret_access_key = {sk}
region = {os.environ["S3_REGION"]}
endpoint = https://{os.environ["S3_NS"]}.compat.objectstorage.{os.environ["S3_REGION"]}.oraclecloud.com
acl = private
"""
with open(os.environ["RCLONE_OUT"], "w", encoding="utf-8") as f:
    f.write(conf)
os.chmod(os.environ["RCLONE_OUT"], 0o600)
'
  )
else
  chmod 600 "$RCLONE_CONF"
  echo "Using existing $RCLONE_CONF"
fi

if command -v rclone >/dev/null 2>&1; then
  echo "==> Verifying rclone offsite bucket access"
  for attempt in 1 2 3; do
    if rclone lsd --config "$RCLONE_CONF" "neponix-offsite:$BUCKET" >/dev/null 2>&1; then
      echo "Offsite bucket access verified (neponix-offsite:$BUCKET)"
      exit 0
    fi
    sleep 5
  done
  echo "Note: rclone check did not succeed yet (IAM policies can take ~30s to propagate)" >&2
fi
