# StyleZone Subscription Management System - Setup Guide

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18 or higher)
- **PostgreSQL** (v12 or higher)
- **Git** (optional)

---

## 📦 Installation Steps

### 1. Start PostgreSQL Database

**Windows:**
1. Open **Services** app (`Win + R` → type `services.msc` → Enter)
2. Find **PostgreSQL** service (e.g., `postgresql-x64-16`)
3. Right-click → **Start**

**Alternative - Using pgAdmin:**
1. Open **pgAdmin**
2. Connect to your local server
3. Ensure the server is running

### 2. Create Database

Open **pgAdmin** or your PostgreSQL terminal and run:

```sql
CREATE DATABASE subscription_db;
```

### 3. Install Dependencies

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

### 4. Configure Environment Variables

The `.env` file is already configured in `server/.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASS=password
DB_NAME=subscription_db
JWT_SECRET=supersecretkey123
```

**⚠️ IMPORTANT:** If your PostgreSQL password is different, update `DB_PASS` in the `.env` file.

### 5. Start the Application

**Option A - Using the Batch Script (Recommended):**
```bash
# From the StyleZone root directory
start-app.bat
```

**Option B - Manual Start:**

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

---

## 🌱 Seeding Initial Data

Once both servers are running, you need to seed the database with initial data.

### 1. Seed Users (Admin, Staff, Customer)

**Using Postman or any API client:**
```
POST http://localhost:5000/api/seed/users
```

This creates:
- **Admin**: `admin@stylezone.com` / `password123`
- **Staff**: `staff@stylezone.com` / `password123`
- **Customer**: `customer@stylezone.com` / `password123`

### 2. Seed Products

```
POST http://localhost:5000/api/seed/products
```

This creates sample products like jackets, handbags, and shoes.

---

## 🔐 Login & Registration

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### Test Accounts

You can now log in with the seeded accounts:

| Role     | Email                    | Password     |
|----------|--------------------------|--------------|
| Admin    | admin@stylezone.com      | password123  |
| Staff    | staff@stylezone.com      | password123  |
| Customer | customer@stylezone.com   | password123  |

### Register New Accounts

1. Go to `http://localhost:5173/register`
2. Fill in the form
3. New users are created as **Customers** by default
4. **Admins** can create **Staff** accounts through the admin interface

---

## 📊 Application Features

### For Customers:
- ✅ Browse products
- ✅ Create subscriptions
- ✅ View invoices
- ✅ Pay invoices online
- ✅ Manage account

### For Staff:
- ✅ All customer features
- ✅ View all subscriptions
- ✅ View all invoices
- ✅ Manage products

### For Admins:
- ✅ All staff features
- ✅ Create staff accounts
- ✅ Full system access
- ✅ View analytics

---

## 🔧 Troubleshooting

### Database Connection Failed
**Error:** `ECONNREFUSED` or `Unable to connect to database`

**Solution:**
1. Ensure PostgreSQL service is running
2. Verify database credentials in `server/.env`
3. Check if `subscription_db` database exists

### Port Already in Use
**Error:** `Port 5000 is already in use`

**Solution:**
1. Stop any other applications using port 5000
2. Or change the port in `server/.env`

### Registration/Login Fails
**Error:** `Registration failed` or `Invalid credentials`

**Solution:**
1. Check server terminal for detailed error logs
2. Ensure database is running and seeded
3. Verify JWT_SECRET is set in `.env`

### Frontend Build Errors
**Error:** TypeScript or Vite build errors

**Solution:**
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📁 Project Structure

```
StyleZone/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services (RTK Query)
│   │   └── store/         # Redux store
│   └── package.json
├── server/                # Node.js Backend
│   ├── src/
│   │   ├── controllers/   # Business logic
│   │   ├── models/        # Sequelize models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth & validation
│   │   └── cron/          # Scheduled jobs
│   └── package.json
├── database/              # SQL schemas
└── start-app.bat         # Quick start script
```

---

## 🎯 Next Steps

1. **Start PostgreSQL** ✓
2. **Run the application** ✓
3. **Seed the database** ✓
4. **Create your first account** ✓
5. **Explore the features!** 🚀

---

## 📞 Support

For issues or questions:
- Check the server terminal for error logs
- Check the browser console (F12) for frontend errors
- Review this guide for common solutions

**Happy coding! 🎉**
