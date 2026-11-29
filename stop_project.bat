@echo off
setlocal
title Quiz Host Tsunn - Stop Services
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0stop_project.ps1" %*
echo.
pause
