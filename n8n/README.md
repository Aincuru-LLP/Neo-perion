# Aincuru n8n Docker Setup

## Overview

This folder contains the Docker Compose and environment configuration for running n8n as an integrated subpath service:
- **Locally:** Accessible at `http://localhost:8080/n8n/` via the Vite development server proxy.
- **In Production:** Accessible at `https://aincuru.com/n8n/` via reverse proxy / Cloudflare origin routing.

---

## Local Development Setup

### 1. Prerequisites
- Docker Desktop (running)
- Docker Compose

### 2. Configuration
1. Navigate to this directory:
   ```powershell
   cd Neo-perion/n8n
   ```
2. Ensure your `.env` contains:
   ```env
   N8N_HOST=localhost
   N8N_PROTOCOL=http
   N8N_PORT=5678

   # Subpath Configuration
   N8N_PATH=/n8n/
   N8N_EDITOR_BASE_URL=http://localhost:8080/n8n/
   WEBHOOK_URL=http://localhost:8080/n8n/

   GENERIC_TIMEZONE=Asia/Kolkata
   TZ=Asia/Kolkata
   N8N_ENCRYPTION_KEY=your-secure-encryption-key
   ```

### 3. Start n8n
```powershell
docker compose up -d
```

### 4. Access URLs
- **Unified Local URL (Vite + n8n):**
  - Website: `http://localhost:8080/`
  - n8n Dashboard: `http://localhost:8080/n8n/`
- **Direct Container URL:**
  - `http://127.0.0.1:5678/n8n/`

*(Note: WebSockets are proxied through Vite with `ws: true` in `frontend/vite.config.ts`, enabling real-time canvas updates).*

---

## Stop n8n
```powershell
docker compose down
```

---

## Live Production Deployment (`https://aincuru.com/n8n/`)

n8n is a stateful service and requires persistent volume storage (`n8n_data`). It runs inside a Docker container on your persistent server (VPS / cloud container host).

### 1. Production `.env`
```env
N8N_HOST=aincuru.com
N8N_PROTOCOL=https
N8N_PORT=5678

# Production Subpath Configuration
N8N_PATH=/n8n/
N8N_EDITOR_BASE_URL=https://aincuru.com/n8n/
WEBHOOK_URL=https://aincuru.com/n8n/
N8N_PROXY_HOPS=1

GENERIC_TIMEZONE=Asia/Kolkata
TZ=Asia/Kolkata
N8N_ENCRYPTION_KEY=replace-with-your-production-encryption-key
```

### 2. Routing `https://aincuru.com/n8n/` to n8n

#### Method A: Cloudflare Origin Rules (Recommended)
Because `aincuru.com` is proxied through Cloudflare:
1. Go to **Cloudflare Dashboard** > `aincuru.com` > **Rules** > **Origin Rules**.
2. Add rule:
   - When incoming requests match: `URI Path starts with "/n8n"`
   - Override origin to: Your n8n server IP/hostname with port `5678` (or `443`).
3. Normal traffic (`/*`) continues to serve your React frontend from Vercel.

#### Method B: Nginx Reverse Proxy (VPS Deployment)
If running Frontend + Backend + n8n together on a Linux server:
```nginx
location /n8n/ {
    proxy_pass http://127.0.0.1:5678/n8n/;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "Upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_cache off;
}
```

---

## Data Persistence & Security
- Workflow configurations and credentials are saved in the Docker named volume `n8n_data`.
- Keep `.env` and `N8N_ENCRYPTION_KEY` strictly secret and out of source control.
