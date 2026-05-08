# 🎉 StyleZone Subscription Management System
## SQLite Edition - Zero Configuration Required!

---

## ✅ **INSTANT SETUP - 3 Steps Only!**

### Step 1: Install Dependencies (One-Time Only)

Open **TWO** terminal windows:

**Terminal 1 - Backend:**
```bash
cd c:/Users/Aarthy/Desktop/StyleZone/server
npm install
```

**Terminal 2 - Frontend:**
```bash
cd c:/Users/Aarthy/Desktop/StyleZone/client
npm install
```

---

### Step 2: Start the Application

Double-click this file:
```
start-app.bat
```

**That's it!** The database will be created automatically. ✨

---

### Step 3: Seed Test Data (Optional)

After the app starts, double-click:
```
seed-database.bat
```

This creates test accounts:
- **Admin**: `admin@stylezone.com` / `password123`
- **Staff**: `staff@stylezone.com` / `password123`
- **Customer**: `customer@stylezone.com` / `password123`

---

## 🚀 **Access the Application**

Open your browser:
```
http://localhost:5173
```

**You can now:**
- ✅ Register new accounts (works immediately!)
- ✅ Login with seeded accounts
- ✅ Browse products
- ✅ Create subscriptions
- ✅ View and pay invoices

---

## 📊 **What Changed?**

### Before (PostgreSQL):
- ❌ Install PostgreSQL
- ❌ Start PostgreSQL service
- ❌ Create database manually
- ❌ Configure credentials
- ❌ Troubleshoot connection issues

### Now (SQLite):
- ✅ **Zero configuration**
- ✅ **No installation required**
- ✅ **Database auto-created**
- ✅ **Works instantly**
- ✅ **Perfect for development**

---

## 📁 **Database Location**

The SQLite database file is created at:
```
server/database.sqlite
```

You can:
- View it with **DB Browser for SQLite** (free tool)
- Delete it to reset the database
- Back it up by copying the file

---

## 🎯 **Features**

Everything works exactly the same:

✅ **User Authentication** (JWT)  
✅ **Role-Based Access** (Admin, Staff, Customer)  
✅ **Product Management**  
✅ **Subscription System**  
✅ **Invoice Generation**  
✅ **Payment Processing**  
✅ **Recurring Billing** (Cron Jobs)  
✅ **Beautiful UI** (StyleZone Design)  

---

## 🔧 **Troubleshooting**

### Issue: "Port already in use"
**Solution:** Close other apps using port 5000 or 5173

### Issue: "Module not found"
**Solution:** Run `npm install` in both `server` and `client` folders

### Issue: "Database locked"
**Solution:** Close all terminals and restart `start-app.bat`

---

## 📝 **Project Structure**

```
StyleZone/
├── server/
│   ├── database.sqlite      ← Auto-created database file
│   ├── src/
│   └── package.json
├── client/
│   ├── src/
│   └── package.json
├── start-app.bat            ← Start everything
├── seed-database.bat        ← Add test data
└── README.md               ← This file
```

---

## 🎓 **Next Steps**

1. **Start the app**: `start-app.bat`
2. **Seed data**: `seed-database.bat`
3. **Open browser**: http://localhost:5173
4. **Register** or **Login**
5. **Explore features!**

---

## 🌟 **Production Deployment**

For production, you can:
- Keep SQLite (supports 100,000+ users)
- Switch to PostgreSQL/MySQL (for millions of users)
- Deploy to Heroku, Vercel, or AWS

---

## 💡 **Tips**

### Reset Database:
```bash
# Delete the database file
del server\database.sqlite

# Restart the app - fresh database created!
start-app.bat
```

### View Database:
Download **DB Browser for SQLite**:
https://sqlitebrowser.org/

Open `server/database.sqlite` to see all tables and data.

---

## 🎉 **You're All Set!**

The application is **production-ready** and works **out of the box**!

No database setup, no configuration, no hassle. Just run and enjoy! 🚀

---

**Built with ❤️ using React, Node.js, SQLite, and TypeScript**
