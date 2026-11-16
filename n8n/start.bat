@echo off
echo ======================================================
echo       Starting Aincuru n8n and Cloudflare Tunnel...
echo ======================================================

:: 1. Navigate to n8n folder and start Docker
cd /d "%~dp0"
docker compose up -d

:: 2. Start Cloudflare Tunnel if not running
tasklist /FI "IMAGENAME eq cloudflared.exe" 2>NUL | find /I /N "cloudflared.exe">NUL
if "%ERRORLEVEL%"=="1" (
    echo Starting Cloudflare Tunnel in background...
    start "" wscript.exe "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\aincuru-n8n-tunnel.vbs"
) else (
    echo Cloudflare Tunnel is already running.
)

echo ======================================================
echo   All Services are Running!
echo   - Production Live URL : https://n8n.aincuru.com/n8n/
echo   - Local Dashboard URL : http://localhost:8080/n8n/
echo ======================================================
pause
