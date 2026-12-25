import React from 'react';
import { CheckCircle2, Flame, PackageCheck, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CARPETS } from '../data/carpets';
import { formatPrice } from '../data/translations';

export const RoomBundlesBanner: React.FC = () => {
  const { lang, t, setCustomizingProduct } = useApp();

  const bundleProducts = CARPETS.filter((p) => p.isRoomBundleFeatured);

  return (
    <section
      id="mega-bundles"
      className="relative overflow-hidden bg-[#1A1A1A] py-14 text-white sm:py-16"
    >
      <div id="room-sets" className="woven-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute top-0 end-0 h-80 w-80 rounded-full bg-[#D92323]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-[#1A1A1A]">
              <Flame className="h-4 w-4 text-[#D92323]" />
              <span>{t.bundlesBanner.eyebrow}</span>
            </div>

            <h2 className="mt-4 font-impact text-4xl uppercase leading-tight tracking-wide sm:text-5xl">
              {t.bundlesBanner.title}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              {t.bundlesBanner.subtitle}
            </p>

            <ul className="mt-6 space-y-3">
              {t.bundlesBanner.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FFC72C]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Featured Room Set Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {bundleProducts.map((product) => {
              const baseSize = product.sizes[1] || product.sizes[0];
              const bundleTotal =
                baseSize.price + (product.bundleUpgrade?.extraPrice || 0);
              const savings = product.bundleUpgrade?.savings || 850;

              return (
                <div
                  key={product.id}
                  onClick={() => setCustomizingProduct(product)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#262626] transition hover:-translate-y-1 hover:border-[#FFC72C]"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={product.image}
                      alt={lang === 'ar' ? product.nameAr : product.nameEn}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute top-2.5 start-2.5 inline-flex items-center gap-1 rounded-md bg-[#FFC72C] px-2 py-0.5 font-impact text-[11px] uppercase tracking-wider text-[#1A1A1A]">
                      <Sparkles className="h-3 w-3 text-[#D92323]" />
                      {lang === 'ar'
                        ? `وفر ${formatPrice(savings, lang)}`
                        : `SAVE ${formatPrice(savings, lang)}`}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-3.5">
                    <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FFC72C]">
                      <PackageCheck className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'ar'
                          ? product.bundleUpgrade?.labelAr
                          : product.bundleUpgrade?.labelEn}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold leading-snug text-white">
                      {lang === 'ar' ? product.nameAr : product.nameEn}
                    </h3>
                    <div className="mt-auto pt-3">
                      <div className="font-display text-lg font-bold text-[#FFC72C]">
                        {formatPrice(bundleTotal, lang)}
                      </div>
                      <button
                        type="button"
                        className="mt-2 w-full rounded-xl bg-[#D92323] py-2 font-display text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E52521]"
                      >
                        {t.bundlesBanner.cta}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
