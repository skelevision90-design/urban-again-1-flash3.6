import React from 'react';
import { clsx } from 'clsx';

interface PillBadgeProps {
  children: React.ReactNode;
  variant?: 'sprout' | 'gold' | 'junior' | 'core' | 'brand' | 'outline';
  className?: string;
  icon?: React.ReactNode;
}

export const PillBadge: React.FC<PillBadgeProps> = ({
  children,
  variant = 'brand',
  className,
  icon
}) => {
  const variantClass = {
    sprout: 'pill-sprout',
    gold: 'pill-gold',
    junior: 'pill-junior',
    core: 'pill-core',
    brand: 'bg-[var(--ink)] text-white',
    outline: 'border border-[var(--ink)]/10 text-secondary bg-white'
  }[variant];

  return (
    <span className={clsx('pill-badge', variantClass, className)}>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};

