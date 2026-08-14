import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CATALOG_DATA, Product } from '../data/products';
import { QuantityStepper } from '../components/product/QuantityStepper';
import { PriceTag } from '../components/common/PriceTag';
import { ProductCard } from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';
import { Star, ShieldCheck, Check, ShoppingBag, Leaf, Droplet, ChevronDown } from 'lucide-react';

export const PDPPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const activeId = id && ['sprout', 'gold', 'junior', 'core'].includes(id) ? id : 'sprout';
  const product = CATALOG_DATA.products.find(p => p.id === activeId) || CATALOG_DATA.products[0];
  const otherProducts = CATALOG_DATA.products.filter(p => p.id !== product.id);

  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Accordion open states
  const [openAccordion, setOpenAccordion] = useState<'ingredients' | 'usage' | 'shipping' | null>('ingredients');

  const handleVariantSwitch = (newId: string) => {
    navigate(`/products/${newId}`);
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, quantity, 'one-time');
      setIsAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 3000);
    }, 300);
  };

  const getPillClass = (pid: string) => {
    switch (pid) {
      case 'sprout': return 'pill-sprout';
      case 'gold': return 'pill-gold';
      case 'junior': return 'pill-junior';
      case 'core': return 'pill-core';
      default: return 'pill-sprout';
    }
  };

  const getDiagonalClass = (pid: string) => {
    switch (pid) {
      case 'sprout': return 'diagonal-card-top-sprout';
      case 'gold': return 'diagonal-card-top-gold';
      case 'junior': return 'diagonal-card-top-junior';
      case 'core': return 'diagonal-card-top-core';
      default: return 'diagonal-card-top-sprout';
    }
  };

  return (
    <main className="min-h-screen bg-[var(--cream)] py-8 lg:py-16 pb-28 lg:pb-16 relative">
      
      {/* Toast Notification (Aria-live polite) */}
      <div className="sr-only" aria-live="polite">
        {justAdded ? `Added ${quantity} ${product.line} ${product.flavour} to your shopping cart.` : ''}
        Active product variant switched to {product.line} {product.flavour}.
      </div>

      {justAdded && (
        <div className="fixed top-24 right-4 z-50 bg-[var(--ink)] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-white/20 animate-fade-in">
          <Check className="w-5 h-5 text-[var(--leaf)] shrink-0" />
          <div>
            <p className="font-bold text-xs">Added to Cart!</p>
            <p className="text-[11px] text-white/80">{quantity}x {product.line} ({product.flavour})</p>
          </div>
        </div>
      )}

      <div className="container mx-auto">
        
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-tertiary" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-primary font-bold">{product.line}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Pack Shot on Diagonal Accent Panel with Splash-Curve Mask */}
          <div className="lg:col-span-6 sticky top-28">
            <div className={`rounded-3xl p-8 sm:p-12 relative flex items-center justify-center overflow-hidden border border-[var(--ink)]/10 shadow-md ${getDiagonalClass(product.id)} splash-curve-mask min-h-[420px]`}>
              
              <div className="absolute top-6 left-6 z-10">
                <span className={`pill-badge ${getPillClass(product.id)}`}>
                  {product.line}
                </span>
              </div>

              <div className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary shadow-xs">
                Net Wt. 200g
              </div>

              <img
                src={product.image}
                alt={`Urban Vital ${product.line} ${product.flavour} Multivitamin Powder Packaging`}
                width={320}
                height={380}
                className="w-full max-w-sm h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute bottom-4 left-6 right-6 bg-white/80 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between text-xs text-secondary font-medium shadow-xs">
                <span>10 Servings (200g)</span>
                <span>FSSAI Licensed</span>
                <span>100% Natural</span>
              </div>
            </div>
          </div>

          {/* Right Column: Variant Switcher, Details, Quantity Stepper, CTAs & Accordions */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            <div>
              {/* Variant Switcher Pills */}
              <div className="flex items-center gap-2 mb-4 flex-wrap" role="tablist" aria-label="Variant Selector">
                {CATALOG_DATA.products.map(v => (
                  <button
                    key={v.id}
                    onClick={() => handleVariantSwitch(v.id)}
                    role="tab"
                    aria-selected={v.id === product.id}
                    className={`pill-badge cursor-pointer transition-all min-h-[44px] ${
                      v.id === product.id
                        ? `pill-${v.id} ring-2 ring-offset-2 ring-[var(--ink)] scale-105`
                        : 'bg-gray-100 text-secondary hover:bg-gray-200'
                    }`}
                  >
                    {v.line.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* H1 "Multivitamin Powder" */}
              <h1 className="font-headline text-3xl sm:text-4xl text-[var(--ink)]">
                Multivitamin Powder
              </h1>

              {/* Serif Flavour Line */}
              <p className="font-editorial text-2xl text-[var(--berry)] italic mt-0.5">
                {product.flavour} Flavour
              </p>

              {/* Benefit Callout */}
              <p className="text-xs font-bold text-secondary uppercase tracking-wider mt-2">
                {product.benefitLine}
              </p>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-[var(--ink)]">{product.rating}</span>
                <span className="text-xs text-tertiary">({product.reviewCount} verified parent reviews)</span>
              </div>
            </div>

            {/* Price & Tertiary Net Wt. */}
            <div className="p-4 rounded-2xl bg-white border border-[var(--ink)]/10 flex items-center justify-between">
              <div>
                <PriceTag price={product.price * quantity} originalPrice={product.originalPrice ? product.originalPrice * quantity : undefined} size="lg" />
                <span className="block text-xs text-tertiary mt-0.5 font-medium">
                  Net Wt. 200g (10 Scoops) • ₹59.9 / serving
                </span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 bg-[var(--cream)] text-[var(--ink)] rounded-full border border-[var(--ink)]/10">
                In Stock & Ready to Ship
              </span>
            </div>

            {/* Quantity Stepper & Add to Cart CTA */}
            <div className="flex items-center gap-4 pt-2">
              <QuantityStepper
                quantity={quantity}
                onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
                onIncrease={() => setQuantity(quantity + 1)}
                ariaLabelPrefix={`${product.line} ${product.flavour}`}
              />

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`flex-1 py-4 px-6 rounded-2xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 focus-visible:outline-none min-h-[48px] active:scale-98 ${
                  justAdded
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white'
                }`}
              >
                {isAdding ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : justAdded ? (
                  <>
                    <Check className="w-5 h-5" /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> Add to Cart — ₹{product.price * quantity}
                  </>
                )}
              </button>
            </div>

            {/* Claim Icon Row (3 Claims) */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-[var(--ink)]/10 text-center text-xs font-semibold text-secondary">
              <div className="flex flex-col items-center gap-1.5">
                <Leaf className="w-4 h-4 text-[var(--leaf)] fill-[var(--leaf)]" />
                <span>100% Natural</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[var(--berry)]" />
                <span>No Preservatives</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Droplet className="w-4 h-4 text-[var(--gold)]" />
                <span>Mixes with Water/Milk</span>
              </div>
            </div>

            {/* Accordions (Ingredients / How to use / Storage & shipping) */}
            <div className="space-y-3 pt-4 border-t border-[var(--ink)]/10">
              
              {/* Accordion 1: Ingredients */}
              <div className="bg-white border border-[var(--ink)]/10 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'ingredients' ? null : 'ingredients')}
                  aria-expanded={openAccordion === 'ingredients'}
                  aria-controls="accordion-ingredients"
                  className="w-full p-4 text-left font-bold text-sm text-[var(--ink)] flex items-center justify-between focus-visible:outline-none min-h-[44px]"
                >
                  <span>Ingredients & Nutrient Profile</span>
                  <ChevronDown className={`w-4 h-4 text-secondary transition-transform ${openAccordion === 'ingredients' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'ingredients' && (
                  <div id="accordion-ingredients" className="px-4 pb-4 text-xs text-secondary leading-relaxed border-t border-[var(--ink)]/5 pt-3">
                    <p className="mb-3"><strong>Ingredients:</strong> {product.ingredients}</p>
                    <div className="grid grid-cols-2 gap-2 bg-[var(--cream)] p-3 rounded-xl">
                      {Object.entries(product.nutrients).map(([k, v]) => (
                        <div key={k} className="flex justify-between border-b border-[var(--ink)]/5 pb-1">
                          <span className="font-semibold text-primary">{k}</span>
                          <span className="tabular-nums font-bold text-[var(--berry)]">{v} RDA</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 2: How to use */}
              <div className="bg-white border border-[var(--ink)]/10 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'usage' ? null : 'usage')}
                  aria-expanded={openAccordion === 'usage'}
                  aria-controls="accordion-usage"
                  className="w-full p-4 text-left font-bold text-sm text-[var(--ink)] flex items-center justify-between focus-visible:outline-none min-h-[44px]"
                >
                  <span>How to Use & Daily Serving</span>
                  <ChevronDown className={`w-4 h-4 text-secondary transition-transform ${openAccordion === 'usage' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'usage' && (
                  <div id="accordion-usage" className="px-4 pb-4 text-xs text-secondary leading-relaxed border-t border-[var(--ink)]/5 pt-3 space-y-2">
                    <p>1. Take 1 level scoop (20g) using the included scoop.</p>
                    <p>2. Add into 150ml of warm or cold milk, water, or smoothie.</p>
                    <p>3. Stir for 10 seconds until completely dissolved. Serve daily.</p>
                  </div>
                )}
              </div>

              {/* Accordion 3: Storage & shipping */}
              <div className="bg-white border border-[var(--ink)]/10 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  aria-expanded={openAccordion === 'shipping'}
                  aria-controls="accordion-shipping"
                  className="w-full p-4 text-left font-bold text-sm text-[var(--ink)] flex items-center justify-between focus-visible:outline-none min-h-[44px]"
                >
                  <span>Storage & Express Shipping</span>
                  <ChevronDown className={`w-4 h-4 text-secondary transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'shipping' && (
                  <div id="accordion-shipping" className="px-4 pb-4 text-xs text-secondary leading-relaxed border-t border-[var(--ink)]/5 pt-3 space-y-2">
                    <p><strong>Storage:</strong> Store in a cool, dry place away from direct sunlight. Seal pouch zip tightly after each use.</p>
                    <p><strong>Shipping:</strong> Free express shipping across India on orders above ₹999. Dispatched within 24 hours.</p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* Related Products: The other 3 flavours */}
        <div className="mt-16 pt-12 border-t border-[var(--ink)]/10">
          <div className="text-center mb-8">
            <span className="eyebrow-label text-[var(--leaf)]">Other Flavours</span>
            <h2 className="font-headline text-2xl text-[var(--ink)] mt-1">Explore the Full Range</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>

      {/* Mobile Sticky Bottom Bar (Price + Add to Cart) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-[var(--ink)]/10 p-4 shadow-2xl z-40 flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-primary block">{product.line} ({product.flavour})</span>
          <span className="text-sm font-bold text-[var(--berry)] tabular-nums">₹{product.price * quantity}</span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="bg-[var(--berry)] text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 min-h-[44px]"
        >
          {justAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
          <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
        </button>
      </div>
    </main>
  );
};

