import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

// Define your WhatsApp number here
const WHATSAPP_NUMBER = "56912345678"; // Replace with real number

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Optional: Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('freshCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('freshCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleBuyNow = (product, quantity) => {
    // Direct WhatsApp message for single item
    const total = product.price * quantity;
    const message = `Hola, me gustaría comprar:
- ${quantity} ${product.unit} de ${product.name}
Total: $${total.toLocaleString('es-CL')}

Quedo atento a los medios de pago.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleCheckout = () => {
    // WhatsApp message for cart
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const itemsList = cart.map(item =>
      `- ${item.quantity} ${item.unit} ${item.name} ($${(item.price * item.quantity).toLocaleString('es-CL')})`
    ).join('\n');

    const message = `Hola, me gustaría hacer el siguiente pedido:

${itemsList}

Total a pagar: $${total.toLocaleString('es-CL')}

¿Cómo puedo realizar el pago?`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="App">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />
        <ProductList
          onAddToCart={addToCart}
          onBuyNow={handleBuyNow}
        />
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
    </div>
  );
}

export default App;
