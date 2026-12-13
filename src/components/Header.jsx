import { ShoppingBasket } from 'lucide-react';
import './Header.css';

export default function Header({ cartCount, onOpenCart }) {
  const label = cartCount > 0 ? `Abrir pedido (${cartCount} productos)` : 'Abrir pedido';
  return (
    <header className="header">
      <div className="container header-container">
        <a href="#top" className="logo"><span>La</span> Frutería</a>
        <nav className="header-nav" aria-label="Principal">
          <a href="#products">Productos</a>
          <a href="#como-pedir">Cómo pedir</a>
        </nav>
        <button type="button" className="cart-btn" onClick={onOpenCart} aria-label={label}>
          <ShoppingBasket size={22} aria-hidden="true" />
          <span className="cart-btn-text">Mi pedido</span>
          {cartCount > 0 && <span className="cart-badge" aria-hidden="true">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
