import React from 'react';
import { Milk, Sparkles, Utensils } from 'lucide-react';

export const UsageSteps: React.FC = () => {
  const steps = [
    {
      number: "1",
      title: "Scoop",
      desc: "Take 1 level scoop (20g) using the scoop included inside each 200g pouch.",
      icon: <Utensils className="w-7 h-7 text-[var(--berry)]" />,
      badgeClass: "pill-sprout"
    },
    {
      number: "2",
      title: "Mix with water or milk",
      desc: "Add to 150ml of warm or cold milk, water, or daily fruit smoothie.",
      icon: <Milk className="w-7 h-7 text-[var(--malt)]" />,
      badgeClass: "pill-gold"
    },
    {
      number: "3",
      title: "Enjoy!",
      desc: "Stir for 10 seconds. Watch it transform into a delicious multivitamin drink kids ask for!",
      icon: <Sparkles className="w-7 h-7 text-[var(--cocoa)]" />,
      badgeClass: "pill-junior"
    }
  ];

  return (
    <div className="py-8">
      <div className="text-center mb-10">
        <span className="eyebrow-label text-[var(--berry)]">Daily Ritual</span>
        <h3 className="font-headline text-3xl text-[var(--ink)] mt-2">How to Use Urban Vital</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map(s => (
          <div key={s.number} className="bg-white p-8 rounded-3xl border border-[var(--ink)]/10 shadow-md flex flex-col items-center text-center group hover:-translate-y-1 transition-all duration-200 relative">
            <span className={`pill-badge ${s.badgeClass} absolute top-4 left-4`}>
              Step {s.number}
            </span>

            <div className="w-16 h-16 rounded-2xl bg-[var(--cream)] flex items-center justify-center mt-6 mb-4 group-hover:scale-110 transition-transform">
              {s.icon}
            </div>

            <h4 className="font-headline text-xl text-[var(--ink)] mb-2">{s.title}</h4>
            <p className="text-sm text-secondary leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

