import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

export default function ProductList({ onAddToCart, onBuyNow }) {
    // Group logic if needed, or just list.
    // Requirement: "Frutas tengan su respectiva sección".
    // Let's split by category dynamically.

    const categories = [...new Set(products.map(p => p.category))];

    return (
        <section id="products" className="container" style={{ padding: '60px 20px' }}>
            {categories.map(category => (
                <div key={category} style={{ marginBottom: '60px' }}>
                    <h2 className="section-title">{category}</h2>
                    <div className="grid-products">
                        {products
                            .filter(p => p.category === category)
                            .map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAddToCart={onAddToCart}
                                    onBuyNow={onBuyNow}
                                />
                            ))}
                    </div>
                </div>
            ))}
        </section>
    );
}
