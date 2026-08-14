import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, Star, Leaf } from 'lucide-react';
import { CATALOG_DATA } from '../../data/products';

import { StrawberryIcon, MaltIcon, CocoaIcon, VanillaIcon } from '../common/FlavourIcons';

// Magnetic Pull 3D Configurable Knobs
const PROXIMITY_RADIUS = 300; // px (--proximity-radius)
const PULL_X = 14; // px (--pull-x)
const PULL_Y = 10; // px (--pull-y)
const PULL_TILT = 4; // deg (--pull-tilt)
const SCALE_MAX = 1.02; // max scale at full magnetic pull
const CHIP_EXTRA_PULL = 6; // extra px for flavour chips lag/pull

export const SplashHero: React.FC = () => {
  const [activeVariantId, setActiveVariantId] = useState<string>('sprout');

  const activeProduct = CATALOG_DATA.products.find(p => p.id === activeVariantId) || CATALOG_DATA.products[0];

  const variants = [
    { id: 'sprout', label: 'Sprout', flavor: 'Strawberry', color: 'var(--berry)', bg: 'rgba(226, 96, 107, 0.15)' },
    { id: 'gold', label: 'Gold', flavor: 'Malt', color: 'var(--malt)', bg: 'rgba(192, 129, 47, 0.15)' },
    { id: 'junior', label: 'Junior', flavor: 'Cocoa', color: 'var(--cocoa)', bg: 'rgba(74, 44, 31, 0.15)' },
    { id: 'core', label: 'Core', flavor: 'Vanilla', color: 'var(--copper)', bg: 'rgba(233, 218, 188, 0.3)' }
  ];

  // Magnetic Pull 3D Physics Refs
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const targetRef = useRef({ transX: 0, transY: 0, rotX: 0, rotY: 0, scale: 1, chipX: 0, chipY: 0, shadowX: 0, shadowY: 0 });
  const currentRef = useRef({ transX: 0, transY: 0, rotX: 0, rotY: 0, scale: 1, chipX: 0, chipY: 0, shadowX: 0, shadowY: 0 });
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const updateRect = () => {
      if (cardRef.current) {
        rectRef.current = cardRef.current.getBoundingClientRect();
      }
    };

    updateRect();

    const handleScrollResize = () => {
      updateRect();
    };

    window.addEventListener('resize', handleScrollResize, { passive: true });
    window.addEventListener('scroll', handleScrollResize, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      if (!rectRef.current) updateRect();
      if (!rectRef.current) return;

      const rect = rectRef.current;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance <= PROXIMITY_RADIUS) {
        const normalizedX = Math.max(-1, Math.min(1, dx / (rect.width / 2)));
        const normalizedY = Math.max(-1, Math.min(1, dy / (rect.height / 2)));
        const rawInfluence = 1 - distance / PROXIMITY_RADIUS;
        const influence = Math.max(0, Math.min(1, rawInfluence));

        // Magnetic Pull Physics: translate TOWARD cursor + tilt in cursor direction
        targetRef.current = {
          transX: normalizedX * PULL_X * influence,
          transY: normalizedY * PULL_Y * influence,
          rotX: -normalizedY * PULL_TILT * influence,
          rotY: normalizedX * PULL_TILT * influence,
          scale: 1 + (SCALE_MAX - 1) * influence,
          chipX: normalizedX * CHIP_EXTRA_PULL * influence,
          chipY: normalizedY * CHIP_EXTRA_PULL * influence,
          shadowX: -normalizedX * 3 * influence, // shadow offsets 2-3px opposite pull
          shadowY: -normalizedY * 3 * influence
        };
      } else {
        targetRef.current = { transX: 0, transY: 0, rotX: 0, rotY: 0, scale: 1, chipX: 0, chipY: 0, shadowX: 0, shadowY: 0 };
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const loop = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;

      // Lerp ~0.12 for springy magnetic pull
      cur.transX += (tgt.transX - cur.transX) * 0.12;
      cur.transY += (tgt.transY - cur.transY) * 0.12;
      cur.rotX += (tgt.rotX - cur.rotX) * 0.12;
      cur.rotY += (tgt.rotY - cur.rotY) * 0.12;
      cur.scale += (tgt.scale - cur.scale) * 0.12;
      cur.chipX += (tgt.chipX - cur.chipX) * 0.12;
      cur.chipY += (tgt.chipY - cur.chipY) * 0.12;
      cur.shadowX += (tgt.shadowX - cur.shadowX) * 0.12;
      cur.shadowY += (tgt.shadowY - cur.shadowY) * 0.12;

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${cur.transX.toFixed(2)}px, ${cur.transY.toFixed(2)}px, 0px) rotateX(${cur.rotX.toFixed(2)}deg) rotateY(${cur.rotY.toFixed(2)}deg) scale(${cur.scale.toFixed(3)})`;
        cardRef.current.style.boxShadow = `${cur.shadowX.toFixed(2)}px ${cur.shadowY.toFixed(2)}px 32px rgba(42, 37, 33, 0.14)`;
        cardRef.current.style.setProperty('--chip-x', `${cur.chipX.toFixed(2)}px`);
        cardRef.current.style.setProperty('--chip-y', `${cur.chipY.toFixed(2)}px`);
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', handleScrollResize);
      window.removeEventListener('scroll', handleScrollResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 diagonal-split-bg">
      <div className="container mx-auto relative z-10">
        
        {/* HERO LAYOUT (SPLIT SCREEN WITH RIGHT SPLASH CURVE VISUAL) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            
            {/* Small-Caps Eyebrow */}
            <div className="eyebrow-label text-[var(--berry)] bg-[var(--berry)]/10 px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-[var(--berry)]/20">
              <Sparkles className="w-3.5 h-3.5 text-[var(--berry)]" />
              <span>100% NATURAL • NO PRESERVATIVES</span>
            </div>

            {/* Headline H1 (Fraunces Warm Serif) */}
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-[var(--ink)]">
              Real food. <br />
              <span className="font-editorial italic text-[var(--berry)]">
                Growing kids. One scoop.
              </span>
            </h1>

            {/* Subline (Secondary Opacity 78%) */}
            <p className="text-base sm:text-lg text-secondary max-w-xl leading-relaxed">
              Multivitamin powder for children made only from natural ingredients — no preservatives, no harmful chemicals. Mixes with water or milk.
            </p>

            {/* Claims Quick Pill Row */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-secondary">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[var(--leaf)]" /> FSSAI Licensed
              </span>
              <span className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-[var(--leaf)]" /> 100% Natural Resources
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[var(--gold)]" /> Net Wt. 200g
              </span>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              {/* Primary Berry CTA */}
              <Link
                to="/shop"
                className="bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 min-h-[48px] focus-visible:outline-none"
              >
                <span>Shop the Range</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              {/* Ghost CTA */}
              <a
                href="#catalog"
                className="border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white font-bold text-base px-6 py-3.5 rounded-xl transition-all text-center min-h-[48px] flex items-center justify-center focus-visible:outline-none"
              >
                Meet the Flavours
              </a>
            </div>

            {/* Trust Rating */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-tertiary">
                4.9/5 Rating from 600+ Happy Parents in India
              </span>
            </div>
          </div>

          {/* Right Column: Magnetic Pull 3D Showcase Card */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center" style={{ perspective: '1200px' }}>
            
            {/* Magnetic Showcase Card */}
            <div
              ref={cardRef}
              className="relative w-full max-w-md aspect-square splash-curve-mask bg-white/80 p-6 shadow-2xl border border-white/60 flex items-center justify-center overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform',
                ['--proximity-radius' as any]: `${PROXIMITY_RADIUS}px`,
                ['--pull-x' as any]: `${PULL_X}px`,
                ['--pull-y' as any]: `${PULL_Y}px`,
                ['--pull-tilt' as any]: `${PULL_TILT}deg`
              }}
            >
              {/* Background Milk Splash Arc */}
              <div className="absolute inset-0 w-full h-full text-[var(--cream)] opacity-90 pointer-events-none" style={{ transform: 'translateZ(-30px)' }}>
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <path d="M 50 200 Q 120 50, 200 100 T 350 200 Q 300 350, 200 300 T 50 200 Z" fill="rgba(248, 243, 233, 0.8)" />
                </svg>
              </div>

              {/* Dashed Ring SVG */}
              <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: 'translateZ(10px)' }}>
                <path d="M 80 150 Q 200 20, 320 150 T 200 380 Z" fill="none" stroke="var(--leaf)" strokeWidth="3" strokeDasharray="6 6" opacity="0.4" />
              </svg>

              {/* Flavour Chips with Extra Layered Magnetic Pull */}
              <div
                className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md text-xs font-bold text-[var(--berry)] flex items-center gap-1.5 pointer-events-none z-20"
                style={{ transform: 'translateZ(40px) translate3d(var(--chip-x, 0px), var(--chip-y, 0px), 0px)' }}
              >
                <StrawberryIcon className="w-4 h-4 text-[var(--berry)] shrink-0" /> Strawberry
              </div>

              <div
                className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md text-xs font-bold text-[var(--malt)] flex items-center gap-1.5 pointer-events-none z-20"
                style={{ transform: 'translateZ(60px) translate3d(var(--chip-x, 0px), var(--chip-y, 0px), 0px)' }}
              >
                <MaltIcon className="w-4 h-4 text-[var(--malt)] shrink-0" /> Malt Grains
              </div>

              <div
                className="absolute bottom-16 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md text-xs font-bold text-[var(--cocoa)] flex items-center gap-1.5 pointer-events-none z-20"
                style={{ transform: 'translateZ(75px) translate3d(var(--chip-x, 0px), var(--chip-y, 0px), 0px)' }}
              >
                <CocoaIcon className="w-4 h-4 text-[var(--cocoa)] shrink-0" /> Cocoa
              </div>

              <div
                className="absolute bottom-16 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md text-xs font-bold text-[var(--copper)] flex items-center gap-1.5 pointer-events-none z-20"
                style={{ transform: 'translateZ(90px) translate3d(var(--chip-x, 0px), var(--chip-y, 0px), 0px)' }}
              >
                <VanillaIcon className="w-4 h-4 text-[var(--copper)] shrink-0" /> Vanilla
              </div>

              {/* Pack Shot Hero Visual */}
              <div className="relative z-10 w-48 sm:w-56 h-auto" style={{ transform: 'translateZ(70px)' }}>
                <img
                  src={activeProduct.image}
                  alt={`Urban Vital ${activeProduct.line} ${activeProduct.flavour}`}
                  width={250}
                  height={300}
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Bottom Claim Ribbon Badge */}
              <div
                className="absolute bottom-3 bg-[var(--ink)] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md flex items-center gap-1.5 pointer-events-none z-20"
                style={{ transform: 'translateZ(55px)' }}
              >
                <Leaf className="w-3.5 h-3.5 text-[var(--leaf)]" />
                <span>Real Food → Daily Nutrition</span>
              </div>
            </div>

            {/* Interactive Flavour Selector Bar (Untouched & Fully Functional) */}
            <div className="flex items-center gap-2 mt-4 p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[var(--ink)]/10 shadow-sm z-20">
              {variants.map(v => (
                <button
                  key={v.id}
                  onClick={() => setActiveVariantId(v.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    activeVariantId === v.id
                      ? 'bg-[var(--ink)] text-white shadow-sm scale-105'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};



