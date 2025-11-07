const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');

// Proxy products from Fake Store API (and fallback to DB if needed)
router.get('/', async (req, res) => {
  try {
    const response = await fetch('https://fakestoreapi.com/products?limit=20');
    const data = await response.json();
    const products = data.map(p => ({
      id: p.id,
      name: p.title,
      price: Math.round(p.price * 80),
      description: p.description,
      image: p.image
    }));
    res.json(products);
  } catch (err) {
    console.error('Products fetch failed', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

module.exports = router;
