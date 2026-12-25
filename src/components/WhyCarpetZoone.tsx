import React from 'react';
import { BadgePercent, Layers, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WhyCarpetZoone: React.FC = () => {
  const { t } = useApp();

  const icons = [Layers, BadgePercent, Truck];

  return (
    <section id="about" className="bg-[#FFFDF9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#D92323]/10 px-4 py-1 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#D92323]">
            {t.why.eyebrow}
          </span>
          <h2 className="mt-3 font-impact text-3xl uppercase tracking-wide text-[#1A1A1A] sm:text-5xl">
            {t.why.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {t.why.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.why.cards.map((card, index) => {
            const Icon = icons[index];
            return (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-3xl border-2 border-[#1A1A1A]/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D92323]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D92323] text-white shadow-md transition-transform group-hover:scale-105">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-[#FFC72C] px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#1A1A1A]">
                    {card.stat}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-wide text-[#1A1A1A]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                  {card.desc}
                </p>

                <div className="mt-6 h-1.5 w-16 rounded-full bg-[#D92323] transition-all duration-300 group-hover:w-28" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
