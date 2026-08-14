import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { QuantityStepper } from '../components/product/QuantityStepper';
import { PriceTag } from '../components/common/PriceTag';
import { CATALOG_DATA, Product } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Trash2, ArrowRight, ArrowLeft, Leaf, Check, RotateCcw, Tag } from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    addToCart,
    updateQuantity,
    subtotal,
    discount,
    shippingFee,
    total,
    applyPromoCode,
    freeShippingThreshold
  } = useCart();

  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [undoItem, setUndoItem] = useState<{ product: Product; quantity: number } | null>(null);
  const [undoTimer, setUndoTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  const handleRemove = (product: Product, quantity: number) => {
    removeFromCart(product.id);
    setUndoItem({ product, quantity });

    if (undoTimer) clearTimeout(undoTimer);
    const timer = setTimeout(() => {
      setUndoItem(null);
    }, 5000);
    setUndoTimer(timer);
  };

  const handleUndo = () => {
    if (undoItem) {
      addToCart(undoItem.product, undoItem.quantity, 'one-time');
      setUndoItem(null);
      if (undoTimer) clearTimeout(undoTimer);
    }
  };

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyPromoCode(code)) {
      setMsg(`Code ${code.toUpperCase()} applied! 10% Off`);
    } else {
      setMsg('Invalid code. Use ROOTS10 for 10% off.');
    }
  };

  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  // Cross-sell items: flavours not currently in cart
  const cartProductIds = cart.map(item => item.product.id);
  const crossSellProducts = CATALOG_DATA.products.filter(p => !cartProductIds.includes(p.id));

  return (
    <main className="min-h-screen bg-[var(--cream)] py-12">
      
      {/* Aria-live Undo Toast */}
      <div className="sr-only" aria-live="polite">
        {undoItem ? `Removed ${undoItem.product.line} from cart. Click undo to restore.` : ''}
      </div>

      {undoItem && (
        <div className="fixed bottom-6 right-6 z-50 bg-[var(--ink)] text-white px-5 py-4 rounded-2xl shadow-xl flex items-center justify-between gap-4 border border-white/20">
          <p className="text-xs">Removed <strong>{undoItem.product.line} ({undoItem.product.flavour})</strong></p>
          <button
            onClick={handleUndo}
            className="bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors min-h-[44px]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Undo (5s)
          </button>
        </div>
      )}

      <div className="container mx-auto max-w-5xl">
        
        <div className="mb-6 flex items-center justify-between">
          <Link to="/shop" className="text-xs font-bold text-secondary hover:text-primary flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <h1 className="font-headline text-3xl text-[var(--ink)]">Shopping Cart</h1>
        </div>

        {cart.length === 0 ? (
          /* Empty State with CSS Splash Illustration */
          <div className="bg-white rounded-3xl p-12 text-center border border-[var(--ink)]/10 shadow-md max-w-lg mx-auto my-8">
            <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-[var(--cream)] flex items-center justify-center relative overflow-hidden border border-[var(--ink)]/10">
              <svg viewBox="0 0 100 100" className="w-20 h-20 text-[var(--berry)] opacity-80">
                <circle cx="50" cy="50" r="40" fill="rgba(226, 96, 107, 0.1)" />
                <path d="M 30 50 Q 50 20, 70 50 T 30 50 Z" fill="rgba(226, 96, 107, 0.3)" />
              </svg>
              <Leaf className="w-8 h-8 text-[var(--berry)] absolute" />
            </div>

            <h2 className="font-headline text-2xl text-[var(--ink)] mb-2">Your Cart is Empty</h2>
            <p className="text-sm text-secondary mb-6 max-w-xs mx-auto">
              Start your child's natural daily multivitamin ritual. Choose from Sprout, Gold, Junior, or Core!
            </p>
            <Link to="/shop" className="bg-[var(--berry)] text-white px-8 py-3.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 shadow-md hover:bg-[var(--berry)]/90 min-h-[44px]">
              Explore the Range <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Line Items Column */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Free Shipping Progress Bar (Styled like claim ribbon) */}
              <div className="claim-ribbon-dark p-4 rounded-2xl text-xs space-y-2">
                <div className="flex items-center justify-between text-white font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Leaf className="w-4 h-4 text-[var(--leaf)] fill-[var(--leaf)]" />
                    {amountNeededForFreeShipping === 0
                      ? "Congratulations! You've unlocked FREE Express Shipping!"
                      : `Add ₹${amountNeededForFreeShipping} more to get FREE Express Shipping`}
                  </span>
                  <span className="font-bold">{Math.round(freeShippingProgress)}%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--leaf)] transition-all duration-300 rounded-full"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items */}
              {cart.map(item => (
                <div key={`${item.product.id}-${item.purchaseOption}`} className="bg-white p-6 rounded-2xl border border-[var(--ink)]/10 flex gap-4 items-center shadow-sm transition-all">
                  <img
                    src={item.product.image}
                    alt={item.product.line}
                    width={80}
                    height={80}
                    className="w-20 h-20 object-contain bg-[var(--cream)] p-2 rounded-xl border border-[var(--ink)]/5"
                  />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className={`pill-badge pill-${item.product.id} text-[10px] py-0.5 px-2 mb-1 inline-block`}>
                          {item.product.line}
                        </span>
                        <h3 className="font-headline text-base text-[var(--ink)]">
                          {item.product.flavour} Flavour
                        </h3>
                      </div>

                      <button
                        onClick={() => handleRemove(item.product, item.quantity)}
                        className="text-tertiary hover:text-red-600 p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                        aria-label={`Remove ${item.product.line} ${item.product.flavour} from cart`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className="text-xs text-secondary mt-0.5 mb-3">{item.product.benefitLine}</p>
                    
                    <div className="flex items-center justify-between">
                      <QuantityStepper
                        quantity={item.quantity}
                        onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
                        onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
                        ariaLabelPrefix={`${item.product.line} ${item.product.flavour}`}
                      />
                      <PriceTag price={item.product.price * item.quantity} size="md" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Card */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[var(--ink)]/10 shadow-lg space-y-6">
              <h2 className="font-headline text-xl text-[var(--ink)] pb-4 border-b border-[var(--ink)]/10">
                Order Summary
              </h2>

              {/* Promo Code Form WITH Visible Label */}
              <form onSubmit={handlePromo} className="space-y-2">
                <label htmlFor="promo-code-input" className="block text-xs font-bold uppercase tracking-wider text-secondary">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    placeholder="e.g. ROOTS10"
                    className="flex-1 px-3.5 py-2.5 border border-[var(--ink)]/20 rounded-xl text-xs font-semibold uppercase focus:outline-none focus:border-[var(--berry)]"
                  />
                  <button
                    type="submit"
                    className="bg-[var(--ink)] text-white px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-black/90 transition-colors min-h-[44px]"
                  >
                    Apply
                  </button>
                </div>
                <p className="text-[11px] text-tertiary">
                  Enter ROOTS10 to get an instant 10% discount on your order.
                </p>
                {msg && <p className="text-xs font-bold text-[var(--berry)] mt-1">{msg}</p>}
              </form>

              {/* Subtotal, Shipping & Total */}
              <div className="space-y-3 text-sm text-secondary pt-4 border-t border-[var(--ink)]/10">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.reduce((a, c) => a + c.quantity, 0)} items)</span>
                  <span className="font-bold text-[var(--ink)] tabular-nums">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Promo Discount (10%)</span>
                    <span className="tabular-nums">-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Express Shipping</span>
                  <span className="font-bold text-[var(--ink)]">
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[var(--ink)] pt-4 border-t border-[var(--ink)]/10 font-headline">
                  <span>Total</span>
                  <span className="text-[var(--berry)] tabular-nums">₹{total}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white py-4 rounded-xl font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 min-h-[48px] focus-visible:outline-none"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <Link to="/shop" className="block text-center text-xs font-semibold text-secondary hover:text-primary transition-colors">
                or Continue Shopping
              </Link>
            </div>

          </div>
        )}

        {/* Cross-sell row: flavours not in cart ("Complete the routine") */}
        {crossSellProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[var(--ink)]/10">
            <div className="text-center mb-8">
              <span className="eyebrow-label text-[var(--leaf)]">Complete the Routine</span>
              <h2 className="font-headline text-2xl text-[var(--ink)] mt-1">Add Another Flavour to Your Routine</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {crossSellProducts.slice(0, 3).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
};

