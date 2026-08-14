import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Check, Eye } from 'lucide-react';
import { Product } from '../../data/products';
import { PriceTag } from '../common/PriceTag';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);

    setTimeout(() => {
      addToCart(product, 1, 'one-time');
      setIsAdding(false);
      setJustAdded(true);

      setTimeout(() => {
        setJustAdded(false);
      }, 2000);
    }, 250);
  };

  const getPillClass = (id: string) => {
    switch (id) {
      case 'sprout': return 'pill-sprout';
      case 'gold': return 'pill-gold';
      case 'junior': return 'pill-junior';
      case 'core': return 'pill-core';
      default: return 'pill-sprout';
    }
  };

  const getDiagonalClass = (id: string) => {
    switch (id) {
      case 'sprout': return 'diagonal-card-top-sprout';
      case 'gold': return 'diagonal-card-top-gold';
      case 'junior': return 'diagonal-card-top-junior';
      case 'core': return 'diagonal-card-top-core';
      default: return 'diagonal-card-top-sprout';
    }
  };

  return (
    <div className="group bg-white rounded-3xl border border-[var(--ink)]/10 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative">
      
      {/* Product Card Image Container with Diagonal Top Cut Motif */}
      <Link to={`/products/${product.id}`} className={`relative block p-6 aspect-square flex items-center justify-center ${getDiagonalClass(product.id)}`}>
        
        {/* Flavour Pill Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`pill-badge ${getPillClass(product.id)}`}>
            {product.line}
          </span>
        </div>

        {/* Weight Tag */}
        <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-secondary shadow-xs">
          Net Wt. 200g
        </div>

        {/* Product Packaging Photography */}
        <img
          src={product.image}
          alt={`Urban Vital ${product.line} ${product.flavour} Multivitamin Powder`}
          loading="lazy"
          width={220}
          height={260}
          className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Card Content Details */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
        
        <div>
          {/* Benefit Line (78% opacity secondary text) */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-bold text-secondary">
              {product.benefitLine}
            </span>

            <div className="flex items-center gap-1 text-xs font-bold text-primary">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>{product.rating}</span>
            </div>
          </div>

          {/* Product Title in Fraunces Serif */}
          <Link to={`/products/${product.id}`} className="block hover:text-[var(--berry)] transition-colors">
            <h3 className="font-headline text-xl text-[var(--ink)]">
              {product.flavour} Flavour
            </h3>
          </Link>

          {/* Flavour Profile Description at 78% opacity */}
          <p className="text-xs text-secondary mt-1.5 line-clamp-2 leading-relaxed">
            {product.flavourNotes}
          </p>
        </div>

        {/* Price & Actions Row */}
        <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between gap-3">
          <div>
            <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" />
            <span className="block text-[10px] text-tertiary font-medium">
              100% Natural • 10 Servings
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* View Detail Link */}
            <Link
              to={`/products/${product.id}`}
              className="p-2.5 rounded-xl border border-[var(--ink)]/20 hover:bg-[var(--cream)] text-[var(--ink)] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={`View details for ${product.line} ${product.flavour}`}
            >
              <Eye className="w-4 h-4" />
            </Link>

            {/* Quick Add Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95 min-h-[44px] ${
                justAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white'
              }`}
              aria-label={`Add Urban Vital ${product.line} ${product.flavour} to cart`}
            >
              {isAdding ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : justAdded ? (
                <>
                  <Check className="w-4 h-4" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

