import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Leaf, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Navbar: React.FC = () => {
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleScrollAnchor = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner: FSSAI & Guarantee Bar */}
      <div className="claim-ribbon-dark text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-4">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--leaf)]" /> FSSAI Licensed · 100% Natural Kids Multivitamin
        </span>
        <span className="hidden md:inline text-white/40">•</span>
        <span className="hidden md:inline-flex items-center gap-1">
          <Leaf className="w-3.5 h-3.5 text-[var(--leaf)]" /> Free Express Shipping Over ₹999
        </span>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 glass-nav transition-all">
        <div className="container mx-auto h-20 flex items-center justify-between">
          
          {/* Brand Logo Lockup */}
          <Link to="/" className="flex items-center gap-3 group focus-visible:outline-none" aria-label="Urban Vital Homepage">
            {/* Logo Image */}
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[var(--ink)]/10 shadow-xs group-hover:scale-105 transition-transform bg-[var(--cream)] shrink-0 flex items-center justify-center">
              <img
                src="/assets/logo.png"
                alt="Urban Vital Logo - Nourish the Roots"
                width={44}
                height={44}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Stacked Wordmark */}
            <div className="flex flex-col">
              <span className="brand-wordmark text-lg text-[var(--ink)] leading-none">URBAN VITAL</span>
              <span className="font-editorial text-xs text-tertiary italic mt-0.5">Nourish the Roots</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            <Link
              to="/"
              className={`text-sm font-semibold transition-colors ${
                location.pathname === '/' ? 'text-primary border-b-2 border-[var(--ink)]' : 'text-secondary hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`text-sm font-semibold transition-colors ${
                location.pathname === '/shop' ? 'text-primary border-b-2 border-[var(--ink)]' : 'text-secondary hover:text-primary'
              }`}
            >
              Shop
            </Link>

            <button
              onClick={() => handleScrollAnchor('why-natural')}
              className="text-sm font-semibold text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              Why Natural
            </button>

            <button
              onClick={() => handleScrollAnchor('faq')}
              className="text-sm font-semibold text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* Actions: Cart Icon & Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Cart Icon Button */}
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-full hover:bg-black/5 text-[var(--ink)] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={`Shopping Cart with ${itemCount} items`}
            >
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--berry)] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-md hover:bg-black/5 text-[var(--ink)] min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle mobile navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--ink)]/10 bg-[var(--cream)] px-4 py-6 shadow-xl">
            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-2 px-3 rounded-lg text-primary"
              >
                Home
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-2 px-3 rounded-lg text-primary"
              >
                Shop
              </Link>
              <button
                onClick={() => handleScrollAnchor('why-natural')}
                className="text-left text-base font-semibold py-2 px-3 rounded-lg text-primary"
              >
                Why Natural
              </button>
              <button
                onClick={() => handleScrollAnchor('faq')}
                className="text-left text-base font-semibold py-2 px-3 rounded-lg text-primary"
              >
                FAQ
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

