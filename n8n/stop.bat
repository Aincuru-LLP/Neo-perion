@echo off
echo ======================================================
echo       Stopping Aincuru n8n and Cloudflare Tunnel...
echo ======================================================

:: 1. Navigate to n8n folder and stop Docker container
cd /d "%~dp0"
docker compose down

:: 2. Stop Cloudflare Tunnel
taskkill /F /IM cloudflared.exe 2>NUL
if "%ERRORLEVEL%"=="0" (
    echo Cloudflare Tunnel stopped.
) else (
    echo Cloudflare Tunnel was not running.
)

echo ======================================================
echo   All Services Stopped Successfully!
echo ======================================================
pause
