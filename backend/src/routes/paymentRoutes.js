const express = require('express');
const router = express.Router();
const { createCheckoutSession, handleWebhook } = require('../controllers/paymentController');
const authMiddleware = require('../middleware/authMiddleware');

// 🔹 Auth required to create checkout
router.post('/create-checkout-session', authMiddleware, createCheckoutSession);

// 🔹 Stripe webhook (raw body required)
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

module.exports = router;
