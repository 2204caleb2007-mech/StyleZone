# 🔧 TROUBLESHOOTING: Registration Failed

## The Issue
You're seeing "Registration failed" because the **PostgreSQL database is not running or not accessible**.

---

## ✅ SOLUTION - Follow These Steps:

### Step 1: Check if PostgreSQL is Installed

**Option A - Check via Services:**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Look for a service named **PostgreSQL** (e.g., `postgresql-x64-16`, `postgresql-x64-15`)
4. If you DON'T see it, PostgreSQL is not installed → Go to Step 2

**Option B - Check via Command:**
```powershell
Get-Service -DisplayName *postgre*
```

---

### Step 2: Install PostgreSQL (If Not Installed)

1. **Download PostgreSQL:**
   - Go to: https://www.postgresql.org/download/windows/
   - Download the latest version (16.x recommended)

2. **Run the Installer:**
   - Double-click the downloaded `.exe` file
   - Click "Next" through the wizard
   - **IMPORTANT:** When asked for a password, use: `password`
   - Keep the default port: `5432`
   - Complete the installation

3. **Verify Installation:**
   - Open Services (`Win + R` → `services.msc`)
   - You should now see PostgreSQL service

---

### Step 3: Start PostgreSQL Service

**Method 1 - Using Services App:**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Scroll down to find **postgresql-x64-XX** (where XX is the version)
4. Right-click → **Start**
5. Right-click → **Properties** → Set "Startup type" to **Automatic**

**Method 2 - Using Command Prompt (Run as Administrator):**
```cmd
net start postgresql-x64-16
```
*(Replace `16` with your version number)*

---

### Step 4: Create the Database

**Option A - Using pgAdmin:**
1. Open **pgAdmin** (installed with PostgreSQL)
2. Connect to your local server (password: `password`)
3. Right-click **Databases** → **Create** → **Database**
4. Name: `subscription_db`
5. Click **Save**

**Option B - Using Command Line:**
```cmd
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres
```
Enter password: `password`

Then run:
```sql
CREATE DATABASE subscription_db;
\q
```

---

### Step 5: Test the Connection

**Run the test script:**
```cmd
cd C:\Users\Aarthy\Desktop\StyleZone
test-database.bat
```

This will tell you if:
- ✓ PostgreSQL is running
- ✓ Database exists
- ✓ Connection is working

---

### Step 6: Start the Application

Once the test passes:
```cmd
start-app.bat
```

---

## 🔍 Alternative: Use SQLite (No PostgreSQL Required)

If you want to skip PostgreSQL setup, I can modify the app to use SQLite instead:

**Advantages:**
- No installation required
- File-based database
- Perfect for development

**Disadvantages:**
- Not suitable for production
- Limited concurrent users

**Let me know if you want to switch to SQLite!**

---

## 📞 Still Having Issues?

### Check Server Logs:
When you run `start-app.bat`, look at the **Server** terminal window. You should see:
```
Database connected...
Models synced...
Server running on port 5000
```

If you see an error like:
```
Unable to connect to the database: ConnectionRefusedError
```
→ PostgreSQL is NOT running. Go back to Step 3.

---

## 🎯 Quick Checklist

- [ ] PostgreSQL is installed
- [ ] PostgreSQL service is running
- [ ] Database `subscription_db` exists
- [ ] Password in `.env` matches PostgreSQL password
- [ ] Server shows "Database connected..." message
- [ ] Frontend is running on http://localhost:5173

---

## 💡 Common Issues

### Issue 1: "Password authentication failed"
**Solution:** Update `server/.env`:
```env
DB_PASS=your_actual_password
```

### Issue 2: "Database does not exist"
**Solution:** Create the database (see Step 4)

### Issue 3: "Port 5432 is not open"
**Solution:** PostgreSQL is not running (see Step 3)

---

## ✅ After Fixing

Once PostgreSQL is running:
1. Restart `start-app.bat`
2. Seed the database:
   ```
   POST http://localhost:5000/api/seed/users
   POST http://localhost:5000/api/seed/products
   ```
3. Try registering again at http://localhost:5173/register

**Registration should now work!** ✨
