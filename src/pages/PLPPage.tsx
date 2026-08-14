import React, { useState, useMemo } from 'react';
import { CATALOG_DATA } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, Leaf, Droplet, ArrowUpDown, Filter, RotateCcw } from 'lucide-react';

export const PLPPage: React.FC = () => {
  const [selectedBenefit, setSelectedBenefit] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const benefitFilterMap: Record<string, string> = {
    'all': 'all',
    'growth': 'sprout',
    'bone': 'gold',
    'focus': 'junior',
    'daily': 'core'
  };

  const filteredProducts = useMemo(() => {
    let result = [...CATALOG_DATA.products];

    if (selectedBenefit !== 'all') {
      const targetId = benefitFilterMap[selectedBenefit];
      if (targetId) {
        result = result.filter(p => p.id === targetId);
      }
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedBenefit, sortBy]);

  const comparisonRows = [
    { benefit: "Flavour Profile", sprout: "Natural Strawberry", gold: "Golden Malt", junior: "Dark Cocoa", core: "Vanilla Bean" },
    { benefit: "Core Health Focus", sprout: "Growth & Immunity", gold: "Bone & Heart Health", junior: "Focus & Energy", core: "Daily Energy & Immunity" },
    { benefit: "Key Vitamins", sprout: "Vit C, D3, Zinc, Folate", gold: "Calcium, Vit D3, K2, Mg", junior: "Vit B1, B6, B12, Iron", core: "Vit A, C, D3, B12, Zinc" },
    { benefit: "Mixes with Milk", sprout: true, gold: true, junior: true, core: true },
    { benefit: "Mixes with Water", sprout: true, gold: true, junior: true, core: true },
    { benefit: "Zero Preservatives", sprout: true, gold: true, junior: true, core: true }
  ];

  return (
    <main className="min-h-screen bg-[var(--cream)] pb-16">
      
      {/* Header Band with Diagonal Motif */}
      <div className="diagonal-split-bg py-12 border-b border-[var(--ink)]/10">
        <div className="container mx-auto">
          {/* Breadcrumb */}
          <nav className="text-xs font-semibold text-tertiary mb-3 flex items-center gap-2" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary font-bold">Shop</span>
          </nav>

          <h1 className="font-headline text-4xl sm:text-5xl text-[var(--ink)]">The Range</h1>
          <p className="text-base text-secondary mt-2 max-w-xl leading-relaxed">
            100% natural multivitamin powder for children — no preservatives, no artificial colors, no harmful chemicals. Net Wt. 200g per pouch.
          </p>
        </div>
      </div>

      <div className="container mx-auto mt-8">
        
        {/* Toolbar: Benefit Filter Chips & Sort Select */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-[var(--ink)]/10 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Filter Chips Styled as Pills with aria-pressed */}
          <div className="flex items-center gap-2 flex-wrap" role="toolbar" aria-label="Filter products by benefit">
            <span className="text-xs font-bold uppercase tracking-wider text-tertiary mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>

            <button
              onClick={() => setSelectedBenefit('all')}
              aria-pressed={selectedBenefit === 'all'}
              className={`pill-badge cursor-pointer transition-all min-h-[44px] ${
                selectedBenefit === 'all' ? 'bg-[var(--ink)] text-white' : 'bg-gray-100 text-secondary'
              }`}
            >
              All
            </button>

            <button
              onClick={() => setSelectedBenefit('growth')}
              aria-pressed={selectedBenefit === 'growth'}
              className={`pill-badge pill-sprout cursor-pointer transition-all min-h-[44px] ${
                selectedBenefit === 'growth' ? 'ring-2 ring-offset-2 ring-[var(--berry)]' : ''
              }`}
            >
              Growth & Immunity
            </button>

            <button
              onClick={() => setSelectedBenefit('bone')}
              aria-pressed={selectedBenefit === 'bone'}
              className={`pill-badge pill-gold cursor-pointer transition-all min-h-[44px] ${
                selectedBenefit === 'bone' ? 'ring-2 ring-offset-2 ring-[var(--malt)]' : ''
              }`}
            >
              Bone & Heart
            </button>

            <button
              onClick={() => setSelectedBenefit('focus')}
              aria-pressed={selectedBenefit === 'focus'}
              className={`pill-badge pill-junior cursor-pointer transition-all min-h-[44px] ${
                selectedBenefit === 'focus' ? 'ring-2 ring-offset-2 ring-[var(--cocoa)]' : ''
              }`}
            >
              Focus & Energy
            </button>

            <button
              onClick={() => setSelectedBenefit('daily')}
              aria-pressed={selectedBenefit === 'daily'}
              className={`pill-badge pill-core cursor-pointer transition-all min-h-[44px] ${
                selectedBenefit === 'daily' ? 'ring-2 ring-offset-2 ring-[var(--copper)]' : ''
              }`}
            >
              Daily Energy
            </button>
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <label htmlFor="shop-sort" className="text-xs font-bold uppercase tracking-wider text-tertiary flex items-center gap-1 shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[var(--cream)] border border-[var(--ink)]/20 rounded-xl px-3.5 py-2 text-xs font-bold text-[var(--ink)] focus:outline-none focus:border-[var(--ink)] cursor-pointer min-h-[44px]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Accessibility Result Announcement */}
        <div className="sr-only" aria-live="polite">
          Showing {filteredProducts.length} product variants.
        </div>

        {/* Product Grid (1 / 2 / 4 columns) */}
        {filteredProducts.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-3xl p-12 text-center border border-[var(--ink)]/10 max-w-md mx-auto my-12">
            <p className="font-headline text-xl text-[var(--ink)] mb-2">No matching products found</p>
            <p className="text-xs text-secondary mb-6">Try resetting your benefit filter to see all 4 variants.</p>
            <button
              onClick={() => setSelectedBenefit('all')}
              className="bg-[var(--berry)] text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 mx-auto min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" /> Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* "Not sure which one?" Comparison Block */}
        <section className="bg-white rounded-3xl p-8 border border-[var(--ink)]/10 shadow-md my-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="eyebrow-label text-[var(--berry)]">Side-by-Side Comparison</span>
            <h2 className="font-headline text-2xl sm:text-3xl text-[var(--ink)] mt-1">Not Sure Which One to Pick?</h2>
            <p className="text-sm text-secondary mt-1">Compare all four 100% natural multivitamin variants below.</p>
          </div>

          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--ink)]/10">
                  <th className="p-4 text-tertiary font-bold uppercase tracking-wider">Features & Benefits</th>
                  <th className="p-4 text-[var(--berry)] font-bold text-sm">SPROUT (Strawberry)</th>
                  <th className="p-4 text-[var(--malt)] font-bold text-sm">GOLD (Malt)</th>
                  <th className="p-4 text-[var(--cocoa)] font-bold text-sm">JUNIOR (Cocoa)</th>
                  <th className="p-4 text-[var(--copper)] font-bold text-sm">CORE (Vanilla)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ink)]/5 text-secondary font-medium">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[var(--cream)]/40 transition-colors">
                    <td className="p-4 font-bold text-[var(--ink)]">{row.benefit}</td>
                    <td className="p-4">
                      {typeof row.sprout === 'boolean' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        row.sprout
                      )}
                    </td>
                    <td className="p-4">
                      {typeof row.gold === 'boolean' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        row.gold
                      )}
                    </td>
                    <td className="p-4">
                      {typeof row.junior === 'boolean' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        row.junior
                      )}
                    </td>
                    <td className="p-4">
                      {typeof row.core === 'boolean' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        row.core
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards View */}
          <div className="lg:hidden grid grid-cols-1 gap-6">
            {CATALOG_DATA.products.map(p => (
              <div key={p.id} className="p-5 rounded-2xl bg-[var(--cream)] border border-[var(--ink)]/10">
                <div className="flex items-center justify-between mb-3">
                  <span className={`pill-badge pill-${p.id}`}>{p.line}</span>
                  <span className="font-bold text-sm text-[var(--ink)]">₹{p.price}</span>
                </div>
                <p className="font-headline text-lg text-[var(--ink)]">{p.flavour} Flavour</p>
                <p className="text-xs text-secondary mb-3">{p.benefitLine}</p>
                <div className="space-y-1.5 text-xs text-secondary pt-3 border-t border-[var(--ink)]/10">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 100% Natural Ingredients
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Zero Preservatives
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Mixes with Water or Milk
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Repeat Dark Claim Ribbon Near Footer */}
      <section className="claim-ribbon-dark py-6 mt-16">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 text-center text-xs">
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <Leaf className="w-4 h-4 text-[var(--leaf)]" /> 100% Natural Resources
            </span>
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <ShieldCheck className="w-4 h-4 text-[var(--berry)]" /> No Preservatives
            </span>
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <Droplet className="w-4 h-4 text-[var(--gold)]" /> Mixes easily with Water or Milk
            </span>
          </div>
        </div>
      </section>

    </main>
  );
};

