@echo off
echo ======================================================
echo       Starting Aincuru Services (n8n + Web + Tunnel)
echo ======================================================

:: 1. Start n8n Docker Container
cd /d "%~dp0"
echo [*] Starting n8n Docker container...
docker compose up -d

:: 2. Start Frontend Vite Server on Port 8080 (if not running)
netstat -ano | findstr ":8080 " | findstr "LISTENING" >nul
if "%ERRORLEVEL%"=="1" (
    echo [*] Starting Frontend Server on port 8080...
    start "Aincuru Web Server (Port 8080)" /min cmd /c "cd /d %~dp0..\frontend && npm run dev"
    timeout /t 3 /nobreak >nul
) else (
    echo [✓] Port 8080 server is already running.
)

:: 3. Start Cloudflare Tunnel if not running
tasklist /FI "IMAGENAME eq cloudflared.exe" 2>NUL | find /I /N "cloudflared.exe">NUL
if "%ERRORLEVEL%"=="1" (
    echo [*] Starting Cloudflare Tunnel in background...
    start "" wscript.exe "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\aincuru-n8n-tunnel.vbs"
) else (
    echo [✓] Cloudflare Tunnel is already running.
)

echo ======================================================
echo   All Services are Running!
echo   - Production Live URL : https://n8n.aincuru.com/n8n/
echo   - Local Dashboard URL : http://localhost:8080/n8n/
echo   - Main Website URL    : http://localhost:8080/
echo ======================================================
pause
