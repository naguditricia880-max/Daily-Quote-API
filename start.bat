@echo off
REM Daily Quote API Startup Script for Windows

echo.
echo ╔════════════════════════════════════╗
echo ║  Daily Quote API - Startup Script  ║
echo ╚════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    exit /b 1
)

REM Navigate to script directory
cd /d "%~dp0"

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
)

REM Start the server
echo ✅ Starting Daily Quote API...
echo.
call npm start

pause
