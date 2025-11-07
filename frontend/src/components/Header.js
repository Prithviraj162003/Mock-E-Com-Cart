import React, { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';

export default function Header({ cartCount, onCartClick }) {
  const [darkMode, setDarkMode] = useState(false);
  const [spin, setSpin] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme') === 'dark';
    setDarkMode(saved);
    document.body.classList.toggle('dark', saved);
  }, []);

  const toggle = () => {
    const nm = !darkMode;
    setDarkMode(nm);
    document.body.classList.toggle('dark', nm);
    localStorage.setItem('theme', nm ? 'dark' : 'light');
    setSpin(true);
    setTimeout(() => setSpin(false), 500);
  };

  return (
    <header>
      <div className='header-left'>🛍️ Vibe Commerce</div>

      <div className='header-right'>
        <div className='tagline'>Bringing Color to Your Cart ✨</div>

        {/* 🛒 Cart icon */}
        <div className='cart-icon' onClick={onCartClick}>
          <ShoppingCart size={26} color="white" />
          {cartCount > 0 && <span className='cart-badge'>{cartCount}</span>}
        </div>

        {/* 🌗 Theme toggle */}
        <button
          className={'theme-toggle ' + (spin ? 'spin' : '')}
          onClick={toggle}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
