
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'stylezone.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath + ': ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');
        db.serialize(() => {
            // Users Table
            db.run(`CREATE TABLE IF NOT EXISTS users (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         email TEXT UNIQUE NOT NULL,
         password_hash TEXT NOT NULL,
         role TEXT CHECK(role IN ('admin','internal','portal')) DEFAULT 'portal',
         created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

            // Products Table
            db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        type TEXT,
        sales_price REAL,
        cost_price REAL
      )`);

            // Plans Table (Inferred from subscriptions reference)
            db.run(`CREATE TABLE IF NOT EXISTS plans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        price REAL,
        interval TEXT
      )`);

            // Subscriptions Table
            db.run(`CREATE TABLE IF NOT EXISTS subscriptions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER,
        plan_id INTEGER,
        start_date DATE,
        end_date DATE,
        status TEXT,
        FOREIGN KEY(customer_id) REFERENCES users(id),
        FOREIGN KEY(plan_id) REFERENCES plans(id)
      )`);
        });
    }
});

module.exports = db;
