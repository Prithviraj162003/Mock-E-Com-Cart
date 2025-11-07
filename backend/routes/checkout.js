const express = require('express');
const router = express.Router();
const db = require('../db');
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, cartItems } = req.body;
    if (!cartItems || !cartItems.length) return res.status(400).json({ error: 'Empty cart' });

    let total = 0;
    for (const it of cartItems) {
      // If price provided use it; otherwise fetch from DB
      total += (it.price || 0) * it.qty;
    }

    const timestamp = new Date().toLocaleString();
    const receipt = { name, email, total, timestamp, items: cartItems };

    db.prepare('INSERT INTO receipts (total,payload,timestamp) VALUES (?,?,?)').run(total, JSON.stringify(receipt), timestamp);
    db.prepare('DELETE FROM cart').run();

    const htmlBody = `
      <h2>🧾 Thank you for shopping with Vibe Commerce, ${name}!</h2>
      <p>Here’s your purchase receipt:</p>
      <ul>
        ${cartItems.map(it => `<li>${it.qty} × ${it.name || ('Product #' + it.productId)} — ₹${it.price || 'N/A'}</li>`).join('')}
      </ul>
      <p><b>Total:</b> ₹${total}</p>
      <p><b>Date:</b> ${timestamp}</p>
      <hr />
      <p>We hope to see you again soon!</p>
    `;

    if (email) {
      await transporter.sendMail({
        from: `"Vibe Commerce" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Your Vibe Commerce Receipt 🧾',
        html: htmlBody
      });
    }

    res.json({ receipt, message: email ? 'Email sent' : 'No email provided' });
  } catch (err) {
    console.error('Checkout error', err);
    res.status(500).json({ error: 'Checkout failed', details: err.message });
  }
});

module.exports = router;
