// src/components/ProductModal.jsx
import React from "react";

export default function ProductModal({ product, onClose, addToCart }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <img
          src={product.image}
          alt={product.name}
          className="modal-product-image"
        />
        <h2>{product.name}</h2>
        <p className="modal-price">₹{product.price}</p>
        <p className="modal-desc">
          {product.description || "A premium quality product."}
        </p>
        <p className="modal-category">
          <strong>Category:</strong> {product.category}
        </p>
        <button
          className="add-btn"
          onClick={() => {
            addToCart(product);
            onClose();
          }}
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}
