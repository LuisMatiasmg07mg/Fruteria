import { useEffect, useState } from 'react';
import { ShoppingCart, MessageCircle, Plus, Minus, Check } from 'lucide-react';
import { formatPrice } from '../data/store';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setQuantity(1);
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} width="800" height="800" loading="lazy" decoding="async" />
        <span className="product-tag">{product.category}</span>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="description">{product.description}</p>
        <div className="price-row">
          <span className="price">{formatPrice(product.price)}</span>
          <span className="unit">/ {product.unit}</span>
        </div>

        <div className="quantity-selector" role="group" aria-label={`Cantidad de ${product.name}`}>
          <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Quitar uno" disabled={quantity === 1}>
            <Minus size={16} aria-hidden="true" />
          </button>
          <output aria-live="polite">{quantity}</output>
          <button type="button" onClick={() => setQuantity((q) => q + 1)} aria-label="Agregar uno">
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="actions">
          <button type="button" className={`btn btn-secondary action-btn${added ? ' is-added' : ''}`} onClick={handleAdd}>
            {added ? <Check size={18} aria-hidden="true" /> : <ShoppingCart size={18} aria-hidden="true" />}
            {added ? 'Agregado' : 'Agregar'}
          </button>
          <button type="button" className="btn btn-primary action-btn" onClick={() => onBuyNow(product, quantity)}>
            <MessageCircle size={18} aria-hidden="true" />
            Comprar ya
          </button>
        </div>
      </div>
    </article>
  );
}
