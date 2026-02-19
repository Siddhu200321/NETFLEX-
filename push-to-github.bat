@echo off
title Push Netflex to GitHub
cd /d "%~dp0"

where git >nul 2>&1
if errorlevel 1 (
    echo Git is not installed or not in PATH.
    echo Download and install from: https://git-scm.com/download/win
    echo Then run this script again.
    pause
    exit /b 1
)

if not exist .git (
    echo Initializing git...
    git init
    git remote add origin https://github.com/Siddhu200321/NETFLEX-.git
)

echo Staging all files...
git add .

echo Committing...
git commit -m "Initial commit: Netflex Netflix-style movie app" 2>nul || git commit -m "Update: Netflex Netflix-style movie app"

echo Setting branch to main...
git branch -M main

echo Pushing to https://github.com/Siddhu200321/NETFLEX-.git ...
git push -u origin main

if errorlevel 1 (
    echo.
    echo If push failed due to auth: use your GitHub username and a Personal Access Token as password.
    echo Create a token at: https://github.com/settings/tokens
)
echo.
pause
