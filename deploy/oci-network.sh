#!/usr/bin/env bash
# Creates the Neponix network on Oracle Cloud (ADR-0002), idempotently:
# VCN 10.20.0.0/16, internet gateway, default route, a security list allowing only
# SSH (22), HTTP (80) and HTTPS (443 TCP+UDP) in, and one public subnet 10.20.0.0/24.
# Needs a working `oci` CLI profile. Prints the subnet OCID on the last line.
set -euo pipefail
export SUPPRESS_LABEL_WARNING=True PYTHONWARNINGS=ignore
T="${OCI_TENANCY:-$(grep '^tenancy' ~/.oci/config | head -1 | cut -d= -f2)}"
NAME=neponix

find_one() { oci "$@" --query 'data[?"lifecycle-state"==`AVAILABLE`].id | [0]' --raw-output 2>/dev/null || true; }

VCN=$(find_one network vcn list -c "$T" --display-name "$NAME-vcn")
if [ -z "$VCN" ] || [ "$VCN" = "null" ]; then
  VCN=$(oci network vcn create -c "$T" --display-name "$NAME-vcn" --cidr-blocks '["10.20.0.0/16"]' \
    --dns-label neponix --wait-for-state AVAILABLE --query 'data.id' --raw-output)
fi
echo "vcn $VCN" >&2

IGW=$(find_one network internet-gateway list -c "$T" --vcn-id "$VCN" --display-name "$NAME-igw")
if [ -z "$IGW" ] || [ "$IGW" = "null" ]; then
  IGW=$(oci network internet-gateway create -c "$T" --vcn-id "$VCN" --display-name "$NAME-igw" \
    --is-enabled true --wait-for-state AVAILABLE --query 'data.id' --raw-output)
fi
echo "igw $IGW" >&2

RT=$(oci network vcn get --vcn-id "$VCN" --query 'data."default-route-table-id"' --raw-output)
oci network route-table update --rt-id "$RT" --force \
  --route-rules "[{\"destination\":\"0.0.0.0/0\",\"destinationType\":\"CIDR_BLOCK\",\"networkEntityId\":\"$IGW\"}]" >/dev/null
echo "route 0.0.0.0/0 -> igw" >&2

INGRESS='[
  {"protocol":"6","source":"0.0.0.0/0","tcpOptions":{"destinationPortRange":{"min":22,"max":22}},"description":"SSH"},
  {"protocol":"6","source":"0.0.0.0/0","tcpOptions":{"destinationPortRange":{"min":80,"max":80}},"description":"HTTP (redirects to HTTPS)"},
  {"protocol":"6","source":"0.0.0.0/0","tcpOptions":{"destinationPortRange":{"min":443,"max":443}},"description":"HTTPS"},
  {"protocol":"17","source":"0.0.0.0/0","udpOptions":{"destinationPortRange":{"min":443,"max":443}},"description":"HTTP/3"},
  {"protocol":"1","source":"0.0.0.0/0","icmpOptions":{"type":3,"code":4},"description":"Path MTU discovery"}
]'
EGRESS='[{"protocol":"all","destination":"0.0.0.0/0"}]'
SL=$(find_one network security-list list -c "$T" --vcn-id "$VCN" --display-name "$NAME-web")
if [ -z "$SL" ] || [ "$SL" = "null" ]; then
  SL=$(oci network security-list create -c "$T" --vcn-id "$VCN" --display-name "$NAME-web" \
    --ingress-security-rules "$INGRESS" --egress-security-rules "$EGRESS" \
    --wait-for-state AVAILABLE --query 'data.id' --raw-output)
else
  oci network security-list update --security-list-id "$SL" --force \
    --ingress-security-rules "$INGRESS" --egress-security-rules "$EGRESS" >/dev/null
fi
echo "security list $SL (22, 80, 443 only)" >&2

SUBNET=$(find_one network subnet list -c "$T" --vcn-id "$VCN" --display-name "$NAME-public")
if [ -z "$SUBNET" ] || [ "$SUBNET" = "null" ]; then
  SUBNET=$(oci network subnet create -c "$T" --vcn-id "$VCN" --display-name "$NAME-public" \
    --cidr-block 10.20.0.0/24 --dns-label web --route-table-id "$RT" \
    --security-list-ids "[\"$SL\"]" --prohibit-public-ip-on-vnic false \
    --wait-for-state AVAILABLE --query 'data.id' --raw-output)
fi
echo "$SUBNET"
