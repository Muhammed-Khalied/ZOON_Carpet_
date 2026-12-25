import React from 'react';
import { ArrowRight, Flame, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { t, isRTL, setActiveCategory } = useApp();

  const goToCatalog = (hotDealsOnly: boolean) => {
    setActiveCategory(hotDealsOnly ? 'hot-deals' : 'granada');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1A1A1A] via-[#2B0C0C] to-[#D92323] text-white">
      {/* Subtle Woven Pattern & Warm Glow */}
      <div className="woven-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-24 -end-24 h-96 w-96 rounded-full bg-[#FFC72C]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -start-24 h-80 w-80 rounded-full bg-[#D92323]/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          {/* Promo Eyebrow Pill */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFC72C]/40 bg-[#FFC72C]/15 px-4 py-1.5 backdrop-blur-sm">
            <Flame className="h-4 w-4 text-[#FFC72C]" />
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#FFC72C] sm:text-sm">
              {t.hero.eyebrow}
            </span>
          </div>

          {/* Punchy Condensed Headline */}
          <h1 className="font-impact text-5xl uppercase leading-[1.02] tracking-wide sm:text-6xl lg:text-7xl">
            <span className="block text-white">{t.hero.headlineLine1}</span>
            <span className="block text-[#FFC72C]">{t.hero.headlineLine2}</span>
            <span className="block text-white">{t.hero.headlineLine3}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {t.hero.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => goToCatalog(false)}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D92323] px-7 py-4 font-display text-base font-bold uppercase tracking-wider text-white shadow-xl ring-2 ring-[#FFC72C]/70 transition hover:bg-[#E52521] hover:ring-[#FFC72C] active:scale-95"
            >
              <span>{t.hero.shopCatalog}</span>
              <ArrowRight
                className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${
                  isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => goToCatalog(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-7 py-4 font-display text-base font-bold uppercase tracking-wider text-[#1A1A1A] shadow-promo transition hover:bg-[#F59E0B] active:scale-95"
            >
              <Tag className="h-5 w-5" />
              <span>{t.hero.viewHotDeals}</span>
            </button>
          </div>

          {/* Quick Trust Stats */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <div>
              <div className="font-impact text-2xl text-[#FFC72C] sm:text-3xl">
                {t.hero.stat1Val}
              </div>
              <div className="mt-0.5 text-xs font-medium text-white/75">
                {t.hero.stat1Label}
              </div>
            </div>
            <div>
              <div className="font-impact text-2xl text-[#FFC72C] sm:text-3xl">
                {t.hero.stat2Val}
              </div>
              <div className="mt-0.5 text-xs font-medium text-white/75">
                {t.hero.stat2Label}
              </div>
            </div>
            <div>
              <div className="font-impact text-2xl text-[#FFC72C] sm:text-3xl">
                {t.hero.stat3Val}
              </div>
              <div className="mt-0.5 text-xs font-medium text-white/75">
                {t.hero.stat3Label}
              </div>
            </div>
          </div>
        </div>

        {/* Right Floating Hero Visual */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            {/* Main Room Carpet Showcase Frame */}
            <div className="relative overflow-hidden rounded-3xl border-4 border-[#FFC72C]/70 bg-[#1A1A1A] shadow-2xl">
              <img
                src="./images/photos/غرناطه/photo_85@16-12-2026_08-06-00.jpg"
                alt="Luxury patterned carpets styled in a modern living room"
                className="h-[340px] w-full object-cover sm:h-[430px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent" />

              {/* Bottom Rolled Carpet Inset Strip */}
              <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between gap-3 rounded-2xl bg-[#1A1A1A]/90 px-4 py-3 backdrop-blur-md border border-white/15">
                <div className="flex items-center gap-3">
                  <img
                    src="./images/photos/تريندي/photo_34@16-12-2026_08-01-35.jpg"
                    alt="Rolled carpet weave closeup"
                    className="h-12 w-12 rounded-xl object-cover ring-2 ring-[#FFC72C]"
                  />
                  <div>
                    <div className="font-display text-sm font-bold uppercase tracking-wider text-white">
                      {t.hero.promoSub}
                    </div>
                    <div className="text-xs text-white/75">
                      120×170 • 160×230 • 200×290 • 250×350 cm
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-[#D92323] px-3 py-1.5 font-impact text-sm tracking-wider text-white">
                  {t.hero.promoTag}
                </span>
              </div>
            </div>

            {/* Floating Yellow "100% Stain-Resistant & Factory Direct" Badge */}
            <div className="animate-float-slow absolute -top-5 -end-2 sm:-end-5 z-10 flex items-center gap-2.5 rounded-2xl bg-[#FFC72C] px-4 py-3 text-[#1A1A1A] shadow-promo ring-4 ring-[#1A1A1A]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D92323] text-white">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="leading-tight">
                <div className="font-impact text-sm tracking-wide uppercase">
                  {t.hero.badgeTop}
                </div>
                <div className="font-display text-xs font-extrabold uppercase tracking-wider text-[#B01A1A]">
                  {t.hero.badgeBottom}
                </div>
              </div>
            </div>

            {/* Floating Sparkle Tag bottom-left */}
            <div className="hidden sm:flex absolute -bottom-4 -start-4 z-10 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1A1A1A] shadow-xl ring-2 ring-[#D92323]">
              <Sparkles className="h-4 w-4 text-[#D92323]" />
              <span>18+ Ready-To-Ship Looms</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
