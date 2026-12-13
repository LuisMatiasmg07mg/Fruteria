import { useEffect, useMemo, useRef } from 'react';
import { X, Trash2, MessageCircle, Plus, Minus, ShoppingBasket } from 'lucide-react';
import { formatPrice } from '../data/store';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove, onCheckout }) {
  const closeRef = useRef(null);
  const total = useMemo(() => cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0), [cartItems]);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cart-overlay">
      <div className="cart-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-header">
          <h2 id="cart-title">Tu pedido</h2>
          <button ref={closeRef} type="button" onClick={onClose} className="close-btn" aria-label="Cerrar pedido">
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBasket size={40} aria-hidden="true" />
              <p>Todavía no agregas productos.</p>
              <button type="button" onClick={onClose} className="btn btn-secondary">Ver productos</button>
            </div>
          ) : (
            <ul>
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt="" width="70" height="70" />
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">{formatPrice(item.price)} / {item.unit}</p>
                    <div className="item-controls" role="group" aria-label={`Cantidad de ${item.name}`}>
                      <button type="button" aria-label="Quitar uno" disabled={item.quantity === 1}
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}><Minus size={14} aria-hidden="true" /></button>
                      <span>{item.quantity}</span>
                      <button type="button" aria-label="Agregar uno"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}><Plus size={14} aria-hidden="true" /></button>
                    </div>
                  </div>
                  <div className="item-total-col">
                    <span className="item-total">{formatPrice(item.price * item.quantity)}</span>
                    <button type="button" onClick={() => onRemove(item.id)} className="remove-btn" aria-label={`Eliminar ${item.name}`}>
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="total-row">
              <span>Total estimado</span>
              <span className="total-amount">{formatPrice(total)}</span>
            </div>
            <button type="button" className="btn btn-whatsapp btn-block" onClick={onCheckout}>
              <MessageCircle size={20} aria-hidden="true" />
              Enviar pedido por WhatsApp
            </button>
            <p className="disclaimer">El pago y la entrega se coordinan por WhatsApp.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
