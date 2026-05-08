@echo off
echo ========================================
echo    StyleZone Subscription System
echo    Starting Application (SQLite)
echo ========================================
echo.

echo [INFO] Using SQLite database - no setup required!
echo [INFO] Database file: server/database.sqlite
echo.

REM Start Backend
echo [1/2] Starting Backend Server...
start "StyleZone Server" cmd /c "cd server && npm run dev"
timeout /t 3 /nobreak >nul

REM Start Frontend
echo [2/2] Starting Frontend...
start "StyleZone Client" cmd /c "cd client && npm run dev"

echo.
echo ========================================
echo  Application Started Successfully!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Database: SQLite (auto-created)
echo.
echo NEXT STEPS:
echo 1. Wait for both servers to start (10-15 seconds)
echo 2. Open http://localhost:5173 in your browser
echo 3. Register a new account or use seeded accounts
echo.
echo To seed test data, run: seed-database.bat
echo.
pause
