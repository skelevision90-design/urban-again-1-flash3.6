import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  ariaLabelPrefix?: string;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onDecrease,
  onIncrease,
  min = 1,
  max = 99,
  size = 'md',
  ariaLabelPrefix = 'Item'
}) => {
  const isMin = quantity <= min;
  const isMax = quantity >= max;

  const btnClass = size === 'sm' ? 'w-8 h-8' : 'w-11 h-11';
  const textClass = size === 'sm' ? 'text-xs font-semibold px-2' : 'text-sm font-bold px-3';

  return (
    <div className="inline-flex items-center border border-[var(--ink)]/15 rounded-xl bg-white shadow-xs">
      <button
        type="button"
        onClick={onDecrease}
        disabled={isMin}
        className={`${btnClass} flex items-center justify-center text-[var(--ink)] hover:bg-[var(--cream)] disabled:opacity-30 disabled:hover:bg-transparent rounded-l-xl transition-colors focus-visible:outline-none`}
        aria-label={`Decrease ${ariaLabelPrefix} quantity`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <span className={`${textClass} tabular-nums min-w-[2rem] text-center text-[var(--ink)]`}>
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={isMax}
        className={`${btnClass} flex items-center justify-center text-[var(--ink)] hover:bg-[var(--cream)] disabled:opacity-30 disabled:hover:bg-transparent rounded-r-xl transition-colors focus-visible:outline-none`}
        aria-label={`Increase ${ariaLabelPrefix} quantity`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

