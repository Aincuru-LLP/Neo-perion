@echo off
echo ======================================================
echo       Stopping Aincuru Services (n8n + Web + Tunnel)
echo ======================================================

:: 1. Stop n8n Docker container
cd /d "%~dp0"
echo [*] Stopping n8n container...
docker compose down

:: 2. Stop Cloudflare Tunnel
echo [*] Stopping Cloudflare Tunnel...
taskkill /F /IM cloudflared.exe 2>NUL
if "%ERRORLEVEL%"=="0" (
    echo [✓] Cloudflare Tunnel stopped.
) else (
    echo [✓] Cloudflare Tunnel was not running.
)

:: 3. Stop Node process on port 8080
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8080 " ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a 2>NUL
    echo [✓] Stopped web server on port 8080.
)

echo ======================================================
echo   All Services Stopped Successfully!
echo ======================================================
pause
