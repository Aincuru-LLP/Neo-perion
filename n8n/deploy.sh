#!/usr/bin/env bash
# ==============================================================================
# Aincuru n8n Production Deployment Script
# Domain: https://aincuru.com/n8n/
# ==============================================================================

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}======================================================${NC}"
echo -e "${BLUE}   Aincuru Production n8n Setup & Deployment         ${NC}"
echo -e "${BLUE}======================================================${NC}"

# 1. Check Docker Installation
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}[!] Docker not found. Installing Docker automatically...${NC}"
    curl -fsSL https://get.docker.com -o get-docker.sh
    sudo sh get-docker.sh
    rm -f get-docker.sh
    echo -e "${GREEN}[✓] Docker installed successfully.${NC}"
else
    echo -e "${GREEN}[✓] Docker is already installed.${NC}"
fi

# 2. Check Docker Compose
if ! docker compose version &> /dev/null; then
    echo -e "${YELLOW}[!] Docker Compose plugin not found. Installing...${NC}"
    sudo apt-get update && sudo apt-get install -y docker-compose-plugin
fi

# 3. Setup Production Environment (.env)
if [ ! -f .env ]; then
    echo -e "${YELLOW}[!] .env not found. Creating from production.env.example...${NC}"
    cp production.env.example .env
    
    # Auto-generate a secure 32-character encryption key
    RANDOM_KEY=$(openssl rand -hex 16 2>/dev/null || date +%s%N | sha256sum | head -c 32)
    sed -i "s/replace-with-your-production-encryption-key/${RANDOM_KEY}/g" .env
    echo -e "${GREEN}[✓] Generated unique N8N_ENCRYPTION_KEY in .env${NC}"
else
    echo -e "${GREEN}[✓] Existing .env file found.${NC}"
fi

# 4. Start Production n8n Container
echo -e "${BLUE}[*] Starting n8n production container via Docker Compose...${NC}"
docker compose -f docker-compose.prod.yml down --remove-orphans || true
docker compose -f docker-compose.prod.yml up -d

echo -e "${BLUE}[*] Waiting for n8n to initialize (10s)...${NC}"
sleep 10

# 5. Health Check
if docker compose -f docker-compose.prod.yml ps | grep -q "aincuru-n8n-prod"; then
    echo -e "${GREEN}[✓] aincuru-n8n-prod is RUNNING!${NC}"
    docker compose -f docker-compose.prod.yml ps
else
    echo -e "${RED}[✗] Failed to start n8n container. Check logs with: docker logs aincuru-n8n-prod${NC}"
    exit 1
fi

echo -e "\n${BLUE}======================================================${NC}"
echo -e "${GREEN} n8n container is successfully running on 127.0.0.1:5678!${NC}"
echo -e "${BLUE}======================================================${NC}"
echo -e "Next Step: Point Cloudflare Tunnel or Nginx to this container."
echo -e "Target URL: https://aincuru.com/n8n/\n"
