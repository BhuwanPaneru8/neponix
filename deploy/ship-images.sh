#!/usr/bin/env bash
# Builds the production images on the Mac and loads them onto a small server that cannot build
# them itself (Oracle's free AMD micro, 1 GB RAM; D-127). Then deploys that exact commit there.
#   bash deploy/ship-images.sh <ssh-target> <APP_DOMAIN> [git-ref]
#   bash deploy/ship-images.sh ubuntu@203.0.113.7 203-0-113-7.sslip.io origin/main
# Only committed code ships: the images are built from a clean worktree of the ref (default origin/main).
# NO_DEPLOY=1 loads the images and checks out the commit without restarting anything.
set -euo pipefail
TARGET="${1:?Usage: bash deploy/ship-images.sh <ssh-target> <APP_DOMAIN> [git-ref]}"
APP_DOMAIN="${2:?Usage: bash deploy/ship-images.sh <ssh-target> <APP_DOMAIN> [git-ref]}"
REF="${3:-origin/main}"
PLATFORM="${PLATFORM:-linux/amd64}"
SSH_KEY="${SSH_KEY:-$HOME/.ssh/neponix_oracle}"
SSH_OPTS=(-i "$SSH_KEY" -o StrictHostKeyChecking=accept-new -o BatchMode=yes -o ConnectTimeout=15)
REPO="$(cd "$(dirname "$0")/.." && pwd)"

git -C "$REPO" fetch -q origin
SHA="$(git -C "$REPO" rev-parse --verify "$REF^{commit}")"
WORK="$(mktemp -d)/neponix-$SHA"
git -C "$REPO" worktree add --detach "$WORK" "$SHA" >/dev/null
trap 'git -C "$REPO" worktree remove --force "$WORK" >/dev/null 2>&1 || true' EXIT

echo "==> Building $PLATFORM images from ${SHA:0:7}"
docker buildx build --platform "$PLATFORM" -f "$WORK/deploy/Dockerfile.api" -t neponix-api:latest --load "$WORK"
docker buildx build --platform "$PLATFORM" -f "$WORK/deploy/Dockerfile.web" \
  --build-arg "VITE_SITE_URL=https://$APP_DOMAIN" -t neponix-web:latest --load "$WORK"

echo "==> Loading images on $TARGET"
docker save neponix-api:latest neponix-web:latest | gzip -1 | ssh "${SSH_OPTS[@]}" "$TARGET" 'gunzip | docker load'

echo "==> Checking out ${SHA:0:7} on the server"
ssh "${SSH_OPTS[@]}" "$TARGET" "cd ~/neponix && git fetch -q origin && git checkout -q --detach $SHA"

if [ "${NO_DEPLOY:-0}" = "1" ]; then echo "Images loaded; not deployed (NO_DEPLOY=1)."; exit 0; fi
echo "==> Deploying"
ssh "${SSH_OPTS[@]}" "$TARGET" "cd ~/neponix && SKIP_PULL=1 BUILD=0 bash deploy/deploy.sh"
