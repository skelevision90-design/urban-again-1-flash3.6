import React from 'react';

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PriceTag: React.FC<PriceTagProps> = ({
  price,
  originalPrice,
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'text-sm font-semibold',
    md: 'text-base font-bold',
    lg: 'text-2xl font-bold font-headline'
  }[size];

  return (
    <div className={`inline-flex items-baseline gap-2 tabular-nums ${className}`}>
      <span className={`text-[var(--ink)] ${sizeClasses}`}>
        ₹{price.toLocaleString('en-IN')}
      </span>
      {originalPrice && originalPrice > price && (
        <span className="text-xs text-tertiary line-through">
          ₹{originalPrice.toLocaleString('en-IN')}
        </span>
      )}
    </div>
  );
};

