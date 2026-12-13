@echo off
title PharmaCalc Pro Launcher
color 0B
cd /d "%~dp0"

echo ==================================================
echo   PharmaCalc Pro - Launching Local Server
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js was not found in PATH.
    echo Please install Node.js from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies for first run...
    call npm.cmd install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

if not exist "dist" (
    echo Building PharmaCalc Pro for first run...
    call npm.cmd run build
    if errorlevel 1 (
        echo [ERROR] Build failed.
        pause
        exit /b 1
    )
)

powershell -NoProfile -Command "try { (Invoke-WebRequest -Uri 'http://localhost:4178' -UseBasicParsing -TimeoutSec 1) | Out-Null; exit 0 } catch { exit 1 }"
if %errorlevel%==0 (
    echo PharmaCalc Pro is already running. Opening browser...
    start "" "http://localhost:4178"
    timeout /t 2 >nul
    exit /b 0
)

echo Starting server and opening browser at http://localhost:4178 ...
echo Keep this window open while using PharmaCalc Pro.
echo Close this window or press Ctrl+C to stop the server.
echo.

start "" /min powershell -NoProfile -WindowStyle Hidden -Command "for ($i=0; $i -lt 30; $i++) { try { Invoke-WebRequest -Uri 'http://localhost:4178' -UseBasicParsing -TimeoutSec 1 | Out-Null; Start-Process 'http://localhost:4178'; break } catch { Start-Sleep -Milliseconds 400 } }"

call "%~dp0node_modules\.bin\vite.cmd" preview --port 4178

if errorlevel 1 (
    echo.
    echo [ERROR] Server stopped unexpectedly.
    pause
)
