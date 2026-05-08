# 🚀 QUICK START GUIDE - 60 Seconds to Running App

## ⚡ **Super Fast Setup**

### Step 1: Install Dependencies (First Time Only - 2 minutes)

Open **PowerShell** or **Command Prompt** and run:

```bash
cd c:/Users/Aarthy/Desktop/StyleZone

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install

cd ..
```

---

### Step 2: Start the Application (10 seconds)

**Just double-click this file:**
```
start-app.bat
```

**Wait 10-15 seconds** for both servers to start.

---

### Step 3: Open Your Browser

Navigate to:
```
http://localhost:5173
```

---

### Step 4: Register or Login

**Option A - Register New Account:**
1. Click "Register" 
2. Fill in your details
3. Click "Register" button
4. **You're in!** ✨

**Option B - Use Test Accounts (Seed First):**

Double-click `seed-database.bat`, then login with:
- **Admin**: `admin@stylezone.com` / `password123`
- **Staff**: `staff@stylezone.com` / `password123`
- **Customer**: `customer@stylezone.com` / `password123`

---

## ✅ **That's It!**

Your subscription management system is now running!

### What You Can Do:
- ✅ Register users
- ✅ Browse products
- ✅ Create subscriptions
- ✅ View invoices
- ✅ Process payments
- ✅ Manage products (Admin)

---

## 🎯 **Files You Need**

| File | Purpose |
|------|---------|
| `start-app.bat` | Start the application |
| `seed-database.bat` | Add test data |
| `test-ready.bat` | Check if ready to run |

---

## 📝 **Detailed Documentation**

- **README.md** - Full setup guide
- **FINAL_SUMMARY.md** - Complete feature list
- **PROJECT_SUMMARY.md** - Technical details

---

## 🔧 **Troubleshooting**

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: "Port already in use"
**Solution:** Close other apps using port 5000 or 5173

### Issue: Dependencies not installed
**Solution:** Run `npm install` in both `server` and `client` folders

---

## 💡 **Pro Tips**

### Reset Database:
```bash
del server\database.sqlite
start-app.bat
```

### View Database:
Download **DB Browser for SQLite**: https://sqlitebrowser.org/  
Open `server/database.sqlite`

### Check Status:
Look for these messages in the Server window:
```
Database connected...
Models synced...
Server running on port 5000
```

---

## 🎉 **Enjoy Your App!**

Everything works **out of the box** with **zero configuration**!

**No PostgreSQL. No Setup. Just Works.** ✨

---

**Questions?** Check the detailed guides:
- `README.md` - Setup instructions
- `FINAL_SUMMARY.md` - Complete documentation
