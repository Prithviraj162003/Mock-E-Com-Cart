const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export async function fetchProducts() {
  return (await fetch(`${API}/api/products`)).json();
}

export async function fetchCart() {
  return (await fetch(`${API}/api/cart`)).json();
}

export async function addToCartApi(productId, qty=1) {
  return (await fetch(`${API}/api/cart`, {
    method:'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ productId, qty })
  })).json();
}

export async function removeFromCartApi(id) {
  return (await fetch(`${API}/api/cart/${id}`, { method:'DELETE' })).json();
}

export async function checkout(payload) {
  return (await fetch(`${API}/api/checkout`, {
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)
  })).json();
}
