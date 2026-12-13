import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowToOrder from './components/HowToOrder';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { WHATSAPP_NUMBER, formatPrice } from './data/store';

const CART_KEY = 'freshCart';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const openWhatsApp = (message) =>
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const handleBuyNow = (product, quantity) => {
    openWhatsApp(
      `Hola, me gustaría comprar:\n- ${quantity} ${product.unit} de ${product.name}\nTotal: ${formatPrice(product.price * quantity)}\n\nQuedo atento a los medios de pago.`
    );
  };

  const handleCheckout = () => {
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const lines = cart
      .map((item) => `- ${item.quantity} ${item.unit} ${item.name} (${formatPrice(item.price * item.quantity)})`)
      .join('\n');
    openWhatsApp(`Hola, me gustaría hacer el siguiente pedido:\n\n${lines}\n\nTotal: ${formatPrice(total)}\n\n¿Cómo puedo realizar el pago?`);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <a className="skip-link" href="#products">Saltar a los productos</a>
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <ProductList onAddToCart={addToCart} onBuyNow={handleBuyNow} />
        <HowToOrder />
      </main>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
    </>
  );
}

export default App;
