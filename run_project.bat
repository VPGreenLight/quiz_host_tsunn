@echo off
setlocal
title Quiz Host Tsunn - Launcher
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0run_project.ps1" %*
set "EXIT_CODE=%ERRORLEVEL%"
echo.
if not "%EXIT_CODE%"=="0" (
    echo [X] Khoi dong that bai voi ma loi %EXIT_CODE%.
)
pause
exit /b %EXIT_CODE%
