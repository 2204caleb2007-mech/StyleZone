
const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Get all products
router.get('/', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ products: rows });
    });
});

// Create product (Admin only)
router.post('/', auth('admin'), (req, res) => {
    const { name, type, sales_price, cost_price } = req.body;
    db.run("INSERT INTO products (name, type, sales_price, cost_price) VALUES (?, ?, ?, ?)",
        [name, type, sales_price, cost_price],
        function (err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ id: this.lastID, name, type });
        }
    );
});

module.exports = router;
