@echo off
echo ========================================
echo  StyleZone - PostgreSQL Service Starter
echo ========================================
echo.

echo Attempting to start PostgreSQL service...
echo.

REM Try common PostgreSQL service names
net start postgresql-x64-16 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ PostgreSQL 16 started successfully!
    goto :success
)

net start postgresql-x64-15 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ PostgreSQL 15 started successfully!
    goto :success
)

net start postgresql-x64-14 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ PostgreSQL 14 started successfully!
    goto :success
)

net start postgresql 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ PostgreSQL started successfully!
    goto :success
)

echo.
echo ✗ Could not start PostgreSQL automatically.
echo.
echo MANUAL STEPS REQUIRED:
echo 1. Press Win + R
echo 2. Type: services.msc
echo 3. Find PostgreSQL service
echo 4. Right-click and select Start
echo.
echo OR install PostgreSQL from:
echo https://www.postgresql.org/download/windows/
echo.
pause
exit /b 1

:success
echo.
echo ========================================
echo  PostgreSQL is now running!
echo  You can now run start-app.bat
echo ========================================
echo.
pause
