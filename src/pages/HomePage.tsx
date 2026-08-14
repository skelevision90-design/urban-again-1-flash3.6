import React, { useState } from 'react';
import { SplashHero } from '../components/hero/SplashHero';
import { ProductCard } from '../components/product/ProductCard';
import { UsageSteps } from '../components/product/UsageSteps';
import { CATALOG_DATA, BUNDLE_DEALS } from '../data/products';
import { ShieldCheck, Sparkles, Droplet, Leaf, ChevronDown, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'sprout' | 'gold' | 'junior' | 'core'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredProducts = selectedFilter === 'all'
    ? CATALOG_DATA.products
    : CATALOG_DATA.products.filter(p => p.id === selectedFilter);

  const faqs = [
    {
      q: "How is Urban Vital different from standard chocolate malt drinks?",
      a: "Urban Vital is 100% natural with zero artificial colors, preservatives, or refined white sugar. Standard malt drinks are up to 60% sugar! We use real fruit powder, cocoa, malt, and vanilla with natural Stevia and essential vitamins formulated specifically for kids."
    },
    {
      q: "What age group is Urban Vital suitable for?",
      a: "Urban Vital is formulated according to ICMR-NIN guidelines for growing children aged 3 to 14. 1 scoop (20g) per day provides up to 100% of essential daily vitamin RDA."
    },
    {
      q: "How do I serve it to my child?",
      a: "Simply take 1 level scoop (20g) using the included scoop, add it to 150ml of warm or cold milk or water, stir for 10 seconds, and serve! You can also blend it into daily fruit smoothies."
    },
    {
      q: "Is Urban Vital licensed by FSSAI?",
      a: "Yes! Urban Vital is 100% FSSAI-licensed in India, manufactured in GMP-certified facilities, and every batch undergoes rigorous heavy-metal and microbial testing."
    }
  ];

  const parentTestimonials = [
    {
      name: "Priya Sharma",
      role: "Mother of 6-year-old Kabir",
      location: "Mumbai",
      text: "Kabir loves the Strawberry Sprout flavour! He drinks it every morning with milk before school without any tantrums. I love that it has no preservatives or fake sugars.",
      rating: 5,
      flavour: "Sprout (Strawberry)"
    },
    {
      name: "Dr. Ananya Roy",
      role: "Pediatric Nutrition Specialist & Mom",
      location: "Bengaluru",
      text: "I recommend Urban Vital to parents seeking a clean multivitamin powder. The nutrient absorption profile is excellent and the ingredients are completely natural.",
      rating: 5,
      flavour: "Gold (Malt)"
    },
    {
      name: "Vikram Mehta",
      role: "Father of two (8 & 11 yrs)",
      location: "Delhi NCR",
      text: "We bought the 4-pouch variety pack. Junior Cocoa and Core Vanilla are absolute hits at our home. Blends easily in warm milk with zero lumps.",
      rating: 5,
      flavour: "Junior (Cocoa)"
    }
  ];

  return (
    <main className="min-h-screen">
      
      {/* 2. HERO (STAR OF THE SHOW) */}
      <SplashHero />

      {/* 3. DARK CLAIM RIBBON (MOTIF 3) */}
      <section className="claim-ribbon-dark py-6 relative z-20">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 text-center">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[var(--leaf)]">
                <Leaf className="w-5 h-5 fill-[var(--leaf)]" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-white leading-tight">100% Natural</p>
                <p className="text-xs text-white/60">Made from natural resources</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-white/10" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[var(--berry)]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-white leading-tight">No Preservatives</p>
                <p className="text-xs text-white/60">Zero harmful chemicals</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-white/10" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[var(--gold)]">
                <Droplet className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-white leading-tight">Mixes with Water or Milk</p>
                <p className="text-xs text-white/60">Instant smooth blend</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. "WHY PARENTS TRUST IT" — 3 BENEFIT CARDS WITH LEAF BULLETS */}
      <section id="why-natural" className="py-16 lg:py-24 bg-[var(--cream)]">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-label text-[var(--berry)]">Trusted Clean Nutrition</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-[var(--ink)] mt-2">
              Why Parents Trust Urban Vital
            </h2>
            <p className="text-base text-secondary mt-3">
              Designed from the ground up to replace synthetic, sugar-laden syrups with 100% natural multivitamin powder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white rounded-3xl p-8 border border-[var(--ink)]/10 shadow-md hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--berry)]/10 text-[var(--berry)] flex items-center justify-center mb-6">
                  <Leaf className="w-6 h-6 fill-[var(--berry)]" />
                </div>
                <h3 className="font-headline text-xl text-[var(--ink)] mb-3">Nothing Artificial</h3>
                <p className="text-sm text-secondary leading-relaxed mb-6">
                  Formulated exclusively with natural fruit extracts, cocoa beans, malt grains, and Madagascar vanilla. No synthetic flavors or fake colors.
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-secondary pt-4 border-t border-[var(--ink)]/5">
                <li className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)] shrink-0" />
                  <span>Whole food source vitamins</span>
                </li>
                <li className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)] shrink-0" />
                  <span>Stevia natural sweetener</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl p-8 border border-[var(--ink)]/10 shadow-md hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--malt)]/10 text-[var(--malt)] flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-xl text-[var(--ink)] mb-3">No Preservatives</h3>
                <p className="text-sm text-secondary leading-relaxed mb-6">
                  Zero chemical stabilizers, zero synthetic binders, zero sodium benzoate. Pure dry-blended powder sealed for fresh, safe shelf life.
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-secondary pt-4 border-t border-[var(--ink)]/5">
                <li className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)] shrink-0" />
                  <span>FSSAI certified facility</span>
                </li>
                <li className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)] shrink-0" />
                  <span>Heavy metal lab tested</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl p-8 border border-[var(--ink)]/10 shadow-md hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--leaf)]/20 text-[var(--ink)] flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-xl text-[var(--ink)] mb-3">Made for Growing Kids</h3>
                <p className="text-sm text-secondary leading-relaxed mb-6">
                  Optimized daily RDA ratio of Vitamin D3, B12, Iron, Zinc, Calcium, and Folate to power physical growth, immunity, and school focus.
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-secondary pt-4 border-t border-[var(--ink)]/5">
                <li className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)] shrink-0" />
                  <span>Ages 3 to 14 formulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[var(--leaf)] fill-[var(--leaf)] shrink-0" />
                  <span>Gluten-free & tummy gentle</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FLAVOUR LINEUP: 4 PRODUCT CARDS THEMED BY VARIANT ACCENTS */}
      <section id="catalog" className="py-16 lg:py-24 bg-white border-y border-[var(--ink)]/10">
        <div className="container mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow-label text-[var(--leaf)]">Four Variants • Net Wt. 200g</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-[var(--ink)] mt-2">
              The Urban Vital Lineup
            </h2>
            <p className="text-base text-secondary mt-2">
              Select a variant below to view formulation details or add directly to your cart.
            </p>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`pill-badge min-h-[44px] cursor-pointer transition-all ${
                  selectedFilter === 'all' ? 'bg-[var(--ink)] text-white' : 'bg-gray-100 text-secondary'
                }`}
              >
                All 4 Flavours
              </button>
              <button
                onClick={() => setSelectedFilter('sprout')}
                className={`pill-badge pill-sprout min-h-[44px] cursor-pointer transition-all ${
                  selectedFilter === 'sprout' ? 'ring-2 ring-offset-2 ring-[var(--berry)]' : ''
                }`}
              >
                Sprout (Strawberry)
              </button>
              <button
                onClick={() => setSelectedFilter('gold')}
                className={`pill-badge pill-gold min-h-[44px] cursor-pointer transition-all ${
                  selectedFilter === 'gold' ? 'ring-2 ring-offset-2 ring-[var(--malt)]' : ''
                }`}
              >
                Gold (Malt)
              </button>
              <button
                onClick={() => setSelectedFilter('junior')}
                className={`pill-badge pill-junior min-h-[44px] cursor-pointer transition-all ${
                  selectedFilter === 'junior' ? 'ring-2 ring-offset-2 ring-[var(--cocoa)]' : ''
                }`}
              >
                Junior (Cocoa)
              </button>
              <button
                onClick={() => setSelectedFilter('core')}
                className={`pill-badge pill-core min-h-[44px] cursor-pointer transition-all ${
                  selectedFilter === 'core' ? 'ring-2 ring-offset-2 ring-[var(--copper)]' : ''
                }`}
              >
                Core (Vanilla)
              </button>
            </div>
          </div>

          {/* Grid of Product Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* 6. HOW TO USE: 3 STEPS WITH PILL NUMBERS & DIAGONAL DIVIDER ABOVE */}
      <div className="w-full h-12 bg-gradient-to-r from-[var(--cream)] to-[#F0E6D2] clip-polygon" />
      <section className="py-16 bg-[var(--cream)]">
        <div className="container mx-auto">
          <UsageSteps />
        </div>
      </section>

      {/* 7. INGREDIENT STORY BAND ON DIAGONAL SPLIT BACKGROUND */}
      <section className="py-20 diagonal-split-bg relative overflow-hidden border-y border-[var(--ink)]/10">
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <span className="eyebrow-label text-[var(--berry)] mb-2 inline-block">Real Ingredients Story</span>
          <h2 className="font-headline text-3xl sm:text-4xl text-[var(--ink)] mb-4">
            From Nature to Your Child's Daily Glass
          </h2>
          <p className="font-editorial text-xl sm:text-2xl text-secondary leading-relaxed italic max-w-3xl mx-auto">
            "We source real sun-ripened strawberries, golden malted barley, single-origin cocoa pods, and pure vanilla beans — turning raw plant goodness into essential daily vitamins."
          </p>
          <p className="text-xs text-tertiary mt-6 tracking-wide uppercase font-semibold">
            100% Natural Resources • No Preservatives • Net Wt. 200g per pouch
          </p>
        </div>
      </section>

      {/* 8. THREE PARENT TESTIMONIAL CARDS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-label text-[var(--leaf)]">Verified Reviews</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-[var(--ink)] mt-2">
              Loved by Parents & Kids Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {parentTestimonials.map((t, i) => (
              <div key={i} className="bg-[var(--cream)] rounded-3xl p-8 border border-[var(--ink)]/10 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex text-amber-500 mb-4">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-secondary leading-relaxed italic mb-6">
                    "{t.text}"
                  </p>
                </div>
                <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-[var(--ink)]">{t.name}</p>
                    <p className="text-xs text-tertiary">{t.role} • {t.location}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--berry)] bg-[var(--berry)]/10 px-2.5 py-1 rounded-full">
                    {t.flavour}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION (4 REAL QUESTIONS, KEYBOARD ACCESSIBLE) */}
      <section id="faq" className="py-16 lg:py-24 bg-[var(--cream)] border-t border-[var(--ink)]/10">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="eyebrow-label text-[var(--leaf)]">Parent Knowledge Base</span>
            <h2 className="font-headline text-3xl text-[var(--ink)] mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-[var(--ink)]/10 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-base text-[var(--ink)] flex items-center justify-between gap-4 focus-visible:outline-none min-h-[44px]"
                  aria-expanded={openFaq === idx}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[var(--leaf)] shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div id={`faq-answer-${idx}`} className="px-5 pb-5 text-sm text-secondary leading-relaxed border-t border-[var(--ink)]/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. MULTI-PACK BUNDLES ROW */}
      <section className="py-16 bg-white border-t border-[var(--ink)]/10">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow-label text-[var(--berry)]">Value Bundles</span>
            <h2 className="font-headline text-3xl text-[var(--ink)] mt-2">
              Save Up To 20% With Multi-Pouch Packs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BUNDLE_DEALS.map((bundle) => (
              <div
                key={bundle.id}
                className={`bg-[var(--cream)] rounded-3xl p-8 border ${
                  bundle.id === 'variety'
                    ? 'border-2 border-[var(--berry)] shadow-xl relative scale-105'
                    : 'border-[var(--ink)]/10 shadow-sm'
                } flex flex-col justify-between`}
              >
                {bundle.id === 'variety' && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[var(--berry)] text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                    Best Value
                  </span>
                )}

                <div>
                  <span className="text-xs font-bold text-[var(--berry)] uppercase tracking-wider">
                    {bundle.badge}
                  </span>
                  <h3 className="font-headline text-xl text-[var(--ink)] mt-1">{bundle.name}</h3>
                  <p className="text-xs text-tertiary mt-1">{bundle.description}</p>

                  <div className="my-6 pt-6 border-t border-[var(--ink)]/10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-headline text-3xl text-[var(--ink)] tabular-nums">
                        ₹{bundle.id === 'single' ? 599 : bundle.id === 'duo' ? 1078 : 1916}
                      </span>
                      {bundle.discountPercent > 0 && (
                        <span className="text-sm text-tertiary line-through">
                          ₹{bundle.id === 'duo' ? 1198 : 2396}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-secondary font-medium">
                      Includes Free Express Shipping across India
                    </span>
                  </div>
                </div>

                <Link
                  to="/shop"
                  className={`w-full py-3.5 rounded-xl font-bold text-sm text-center transition-all min-h-[44px] flex items-center justify-center ${
                    bundle.id === 'variety'
                      ? 'bg-[var(--berry)] text-white hover:bg-[var(--berry)]/90 shadow-md'
                      : 'bg-[var(--ink)] text-white hover:bg-black/90'
                  }`}
                >
                  Explore Bundles
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};

