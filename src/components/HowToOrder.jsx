import { ShoppingBasket, MessageCircle, Handshake } from 'lucide-react';
import './HowToOrder.css';

const STEPS = [
  { Icon: ShoppingBasket, title: 'Arma tu pedido', text: 'Elige productos y cantidades. Tu pedido queda guardado aunque cierres la página.' },
  { Icon: MessageCircle, title: 'Envíalo por WhatsApp', text: 'Con un toque se abre WhatsApp con el detalle y el total ya escritos.' },
  { Icon: Handshake, title: 'Coordina pago y entrega', text: 'Te respondemos para acordar el medio de pago y si retiras o lo despachamos.' },
];

export default function HowToOrder() {
  return (
    <section id="como-pedir" className="how" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="section-title">Cómo pedir</h2>
        <ol className="how-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="how-num" aria-hidden="true">{i + 1}</span>
              <step.Icon size={26} aria-hidden="true" className="how-icon" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
