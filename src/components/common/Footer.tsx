import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';
import { CATALOG_DATA } from '../../data/products';

export const Footer: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)] pt-16 pb-12 relative overflow-hidden dark-surface border-t border-white/10">
      <div className="container mx-auto">
        {/* Top Certifications Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-12 mb-12 border-b border-white/10 text-center">
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 backdrop-blur-sm">
            <ShieldCheck className="w-6 h-6 text-[var(--leaf)]" />
            <span className="font-bold text-sm text-white">FSSAI Licensed</span>
            <span className="text-xs text-white/60">Registered & Compliant</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 backdrop-blur-sm">
            <Leaf className="w-6 h-6 text-[var(--leaf)]" />
            <span className="font-bold text-sm text-white">100% Natural</span>
            <span className="text-xs text-white/60">Real Fruit & Cocoa</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 backdrop-blur-sm">
            <Award className="w-6 h-6 text-[var(--leaf)]" />
            <span className="font-bold text-sm text-white">Zero Preservatives</span>
            <span className="text-xs text-white/60">No Harmful Chemicals</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 backdrop-blur-sm">
            <Heart className="w-6 h-6 text-[var(--leaf)]" />
            <span className="font-bold text-sm text-white">Gluten-Free</span>
            <span className="text-xs text-white/60">Gentle on Tummies</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Info & Leaf Motif */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-white/20 bg-white shadow-xs shrink-0 flex items-center justify-center">
                <img
                  src="/assets/logo.png"
                  alt="Urban Vital Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="brand-wordmark text-xl text-white">URBAN VITAL</h3>
                <p className="font-editorial text-xs italic text-white/80">Nourish the Roots</p>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              Multivitamin powder for children made completely from natural resources. No preservatives, no harmful chemicals. Mixes easily with water or milk.
            </p>

            {/* Newsletter Input */}
            <div className="mt-2">
              <label htmlFor="footer-email" className="block text-xs font-bold uppercase tracking-wider text-[var(--leaf)] mb-2">
                Join Urban Vital Parents Club
              </label>
              {subscribed ? (
                <div className="bg-white/10 border border-[var(--leaf)]/40 rounded-lg p-3 text-xs text-[var(--leaf)] font-semibold flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[var(--leaf)] shrink-0" />
                  <span>Thank you! Welcome to the Urban Vital Parents Club.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="bg-white/10 border border-white/20 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[var(--leaf)] flex-1"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-semibold px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center gap-1.5 min-h-[44px]"
                    aria-label="Subscribe to newsletter"
                  >
                    Join <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Flavour Navigation */}
          <div className="md:col-span-3">
            <h4 className="eyebrow-label text-sm text-[var(--leaf)] mb-4">Flavour Lines</h4>
            <ul className="space-y-3 text-sm">
              {CATALOG_DATA.products.map(p => (
                <li key={p.id}>
                  <Link to={`/products/${p.id}`} className="hover:text-[var(--leaf)] transition-colors flex items-center justify-between group">
                    <span className="text-white/80 group-hover:text-white font-medium">{p.line} ({p.flavour})</span>
                    <span className="text-xs text-white/60">{p.benefitLine}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Payment Badges */}
          <div className="md:col-span-4">
            <h4 className="eyebrow-label text-sm text-[var(--leaf)] mb-4">Quick Links & Payment</h4>
            <ul className="space-y-2 text-sm text-white/80 mb-6">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop Range</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">View Cart</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Checkout</Link></li>
            </ul>

            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <p className="text-xs font-bold text-white mb-2">Accepted Payment Methods</p>
              <div className="flex items-center gap-3 text-xs text-white/80">
                <span className="px-2 py-1 rounded bg-white/10 font-bold">UPI</span>
                <span className="px-2 py-1 rounded bg-white/10 font-bold">VISA</span>
                <span className="px-2 py-1 rounded bg-white/10 font-bold">Mastercard</span>
                <span className="px-2 py-1 rounded bg-white/10 font-bold">RuPay</span>
                <span className="px-2 py-1 rounded bg-white/10 font-bold">COD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimers & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Urban Vital Wellness Pvt. Ltd. All rights reserved. Net Wt. 200g per pouch.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>FSSAI Lic. 10021000000123</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

