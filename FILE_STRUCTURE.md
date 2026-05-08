# 📁 StyleZone Project Structure

## 🗂️ **Complete File Organization**

```
StyleZone/
│
├── 📄 README.md                    ← Main documentation
├── 📄 QUICKSTART.md                ← 60-second setup guide
├── 📄 FINAL_SUMMARY.md             ← Complete project summary
├── 📄 PROJECT_SUMMARY.md           ← Technical documentation
├── 📄 SETUP_GUIDE.md               ← Detailed setup instructions
├── 📄 TROUBLESHOOTING.md           ← Problem solving guide
│
├── 🚀 start-app.bat                ← START HERE - Launch app
├── 🌱 seed-database.bat            ← Add test data
├── ✅ test-ready.bat                ← Check if ready to run
├── 🔧 start-postgres.bat           ← (Not needed with SQLite)
├── 🧪 test-database.bat            ← (Not needed with SQLite)
│
├── 📂 client/                      ← FRONTEND (React)
│   ├── 📂 public/
│   ├── 📂 src/
│   │   ├── 📂 components/          ← Reusable UI components
│   │   │   ├── Hero.tsx            ← Landing page hero
│   │   │   ├── Navbar.tsx          ← Navigation bar
│   │   │   ├── ProductCard.tsx     ← Product display card
│   │   │   ├── Sidebar.tsx         ← Dashboard sidebar
│   │   │   └── PrivateRoute.tsx    ← Protected route wrapper
│   │   │
│   │   ├── 📂 pages/               ← Page components
│   │   │   ├── Home.tsx            ← Landing page
│   │   │   ├── Login.tsx           ← Login page
│   │   │   ├── Register.tsx        ← Registration page
│   │   │   ├── Dashboard.tsx       ← Analytics dashboard
│   │   │   ├── Products.tsx        ← Product catalog
│   │   │   ├── Invoices.tsx        ← Invoice list
│   │   │   ├── InvoiceDetails.tsx  ← Invoice details
│   │   │   └── CreateSubscription.tsx ← New subscription
│   │   │
│   │   ├── 📂 services/            ← API integration
│   │   │   ├── api.ts              ← Axios base client
│   │   │   ├── authApi.ts          ← Auth endpoints
│   │   │   ├── productApi.ts       ← Product endpoints
│   │   │   └── invoiceApi.ts       ← Invoice endpoints
│   │   │
│   │   ├── 📂 store/               ← Redux state
│   │   │   ├── store.ts            ← Redux store config
│   │   │   └── 📂 features/
│   │   │       └── 📂 auth/
│   │   │           └── authSlice.ts ← Auth state slice
│   │   │
│   │   ├── App.tsx                 ← Main app component
│   │   ├── main.tsx                ← Entry point
│   │   └── index.css               ← Global styles
│   │
│   ├── index.html                  ← HTML template
│   ├── vite.config.ts              ← Vite configuration
│   ├── tailwind.config.js          ← Tailwind CSS config
│   ├── postcss.config.js           ← PostCSS config
│   ├── tsconfig.json               ← TypeScript config
│   ├── package.json                ← Dependencies
│   └── 📂 dist/                    ← Built files (auto-generated)
│
├── 📂 server/                      ← BACKEND (Node.js)
│   ├── 📂 src/
│   │   ├── 📂 config/              ← Configuration
│   │   │   └── db.ts               ← Database config (SQLite)
│   │   │
│   │   ├── 📂 controllers/         ← Business logic
│   │   │   ├── authController.ts           ← Auth logic
│   │   │   ├── productController.ts        ← Product logic
│   │   │   ├── subscriptionController.ts   ← Subscription logic
│   │   │   ├── invoiceController.ts        ← Invoice logic
│   │   │   ├── seedController.ts           ← Product seeding
│   │   │   └── seedUserController.ts       ← User seeding
│   │   │
│   │   ├── 📂 models/              ← Database models
│   │   │   ├── User.ts             ← User model
│   │   │   ├── Product.ts          ← Product model
│   │   │   ├── ProductVariant.ts   ← Product variant model
│   │   │   ├── Plan.ts             ← Subscription plan model
│   │   │   ├── Subscription.ts     ← Subscription model
│   │   │   ├── SubscriptionItem.ts ← Subscription item model
│   │   │   ├── Invoice.ts          ← Invoice model
│   │   │   ├── Payment.ts          ← Payment model
│   │   │   └── Discount.ts         ← Discount model
│   │   │
│   │   ├── 📂 routes/              ← API routes
│   │   │   ├── index.ts            ← Main router
│   │   │   ├── authRoutes.ts       ← Auth endpoints
│   │   │   ├── productRoutes.ts    ← Product endpoints
│   │   │   ├── subscriptionRoutes.ts ← Subscription endpoints
│   │   │   ├── invoiceRoutes.ts    ← Invoice endpoints
│   │   │   └── seedRoutes.ts       ← Seeding endpoints
│   │   │
│   │   ├── 📂 middleware/          ← Middleware
│   │   │   └── authMiddleware.ts   ← JWT auth & RBAC
│   │   │
│   │   ├── 📂 cron/                ← Scheduled jobs
│   │   │   └── billingCron.ts      ← Recurring billing
│   │   │
│   │   ├── 📂 data/                ← Seed data
│   │   │   └── products.json       ← Sample products
│   │   │
│   │   ├── app.ts                  ← Express app setup
│   │   └── index.ts                ← Server entry point
│   │
│   ├── .env                        ← Environment variables
│   ├── tsconfig.json               ← TypeScript config
│   ├── package.json                ← Dependencies
│   ├── 📂 dist/                    ← Built files (auto-generated)
│   └── 🗄️ database.sqlite          ← SQLite database (auto-created)
│
└── 📂 database/                    ← Database documentation
    └── schema.sql                  ← SQL schema reference
```

---

## 🎯 **Key Files Explained**

### 🚀 **Startup Files**
- **start-app.bat** - Launches both frontend and backend
- **seed-database.bat** - Populates database with test data
- **test-ready.bat** - Verifies everything is ready to run

### 📱 **Frontend Key Files**
- **src/App.tsx** - Main app with routing
- **src/main.tsx** - React entry point
- **src/store/store.ts** - Redux configuration
- **vite.config.ts** - Dev server proxy setup
- **tailwind.config.js** - Custom theme (purple gradient)

### 🔧 **Backend Key Files**
- **src/index.ts** - Server startup & cron jobs
- **src/app.ts** - Express app configuration
- **src/config/db.ts** - SQLite database setup
- **src/routes/index.ts** - API route aggregator
- **.env** - Environment configuration

### 🗄️ **Database**
- **database.sqlite** - Auto-created SQLite file
- Contains all 9 tables with relationships
- No manual setup required!

---

## 📊 **File Count**

| Category | Count |
|----------|-------|
| Frontend Pages | 8 |
| Frontend Components | 5 |
| API Services | 4 |
| Backend Controllers | 6 |
| Database Models | 9 |
| API Route Files | 6 |
| Middleware | 1 |
| Cron Jobs | 1 |
| Documentation | 6 |
| Startup Scripts | 5 |
| **TOTAL FILES** | **~100+** |

---

## 🎨 **Component Hierarchy**

```
App.tsx
├── Router
    ├── Public Routes
    │   ├── Home
    │   │   ├── Navbar
    │   │   ├── Hero
    │   │   └── ProductCard (multiple)
    │   ├── Login
    │   │   └── Navbar
    │   └── Register
    │       └── Navbar
    │
    └── Protected Routes (PrivateRoute)
        ├── Dashboard
        │   ├── Navbar
        │   └── Sidebar
        ├── Products
        │   ├── Navbar
        │   └── ProductCard (multiple)
        ├── Invoices
        │   └── Navbar
        ├── InvoiceDetails
        │   └── Navbar
        └── CreateSubscription
            └── Navbar
```

---

## 🔄 **Data Flow**

```
User Action (Browser)
    ↓
React Component
    ↓
Redux Action / RTK Query
    ↓
API Call (Axios)
    ↓
Express Route
    ↓
Controller (Business Logic)
    ↓
Sequelize Model
    ↓
SQLite Database
    ↓
Response Back to User
```

---

## 🗂️ **Important Directories**

### `/client/src/components/`
Reusable UI components used across multiple pages

### `/client/src/pages/`
Full page components (one per route)

### `/client/src/services/`
API integration using RTK Query

### `/server/src/controllers/`
Business logic for each feature

### `/server/src/models/`
Database table definitions

### `/server/src/routes/`
API endpoint definitions

---

## 📝 **Configuration Files**

| File | Purpose |
|------|---------|
| `client/vite.config.ts` | Dev server, proxy to backend |
| `client/tailwind.config.js` | Custom colors, fonts |
| `client/tsconfig.json` | TypeScript settings |
| `server/tsconfig.json` | TypeScript settings |
| `server/.env` | Environment variables |
| `client/package.json` | Frontend dependencies |
| `server/package.json` | Backend dependencies |

---

## 🎯 **Where to Start Coding**

### Adding a New Page:
1. Create component in `client/src/pages/`
2. Add route in `client/src/App.tsx`
3. Create API service in `client/src/services/` (if needed)

### Adding a New API Endpoint:
1. Add controller in `server/src/controllers/`
2. Create route in `server/src/routes/`
3. Add to `server/src/routes/index.ts`

### Adding a New Database Table:
1. Create model in `server/src/models/`
2. Add to `server/src/config/db.ts`
3. Restart server (auto-syncs)

---

## 🔍 **Quick File Finder**

**Looking for...**
- Authentication logic? → `server/src/controllers/authController.ts`
- Login page? → `client/src/pages/Login.tsx`
- Database config? → `server/src/config/db.ts`
- API routes? → `server/src/routes/index.ts`
- Redux store? → `client/src/store/store.ts`
- Styling? → `client/src/index.css` + `client/tailwind.config.js`
- Cron jobs? → `server/src/cron/billingCron.ts`
- User model? → `server/src/models/User.ts`

---

## 📚 **Documentation Files**

| File | Content |
|------|---------|
| `README.md` | Main setup guide |
| `QUICKSTART.md` | 60-second setup |
| `FINAL_SUMMARY.md` | Complete feature list |
| `PROJECT_SUMMARY.md` | Technical details |
| `SETUP_GUIDE.md` | Detailed instructions |
| `TROUBLESHOOTING.md` | Problem solving |
| `FILE_STRUCTURE.md` | This file! |

---

**Now you know where everything is!** 🎉

Use this guide to navigate the project and understand how everything connects.
