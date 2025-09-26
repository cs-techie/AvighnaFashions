import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import Cart from './components/Cart';
import MobileMenu from './components/MobileMenu';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header onMenuClick={handleMobileMenuToggle} />
        <MobileMenu isOpen={isMobileMenuOpen} onClose={handleMobileMenuClose} />
        <Hero />
        <CategoryGrid />
        <ProductGrid />
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;
