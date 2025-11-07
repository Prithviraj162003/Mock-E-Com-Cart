const db = require('./db');

const products = [
  { id: 1, name: "Vibe Tee", price: 499, description: "Soft cotton tee", image: "https://picsum.photos/400/300?random=1" },
  { id: 2, name: "Vibe Hoodie", price: 1299, description: "Warm fleece hoodie", image: "https://picsum.photos/400/300?random=2" },
  { id: 3, name: "Vibe Cap", price: 299, description: "Adjustable cotton cap", image: "https://picsum.photos/400/300?random=3" },
  { id: 4, name: "Vibe Sneakers", price: 2499, description: "Everyday sneakers", image: "https://picsum.photos/400/300?random=4" },
  { id: 5, name: "Vibe Mug", price: 199, description: "Ceramic coffee mug", image: "https://picsum.photos/400/300?random=5" }
];

const insert = db.prepare("INSERT OR REPLACE INTO products (id, name, price, description, image) VALUES (@id, @name, @price, @description, @image)");
products.forEach(p => insert.run(p));

console.log("✅ Seeded products successfully!");
