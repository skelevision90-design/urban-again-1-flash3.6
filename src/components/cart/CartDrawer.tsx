import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Tag, Leaf } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { QuantityStepper } from '../product/QuantityStepper';
import { PriceTag } from '../common/PriceTag';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shippingFee,
    total,
    freeShippingThreshold,
    applyPromoCode
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    if (applyPromoCode(inputCode)) {
      setPromoSuccess(`Promo code ${inputCode.toUpperCase()} applied! 10% Off`);
      setInputCode('');
    } else {
      setPromoError('Invalid code. Try ROOTS10');
    }
  };

  const handleProceedToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Shopping Cart Drawer">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[var(--cream)] shadow-2xl flex flex-col justify-between border-l border-[var(--ink)]/10">
          
          {/* Header */}
          <div className="p-6 bg-white border-b border-[var(--ink)]/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[var(--cream)] flex items-center justify-center text-[var(--berry)]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-headline text-lg text-[var(--ink)]">Your Cart</h2>
                <p className="text-xs text-tertiary font-medium">100% Natural Multivitamins</p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 rounded-full hover:bg-[var(--cream)] text-secondary hover:text-primary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close shopping cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator (Claim Ribbon Themed) */}
          <div className="claim-ribbon-dark px-6 py-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between text-white font-semibold">
              <span className="flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)]" />
                {amountNeededForFreeShipping > 0
                  ? `Add ₹${amountNeededForFreeShipping} more for FREE Shipping!`
                  : "You've unlocked FREE Express Shipping!"}
              </span>
              <span>{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--leaf)] transition-all duration-300 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white border border-[var(--ink)]/10 flex items-center justify-center text-[var(--berry)] shadow-sm">
                  <ShoppingBag className="w-8 h-8 opacity-70" />
                </div>
                <div>
                  <h3 className="font-headline text-xl text-[var(--ink)]">Your Cart is Empty</h3>
                  <p className="text-xs text-secondary mt-1 max-w-xs mx-auto">
                    Start your child's natural multivitamin routine with Sprout, Gold, Junior, or Core!
                  </p>
                </div>
                <button
                  onClick={() => { closeCart(); navigate('/shop'); }}
                  className="bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md transition-all min-h-[44px]"
                >
                  Explore the Range
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.purchaseOption}`}
                  className="bg-white p-4 rounded-2xl border border-[var(--ink)]/10 flex gap-4 items-center shadow-xs"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.line}
                    width={64}
                    height={64}
                    className="w-16 h-16 object-contain rounded-xl p-1 bg-[var(--cream)] shrink-0 border border-[var(--ink)]/5"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <div>
                        <span className={`pill-badge pill-${item.product.id} text-[9px] py-0.5 px-2 mb-0.5 inline-block`}>
                          {item.product.line}
                        </span>
                        <h4 className="font-headline text-sm text-[var(--ink)] truncate">
                          {item.product.flavour} Flavour
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-tertiary hover:text-red-600 p-1.5 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                        aria-label={`Remove ${item.product.line} from cart`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-tertiary mb-2">
                      Net Wt. 200g (10 Scoops)
                    </p>

                    <div className="flex items-center justify-between">
                      <QuantityStepper
                        quantity={item.quantity}
                        onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
                        onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
                        size="sm"
                        ariaLabelPrefix={item.product.line}
                      />
                      <PriceTag price={item.product.price * item.quantity} size="sm" />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-white border-t border-[var(--ink)]/10 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-tertiary absolute left-3 top-3" />
                  <input
                    type="text"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    placeholder="Coupon (e.g. ROOTS10)"
                    className="w-full pl-9 pr-3 py-2 border border-[var(--ink)]/20 rounded-xl text-xs uppercase text-[var(--ink)] focus:outline-none focus:border-[var(--berry)]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[var(--ink)] hover:bg-black/90 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors min-h-[40px]"
                >
                  Apply
                </button>
              </form>

              {promoSuccess && <p className="text-xs font-semibold text-emerald-700">{promoSuccess}</p>}
              {promoError && <p className="text-xs font-semibold text-red-600">{promoError}</p>}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-secondary pt-2 border-t border-[var(--ink)]/10">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Promo Discount (10%)</span>
                    <span className="tabular-nums">-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span>{shippingFee === 0 ? <strong className="text-emerald-700">FREE</strong> : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[var(--ink)] pt-2 border-t border-[var(--ink)]/10 font-headline">
                  <span>Total</span>
                  <span className="text-[var(--berry)] tabular-nums">₹{total}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-bold py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 focus-visible:outline-none min-h-[48px]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-tertiary text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--leaf)]" /> 100% Natural • FSSAI Licensed
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

