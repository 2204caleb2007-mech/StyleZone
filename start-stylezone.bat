@echo off
echo ========================================
echo   StyleZone - Unified E-Commerce App
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] Checking dependencies...
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
)

if not exist "server\node_modules\" (
    echo Installing server dependencies...
    cd server
    call npm install
    cd ..
)

echo.
echo [2/3] Starting Unified Application...
echo.

REM Start the unified application (Frontend + Backend)
REM This uses the concurrently script defined in the root package.json
start "StyleZone App" cmd /k "npm start"

echo.
echo [3/3] Opening browser...
echo.

REM Wait a bit for servers to start
timeout /t 10 /nobreak >nul
start http://localhost:8080

echo.
echo ========================================
echo   StyleZone is now running!
echo ========================================
echo.
echo Frontend: http://localhost:8080
echo Backend:  http://localhost:5000
echo.
echo Press any key to stop all servers...
echo (Note: Closing this window will NOT stop the servers)
pause >nul

echo.
echo Please close the 'StyleZone App' window manualy to stop the servers.
echo.
pause
