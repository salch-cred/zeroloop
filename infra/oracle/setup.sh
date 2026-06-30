#!/bin/bash
# Zeroloop — Oracle Cloud ARM Free Tier Setup Script
# Tested on Ubuntu 22.04 ARM (4 vCPU, 24GB RAM)
set -e

echo "🚀 Setting up Zeroloop on Oracle Cloud..."

# Update system
sudo apt-get update && sudo apt-get upgrade -y

# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo apt-get install -y docker-compose-plugin

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
npm install -g pnpm

# Install Python 3.11
sudo apt-get install -y python3.11 python3.11-venv python3-pip

# Install Caddy (auto-HTTPS)
sudo apt-get install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt-get update && sudo apt-get install -y caddy

# Open firewall
sudo iptables -I INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT -p tcp --dport 443 -j ACCEPT

echo "✅ Setup complete! Next steps:"
echo "  1. Clone your repo: git clone https://github.com/salch-cred/zeroloop.git"
echo "  2. Copy .env.example to .env and fill in values"
echo "  3. Run: docker compose -f docker/docker-compose.yml up -d"
echo "  4. Start the API: cd apps/api && uvicorn main:app --host 0.0.0.0 --port 8000"
echo "  5. Build frontend: cd apps/web && pnpm build && pnpm start"
