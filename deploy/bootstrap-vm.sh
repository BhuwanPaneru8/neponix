#!/usr/bin/env bash
# One-time setup of a fresh Ubuntu 24.04 (arm64) Oracle VM for Neponix (ADR-0002).
# Run as the default `ubuntu` user:  bash deploy/bootstrap-vm.sh
set -euo pipefail

echo "==> System updates and automatic security patches"
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get upgrade -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y ca-certificates curl git unattended-upgrades fail2ban rclone
sudo dpkg-reconfigure -f noninteractive unattended-upgrades

echo "==> Docker Engine + Compose plugin (official repository)"
if ! command -v docker >/dev/null; then
  sudo install -m 0755 -d /etc/apt/keyrings
  sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
    | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null
  sudo apt-get update -y
  sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
  sudo usermod -aG docker "$USER"
fi

echo "==> Open HTTP/HTTPS in the host firewall (Oracle images block them by default)"
for port in 80 443; do
  if ! sudo iptables -C INPUT -p tcp --dport "$port" -j ACCEPT 2>/dev/null; then
    sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport "$port" -j ACCEPT
  fi
done
if ! sudo iptables -C INPUT -p udp --dport 443 -j ACCEPT 2>/dev/null; then
  sudo iptables -I INPUT 6 -p udp --dport 443 -j ACCEPT
fi
if command -v netfilter-persistent >/dev/null; then
  sudo netfilter-persistent save
fi

echo "==> SSH: keys only"
sudo sed -i 's/^#\?PasswordAuthentication .*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo systemctl reload ssh

# Swap protects image builds on a small VM: 4 GB when RAM is under 4 GB (1 OCPU / 2 GB launch, D-119).
SWAP_GB=2
[ "$(awk '/MemTotal/{print int($2/1048576)}' /proc/meminfo)" -lt 4 ] && SWAP_GB=4
echo "==> ${SWAP_GB} GB swap"
if [ ! -f /swapfile ]; then
  sudo fallocate -l "${SWAP_GB}G" /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi

echo "==> Backup directory and nightly job (02:30 Nepal time = 20:45 UTC)"
sudo mkdir -p /var/backups/neponix && sudo chown "$USER" /var/backups/neponix
REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
# A fresh VM has no crontab: `crontab -l` and `grep -v` both exit 1, which would stop this script (set -e).
( { crontab -l 2>/dev/null || true; } | { grep -v neponix-backup || true; }; echo "45 20 * * * $REPO_DIR/deploy/backup.sh >> /var/backups/neponix/backup.log 2>&1 # neponix-backup" ) | crontab -

echo "Done. Log out and back in (docker group), create deploy/.env.production, then run deploy/deploy.sh"
