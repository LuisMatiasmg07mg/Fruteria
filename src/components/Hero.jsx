import { Truck, MessageCircle, Leaf } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <img src="/images/hero.webp" alt="" width="1024" height="1024" fetchpriority="high" />
        <div className="overlay" />
      </div>
      <div className="container hero-content">
        <p className="hero-eyebrow">Frutería de barrio, ahora en línea</p>
        <h1>Frescura de campo,<br />calidad de feria</h1>
        <p className="hero-lead">Elige tus frutas y verduras, arma tu pedido aquí y confírmalo por WhatsApp. Sin registros ni cuentas.</p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-accent btn-lg">Ver productos</a>
          <a href="#como-pedir" className="btn btn-ghost btn-lg">Cómo pedir</a>
        </div>
        <ul className="hero-points">
          <li><Leaf size={18} aria-hidden="true" /> Selección diaria</li>
          <li><MessageCircle size={18} aria-hidden="true" /> Pedido por WhatsApp</li>
          <li><Truck size={18} aria-hidden="true" /> Retiro o despacho a coordinar</li>
        </ul>
      </div>
    </section>
  );
}
