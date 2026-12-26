@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Can cai Node.js de mo ban nghien cuu.
  pause
  exit /b 1
)
node tools\chap-menh-start.mjs
pause
