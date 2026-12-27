@echo off
cd /d "%~dp0"
title Thien Menh
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0may-chu.ps1"
if errorlevel 1 pause
