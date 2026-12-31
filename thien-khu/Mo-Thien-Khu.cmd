@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 server.py
) else (
  python server.py
)
if errorlevel 1 (
 echo Can Python 3.10+ cho SQLite. Co the mo ThienKhu.html truc tiep.
 pause
)
