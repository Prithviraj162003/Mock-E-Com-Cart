const express = require('express');
const router = express.Router();
const db = require('../db');

// Get cart + total (joins with products if present)
router.get('/', (req, res) => {
  const items = db.prepare(`
    SELECT c.id, c.productId, c.qty, p.name, p.price, p.image
    FROM cart c
    LEFT JOIN products p ON p.id = c.productId
  `).all();
  const total = items.reduce((s, it) => s + (it.price || 0) * it.qty, 0);
  res.json({ items, total });
});

// Add to cart
router.post('/', (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });

  const existing = db.prepare('SELECT * FROM cart WHERE productId = ?').get(productId);
  if (existing) {
    db.prepare('UPDATE cart SET qty = qty + ? WHERE productId = ?').run(qty, productId);
  } else {
    db.prepare('INSERT INTO cart (productId, qty, addedAt) VALUES (?,?,?)').run(productId, qty, new Date().toISOString());
  }

  const items = db.prepare(`
    SELECT c.id, c.productId, c.qty, p.name, p.price, p.image
    FROM cart c
    LEFT JOIN products p ON p.id = c.productId
  `).all();
  const total = items.reduce((s, it) => s + (it.price || 0) * it.qty, 0);
  res.json({ items, total });
});

// Remove item
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.prepare('DELETE FROM cart WHERE id = ?').run(id);
  const items = db.prepare(`
    SELECT c.id, c.productId, c.qty, p.name, p.price, p.image
    FROM cart c
    LEFT JOIN products p ON p.id = c.productId
  `).all();
  const total = items.reduce((s, it) => s + (it.price || 0) * it.qty, 0);
  res.json({ items, total });
});

module.exports = router;
