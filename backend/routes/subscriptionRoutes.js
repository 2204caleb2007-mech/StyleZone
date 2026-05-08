
const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Get user subscriptions
router.get('/my-subscriptions', auth(), (req, res) => {
    const userId = req.user.id;
    db.all("SELECT * FROM subscriptions WHERE customer_id = ?", [userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Create subscription
router.post('/', auth(), (req, res) => {
    const { plan_id, start_date } = req.body;
    const customer_id = req.user.id;
    const status = 'Active';

    // Calculate end date based on plan (simplified)
    const end_date = new Date(start_date);
    end_date.setMonth(end_date.getMonth() + 1); // Default 1 month

    db.run("INSERT INTO subscriptions (customer_id, plan_id, start_date, end_date, status) VALUES (?, ?, ?, ?, ?)",
        [customer_id, plan_id, start_date, end_date.toISOString(), status],
        function (err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ id: this.lastID, status });
        }
    );
});

module.exports = router;
