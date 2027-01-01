@echo off
setlocal
pushd "%~dp0" || exit /b 1
if not exist "ThienKhu.html" goto missing
if not exist "server.py" goto offline
py -3 -c "import sys,sqlite3;sys.exit(sys.version_info[:2] < (3,10))" >nul 2>nul
if not errorlevel 1 (
  py -3 server.py
  goto done
)
where python 2>nul | findstr /i /v "WindowsApps" >nul
if errorlevel 1 goto offline
python -c "import sys,sqlite3;sys.exit(sys.version_info[:2] < (3,10))" >nul 2>nul
if errorlevel 1 goto offline
python server.py
:done
if errorlevel 1 (
  echo May chu SQLite da dung. So cu van o thu muc ThienKhu01.
  pause
)
goto end
:offline
echo Khong tim thay Python 3.10+ hoac server.py.
echo Che do HTML co so rieng, khong tu dong doc so SQLite.
choice /C YN /M "Mo ban HTML ngoai tuyen"
if errorlevel 2 goto end
start "" "ThienKhu.html"
goto end
:missing
echo Hay giai nen day du goi va mo lai.
pause
:end
popd
endlocal
