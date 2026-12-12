@echo off
setlocal
title Portfolio Local Preview
cd /d "%~dp0"

where py.exe >nul 2>nul
if %errorlevel% equ 0 (
    set "PORTFOLIO_PYTHON=py.exe"
) else (
    where python.exe >nul 2>nul
    if errorlevel 1 (
        echo Install Python 3 to run the local preview.
        pause
        exit /b 1
    )
    set "PORTFOLIO_PYTHON=python.exe"
)

echo Open http://127.0.0.1:3000 in your browser.
echo Press Ctrl+C to stop the server.
%PORTFOLIO_PYTHON% -m http.server 3000 --bind 127.0.0.1
