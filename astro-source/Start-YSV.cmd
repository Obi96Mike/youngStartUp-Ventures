@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 24 or newer is required. Install it from https://nodejs.org/en/download and run this file again.
  pause
  exit /b 1
)
node scripts\start-local.mjs
set "YSV_EXIT_CODE=%errorlevel%"
if not "%YSV_EXIT_CODE%"=="0" pause
exit /b %YSV_EXIT_CODE%
