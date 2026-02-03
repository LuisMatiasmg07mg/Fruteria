import React, { useMemo } from 'react';
import { X, Trash2, MessageCircle, Plus, Minus } from 'lucide-react';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove, onCheckout }) {
    const total = useMemo(() => {
        return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    }, [cartItems]);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
    };

    if (!isOpen) return null;

    return (
        <div className="cart-overlay">
            <div className="cart-backdrop" onClick={onClose}></div>
            <div className="cart-drawer animate-slide-in-right">
                <div className="cart-header">
                    <h2>Tu Pedido</h2>
                    <button onClick={onClose} className="close-btn"><X /></button>
                </div>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Tu carrito está vacío.</p>
                            <button onClick={onClose} className="btn btn-secondary">Seguir comprando</button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} />
                                <div className="item-details">
                                    <h4>{item.name}</h4>
                                    <p className="item-price">{formatPrice(item.price)} / {item.unit}</p>
                                    <div className="item-controls">
                                        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                                    </div>
                                </div>
                                <div className="item-total-col">
                                    <span className="item-total">{formatPrice(item.price * item.quantity)}</span>
                                    <button onClick={() => onRemove(item.id)} className="remove-btn"><Trash2 size={18} /></button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="total-row">
                            <span>Total Estimado:</span>
                            <span className="total-amount">{formatPrice(total)}</span>
                        </div>
                        <button className="btn btn-primary btn-block" onClick={onCheckout}>
                            <MessageCircle size={20} />
                            Pedir por WhatsApp
                        </button>
                        <p className="disclaimer">* El pago se coordina por WhatsApp</p>
                    </div>
                )}
            </div>
        </div>
    );
}
