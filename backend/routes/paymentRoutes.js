
const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const auth = require('../middleware/auth');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY || 'rzp_test_placeholder',
    key_secret: process.env.RAZORPAY_SECRET || 'secret'
});

router.post('/create-order', auth(), async (req, res) => {
    try {
        const { amount } = req.body;
        const order = await razorpay.orders.create({
            amount: amount * 100, // paise
            currency: "INR",
            receipt: "receipt#" + Date.now()
        });
        res.json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/verify-payment', auth(), (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_SECRET || 'secret')
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        res.json({ status: "success", payment_id: razorpay_payment_id });
    } else {
        res.status(400).json({ status: "failure" });
    }
});

module.exports = router;
