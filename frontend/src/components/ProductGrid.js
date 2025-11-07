// src/components/ProductGrid.jsx
import React, { useEffect, useState } from "react";
import ProductModal from "./ProductModal";

export default function ProductGrid({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [animate, setAnimate] = useState(false);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);

  const BASE_URL = "http://localhost:4000";

  useEffect(() => {
    fetch(`${BASE_URL}/api/products`)
      .then((r) => {
        if (!r.ok) throw new Error("Network error");
        return r.json();
      })
      .then((data) => {
        setProducts(data);
        setTimeout(() => setAnimate(true), 100);
      })
      .catch((err) => {
        console.error("❌ Failed to fetch products:", err);
        setError("Failed to load products. Please try again later.");
      });
  }, []);

  if (error) {
    return (
      <section className="product-grid container">
        <h2>🛍️ Featured Products</h2>
        <p className="error-text">{error}</p>
      </section>
    );
  }

  return (
    <section className="product-grid container">
      <h2>🛍️ Featured Products</h2>
      <div className="grid-container">
        {products.map((p, idx) => (
          <div
            key={p.id}
            className={`product-card ${animate ? "fade-in" : ""}`}
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            <div
              className="product-image-wrapper"
              onClick={() => setSelected(p)}
            >
              <img src={p.image} alt={p.name} className="product-image" />
            </div>

            <div className="product-card-content" onClick={() => setSelected(p)}>
              <h3>{p.name}</h3>
              <div className="product-footer">
                <span className="product-price">₹{p.price}</span>
                <button
                  className="bottom-cart-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(p);
                  }}
                >
                  🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          addToCart={(prod) => {
            addToCart(prod);
            setSelected(null);
          }}
        />
      )}
    </section>
  );
}
