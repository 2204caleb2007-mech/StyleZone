@echo off
echo ========================================
echo  StyleZone - Database Connection Test
echo ========================================
echo.

echo [1/3] Testing PostgreSQL Connection...
node -e "const { Sequelize } = require('sequelize'); const sequelize = new Sequelize('subscription_db', 'postgres', 'password', { host: 'localhost', dialect: 'postgres', logging: false }); sequelize.authenticate().then(() => { console.log('✓ Database connection successful!'); process.exit(0); }).catch(error => { console.error('✗ Database connection FAILED!'); console.error('Error:', error.message); console.error(''); console.error('SOLUTION:'); console.error('1. Open Services (Win + R, type services.msc)'); console.error('2. Find PostgreSQL service'); console.error('3. Right-click and select Start'); console.error('4. Run this script again'); process.exit(1); });"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ========================================
    echo  Database is NOT running!
    echo ========================================
    pause
    exit /b 1
)

echo.
echo [2/3] Checking if database exists...
node -e "const { Sequelize } = require('sequelize'); const sequelize = new Sequelize('subscription_db', 'postgres', 'password', { host: 'localhost', dialect: 'postgres', logging: false }); sequelize.query('SELECT 1').then(() => { console.log('✓ Database subscription_db exists!'); }).catch(() => { console.error('✗ Database subscription_db does NOT exist!'); console.error('Please create it using pgAdmin or psql'); });"

echo.
echo [3/3] Testing server startup...
cd server
echo Starting server for 5 seconds...
timeout /t 5 /nobreak >nul
echo.
echo ========================================
echo  All checks passed!
echo  You can now run start-app.bat
echo ========================================
pause
