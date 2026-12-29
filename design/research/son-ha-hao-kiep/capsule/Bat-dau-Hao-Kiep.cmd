@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Node.js 22 or newer is required. Install it first and run this file again.
 pause
 exit /b 1
)
node -e "if(parseInt(process.versions.node,10)<22)process.exit(1)"
if errorlevel 1 (
 echo Node.js must be version 22 or newer.
 pause
 exit /b 1
)
node serve.mjs
pause
