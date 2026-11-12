# Aincuru n8n Docker Setup

## Overview

This folder contains the Docker Compose configuration for running n8n locally.

## Prerequisites

- Docker Desktop
- Docker Compose

## Setup Instructions

1. Navigate to this `n8n` directory.
2. Copy `.env.example` to `.env`.
3. Generate your own secure encryption key and configure it in `.env`.
4. Start n8n:

   ```powershell
   docker compose up -d
   ```

5. Open your browser and visit:

   http://localhost:5678

## Stop n8n

```powershell
docker compose down
```

## Data Persistence

n8n data is stored in the Docker named volume `n8n_data`.

## Security

- Never commit `.env` or actual encryption keys.
- The n8n service binds to `127.0.0.1` for local access only.
- Use a unique, securely generated encryption key for each deployment.