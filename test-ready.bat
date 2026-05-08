@echo off
echo ========================================
echo  StyleZone - Quick Test
echo ========================================
echo.

echo Testing if everything is ready...
echo.

REM Check if node_modules exist
echo [1/4] Checking server dependencies...
if not exist "server\node_modules" (
    echo ✗ Server dependencies missing!
    echo   Run: cd server ^&^& npm install
    pause
    exit /b 1
)
echo ✓ Server dependencies installed

echo [2/4] Checking client dependencies...
if not exist "client\node_modules" (
    echo ✗ Client dependencies missing!
    echo   Run: cd client ^&^& npm install
    pause
    exit /b 1
)
echo ✓ Client dependencies installed

echo [3/4] Checking server build...
if not exist "server\dist" (
    echo ✗ Server not built!
    echo   Run: cd server ^&^& npm run build
    pause
    exit /b 1
)
echo ✓ Server built successfully

echo [4/4] Checking client build...
if not exist "client\dist" (
    echo ✗ Client not built!
    echo   Run: cd client ^&^& npm run build
    pause
    exit /b 1
)
echo ✓ Client built successfully

echo.
echo ========================================
echo  ✓ Everything is ready!
echo ========================================
echo.
echo You can now run: start-app.bat
echo.
echo The application will:
echo - Create database automatically (SQLite)
echo - Start backend on http://localhost:5000
echo - Start frontend on http://localhost:5173
echo.
echo No configuration needed!
echo.
pause
