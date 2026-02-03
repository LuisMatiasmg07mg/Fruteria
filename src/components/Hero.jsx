import React from 'react';
import './Hero.css';

export default function Hero() {
    const scrollToProducts = () => {
        const section = document.getElementById('products');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero">
            <div className="hero-bg">
                <img src="/images/hero.png" alt="Frutería Boutique" />
                <div className="overlay"></div>
            </div>
            <div className="container hero-content animate-fade-in">
                <h1>Frescura de Campo,<br />Calidad Premium</h1>
                <p>Las mejores frutas y verduras seleccionadas para ti.</p>
                <button onClick={scrollToProducts} className="btn btn-primary btn-lg">
                    Comprar Ahora
                </button>
            </div>
        </section>
    );
}
