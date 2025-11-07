import React, { useState } from "react";

export default function CheckoutModal({ onClose, cart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async () => {
    if (!name || !email) {
      alert("Please enter your name and email.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, cartItems: cart }),
      });

      const data = await res.json();

      if (data.success) {
        alert("✅ Checkout successful! Receipt sent to your email.");
        onClose();
      } else {
        alert("❌ Checkout failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("❌ Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content checkout-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <h3 className="modal-title">🧾 Checkout Summary</h3>

        <div className="checkout-summary">
          {cart.map((item) => (
            <div key={item.id} className="checkout-item">
              <div className="checkout-item-info">
                <strong>{item.name}</strong>
                <small>
                  {item.qty} × ₹{item.price}
                </small>
              </div>
              <div className="checkout-item-total">₹{item.qty * item.price}</div>
            </div>
          ))}
        </div>

        <div className="checkout-total">
          <strong>Total: ₹{total}</strong>
        </div>

        <div className="checkout-inputs">
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="checkout-actions">
          <button
            className="confirm-btn"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? "Processing..." : `Pay ₹${total}`}
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
