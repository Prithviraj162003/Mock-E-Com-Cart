import React, { useState } from "react";

export default function Cart({ cart, removeFromCart, updateQty, openCheckout, onClose }) {
  const [closing, setClosing] = useState(false);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 300); // match CSS animation duration
  };

  return (
    <div className="cart-overlay" onClick={handleClose}>
      <div
        className={`cart-modal ${closing ? "slide-out" : "slide-in"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={handleClose}>×</button>
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-items">
              {cart.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.name}</strong> — ₹{item.price}
                  </div>
                  <div className="qty-controls">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="remove-item"
                    >
                      🗑️
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-total">
              <strong>Total: ₹{total.toFixed(2)}</strong>
            </div>

            <button className="checkout-btn" onClick={openCheckout}>
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
