import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { HomePage } from './pages/HomePage';
import { PLPPage } from './pages/PLPPage';
import { PDPPage } from './pages/PDPPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmPage } from './pages/OrderConfirmPage';

export const App: React.FC = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Global Pure CSS Grain Layer */}
        <div className="grain-layer" />

        <div className="min-h-screen flex flex-col bg-[var(--paper)]">
          <Navbar />
          
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<PLPPage />} />
              <Route path="/products" element={<PLPPage />} />
              <Route path="/products/:id" element={<PDPPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmation" element={<OrderConfirmPage />} />
            </Routes>
          </div>

          <Footer />

          {/* Slide-out Persistent Cart Drawer */}
          <CartDrawer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
};
