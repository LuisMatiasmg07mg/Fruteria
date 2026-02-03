import React from 'react';
import { ShoppingBasket } from 'lucide-react';
import './Header.css';

export default function Header({ cartCount, onOpenCart }) {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <span>La</span> Frutería
        </div>

        <button className="cart-btn" onClick={onOpenCart}>
          <ShoppingBasket size={24} />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
