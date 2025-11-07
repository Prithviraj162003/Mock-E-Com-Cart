import React, { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import CheckoutModal from "./components/CheckoutModal";
import Toast from "./components/Toast";
import { addToCartApi, removeFromCartApi, checkout } from "./api";

export default function App() {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  // 🛒 Add to Cart
  const addToCart = async (product) => {
    const exists = cart.find((i) => i.id === product.id);
    const newCart = exists
      ? cart.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        )
      : [...cart, { ...product, qty: 1 }];

    setCart(newCart);
    setToast(`${product.name} added to cart!`);
    setTimeout(() => setToast(""), 2000);

    try {
      await addToCartApi(product.id, 1);
    } catch (e) {
      console.error("Backend add failed:", e);
    }
  };

  // ❌ Remove item
  const removeFromCart = async (id) => {
    setCart(cart.filter((i) => i.id !== id));
    try {
      await removeFromCartApi(id);
    } catch (e) {
      console.error(e);
    }
  };

  // 🔢 Update quantity
  const updateQty = (id, newQty) => {
    if (newQty < 1) return;
    setCart(cart.map((item) =>
      item.id === id ? { ...item, qty: newQty } : item
    ));
  };

  // 💳 Checkout
  const handleCheckout = async (form) => {
    const payload = {
      name: form.name,
      email: form.email,
      cartItems: cart.map((i) => ({
        productId: i.id,
        name: i.name,
        price: i.price,
        qty: i.qty,
      })),
    };

    try {
      const res = await checkout(payload);
      if (res && res.receipt) {
        setToast("✅ Receipt sent to email!");
        setCart([]);
        setShowCheckout(false);
        setShowCart(false);
        setTimeout(() => setToast(""), 2000);
      } else {
        alert("❌ Checkout failed. Try again.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Checkout failed. Please try again.");
    }
  };

  return (
    <div>
      <Header
        cartCount={cart.reduce((sum, i) => sum + i.qty, 0)}
        onCartClick={() => setShowCart(true)}
      />

      <main style={{ padding: "20px 16px" }}>
        <ProductGrid addToCart={addToCart} />
      </main>

      {/* 🛒 Cart Modal */}
      {showCart && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
          openCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
          onClose={() => setShowCart(false)}
        />
      )}

      {/* 💳 Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
          cart={cart}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}
