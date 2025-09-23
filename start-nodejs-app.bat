@echo off
echo.
echo ========================================
echo    CAP3321 Assignment - Andre Fuster
echo    Lunexa Node.js Application Launcher
echo ========================================
echo.

echo Navigating to nodejs-app directory...
cd nodejs-app

if not exist package.json (
    echo ERROR: package.json not found in nodejs-app directory
    echo Please ensure you're running this from the correct location
    pause
    exit /b 1
)

echo.
echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version

echo.
echo Checking if npm is installed...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed or not in PATH
    pause
    exit /b 1
)

echo npm version:
npm --version

echo.
echo Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Starting Lunexa Node.js application...
echo.
echo The application will be available at:
echo http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
