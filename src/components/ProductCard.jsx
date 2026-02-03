import React, { useState } from 'react';
import { ShoppingCart, MessageCircle, Plus, Minus } from 'lucide-react';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
    const [quantity, setQuantity] = useState(1);

    const handleIncrement = () => setQuantity(q => q + 1);
    const handleDecrement = () => setQuantity(q => Math.max(1, q - 1));

    const formatPrice = (price) => {
        return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>
                <div className="price-row">
                    <span className="price">{formatPrice(product.price)}</span>
                    <span className="unit">/ {product.unit}</span>
                </div>

                <div className="controls">
                    <div className="quantity-selector">
                        <button onClick={handleDecrement}><Minus size={16} /></button>
                        <span>{quantity}</span>
                        <button onClick={handleIncrement}><Plus size={16} /></button>
                    </div>
                </div>

                <div className="actions">
                    <button
                        className="btn btn-secondary action-btn"
                        onClick={() => onAddToCart(product, quantity)}
                        title="Agregar al carrito"
                    >
                        <ShoppingCart size={18} />
                        Agregar
                    </button>
                    <button
                        className="btn btn-primary action-btn"
                        onClick={() => onBuyNow(product, quantity)}
                        title="Comprar por WhatsApp"
                    >
                        <MessageCircle size={18} />
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    );
}
