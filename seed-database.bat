@echo off
echo ========================================
echo    Seeding Database with Test Data
echo ========================================
echo.

echo This will create:
echo - 3 test users (Admin, Staff, Customer)
echo - 4 sample products
echo.

timeout /t 2 /nobreak >nul

echo [1/2] Seeding Users...
curl -X POST http://localhost:5000/api/seed/users -H "Content-Type: application/json"
echo.
echo.

echo [2/2] Seeding Products...
curl -X POST http://localhost:5000/api/seed/products -H "Content-Type: application/json"
echo.
echo.

echo ========================================
echo  Database Seeded Successfully!
echo ========================================
echo.
echo You can now login with:
echo.
echo Admin:    admin@stylezone.com / password123
echo Staff:    staff@stylezone.com / password123
echo Customer: customer@stylezone.com / password123
echo.
pause
