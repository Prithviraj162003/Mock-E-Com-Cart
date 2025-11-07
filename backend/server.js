// -------------------- IMPORTS --------------------
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import fetch from "node-fetch";
import Database from "better-sqlite3";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// -------------------- SQLITE DATABASE --------------------
const db = new Database("orders.sqlite");
db.prepare(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    cartItems TEXT,
    total REAL,
    createdAt TEXT
  )
`).run();
console.log("✅ SQLite connected (orders.sqlite)");

// -------------------- IN-MEMORY CART --------------------
let cart = [];

// -------------------- FETCH PRODUCTS --------------------
app.get("/api/products", async (req, res) => {
  try {
    const response = await fetch("https://fakestoreapi.com/products?limit=20");
    const products = await response.json();

    const filteredProducts = products.filter(
      (p) =>
        p.category === "men's clothing" ||
        p.category === "women's clothing" ||
        p.category === "electronics"
    );

    const formattedProducts = filteredProducts.map((p) => ({
      id: p.id,
      name: p.title,
      price: Math.round(p.price * 85), // USD → INR
      image: p.image,
      description: p.description,
      category: p.category,
    }));

    res.json(formattedProducts);
  } catch (error) {
    console.error("❌ Failed to fetch products:", error);
    res.status(500).json({ success: false, error: "Failed to fetch products" });
  }
});

// -------------------- CART ROUTES --------------------
app.post("/api/cart", (req, res) => {
  const { productId, qty } = req.body;
  const existing = cart.find((item) => item.productId === productId);
  if (existing) existing.qty += qty;
  else cart.push({ productId, qty });

  res.json({ message: "Item added to cart", cart });
});

app.get("/api/cart", async (req, res) => {
  try {
    const response = await fetch("https://fakestoreapi.com/products?limit=20");
    const products = await response.json();

    const fullCart = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          id: product.id,
          name: product.title,
          price: Math.round(product.price * 85),
          image: product.image,
          qty: item.qty,
          subtotal: Math.round(product.price * 85 * item.qty),
        };
      })
      .filter(Boolean);

    const total = fullCart.reduce((sum, item) => sum + item.subtotal, 0);
    res.json({ success: true, cart: fullCart, total });
  } catch (error) {
    console.error("❌ Failed to fetch cart products:", error);
    res.status(500).json({ success: false, error: "Failed to get cart" });
  }
});

app.delete("/api/cart/:id", (req, res) => {
  const id = parseInt(req.params.id);
  cart = cart.filter((item) => item.productId !== id);
  res.json({ success: true, message: "Item removed", cart });
});

// -------------------- CHECKOUT --------------------
app.post("/api/checkout", async (req, res) => {
  const { name, email, cartItems } = req.body;

  if (!name || !email || !Array.isArray(cartItems)) {
    return res
      .status(400)
      .json({ success: false, error: "Name, email, and cart items are required" });
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // ✅ Save order in SQLite
  const stmt = db.prepare(`
    INSERT INTO orders (name, email, cartItems, total, createdAt)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(name, email, JSON.stringify(cartItems), total, new Date().toISOString());

  // ✅ Send email receipt
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "🧾 Vibe Commerce Receipt",
    html: `
      <h2>Thank you for shopping with Vibe Commerce, ${name}!</h2>
      <p>Here is your purchase summary:</p>
      <ul>
        ${cartItems
          .map(
            (item) =>
              `<li>${item.name} (x${item.qty}) - ₹${item.price * item.qty}</li>`
          )
          .join("")}
      </ul>
      <p><strong>Total:</strong> ₹${total}</p>
      <hr/>
      <p><em>Generated on: ${new Date().toLocaleString()}</em></p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    cart = []; // clear session
    console.log("✅ Order saved & email sent to:", email);
    return res.status(200).json({ success: true, message: "Order placed successfully" });
  } catch (error) {
    console.error("❌ Email send error:", error);
    return res
      .status(500)
      .json({ success: false, error: "Order saved but email failed" });
  }
});

// -------------------- ORDER HISTORY --------------------
app.get("/api/orders", (req, res) => {
  const rows = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC").all();
  res.json(
    rows.map((r) => ({
      ...r,
      cartItems: JSON.parse(r.cartItems),
    }))
  );
});

// -------------------- START SERVER --------------------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
