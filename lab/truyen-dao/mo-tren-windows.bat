@echo off
chcp 65001 >nul
echo ============================================================
echo   THIEN MENH - TRUYEN DAO DOT 2 (NGUYEN MAU CO LAP)
echo   Khong doc/ghi ban luu chinh thien-menh.save
echo ============================================================
echo.
if exist "%~dp0truyen-dao-standalone.html" (
  echo Dang mo ban chay doc lap truc tiep tren trinh duyet mac dinh...
  start "" "%~dp0truyen-dao-standalone.html"
) else (
  echo Khong tim thay truyen-dao-standalone.html. Dang kiem tra Node.js de mo qua may chu cuc bo...
  where node >nul 2>nul
  if errorlevel 1 (
    echo [LOI] Khong tim thay truyen-dao-standalone.html va may chua cai Node.js.
    echo Hay chay "node lab/truyen-dao/build-standalone.mjs" hoac tai ban standalone truoc khi mo.
    pause
    exit /b 1
  )
  start "" "http://127.0.0.1:4173/lab/truyen-dao/index.html"
  node "%~dp0..\..\tools\serve.js" --port 4173
)
