import React from 'react';
import { NutrientProfile } from '../../data/products';

interface NutrientTableProps {
  nutrients: NutrientProfile;
  servingSize?: string;
}

export const NutrientTable: React.FC<NutrientTableProps> = ({
  nutrients,
  servingSize = "1 scoop (20g)"
}) => {
  const nutrientEntries = Object.entries(nutrients);

  return (
    <div className="bg-white border border-[var(--ink)]/10 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--ink)]/10">
        <div>
          <h4 className="font-headline text-base text-[var(--ink)]">Nutritional Facts</h4>
          <p className="text-xs text-secondary">Per Serving: {servingSize}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 bg-[var(--leaf)]/20 text-[var(--ink)] rounded-full border border-[var(--leaf)]/40">
          100% RDA Compliant
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
        {nutrientEntries.map(([nutrient, value]) => (
          <div key={nutrient} className="flex items-center justify-between py-2 border-b border-[var(--ink)]/10 text-sm">
            <span className="font-medium text-secondary">{nutrient}</span>
            <span className="font-bold text-[var(--berry)] tabular-nums">{value} RDA</span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-tertiary mt-4 leading-normal">
        * % Recommended Daily Allowance (RDA) established by ICMR-NIN guidelines for growing children (ages 3–12).
      </p>
    </div>
  );
};

