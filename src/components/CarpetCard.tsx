import React, { useState } from 'react';
import { Check, Flame, Layers, Plus, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/translations';
import { CarpetProduct } from '../types';

interface CarpetCardProps {
  product: CarpetProduct;
}

export const CarpetCard: React.FC<CarpetCardProps> = ({ product }) => {
  const { lang, t, setCustomizingProduct } = useApp();
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // Default displayed size is 160x230 (index 1) if available, otherwise index 0
  const defaultSize = product.sizes[1] || product.sizes[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      product,
      size: defaultSize,
      roomBundle: false,
      addons: [],
      openDrawer: false,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      onClick={() => setCustomizingProduct(product)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[16px] border border-neutral-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D92323]/40 hover:shadow-cardHover"
    >
      {/* Image Area with Zoom-on-Hover */}
      <div className="relative h-56 w-full overflow-hidden bg-[#F8F3EA]">
        <img
          src={product.image}
          alt={lang === 'ar' ? product.nameAr : product.nameEn}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/55 via-transparent to-transparent" />

        {/* Top-Left Durability / Pile-Height Badge */}
        <div className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-[#1A1A1A]/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          <Layers className="h-3 w-3 text-[#FFC72C]" />
          <span>{lang === 'ar' ? product.badgeAr : product.badgeEn}</span>
        </div>

        {/* Top-Right Yellow Discount / HOT DEAL Sticker */}
        {product.discountPercent ? (
          <div className="absolute top-3 end-3 flex items-center gap-1 rounded-lg bg-[#FFC72C] px-2.5 py-1 font-impact text-xs tracking-wider text-[#1A1A1A] shadow-md ring-2 ring-[#1A1A1A]/15">
            <Flame className="h-3.5 w-3.5 text-[#D92323]" />
            <span>
              -{product.discountPercent}% {t.catalog.off}
            </span>
          </div>
        ) : product.isHotDeal ? (
          <div className="absolute top-3 end-3 rounded-lg bg-[#D92323] px-2.5 py-1 font-impact text-xs tracking-wider text-white shadow-md">
            {t.catalog.hotDeal}
          </div>
        ) : null}

        {/* Bottom-Left Room Bundle Available Pill */}
        {product.bundleUpgrade?.enabled && (
          <div className="absolute bottom-3 start-3 rounded-md bg-[#D92323] px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-white shadow">
            {lang === 'ar' ? 'متوفر كباقة غرفة' : 'Room Bundle Available'}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#D92323]">
            {lang === 'ar' ? product.nameAr : product.nameEn}
          </h3>
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600 sm:text-[13px]">
          {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
        </p>

        {/* Default Size Pill + Customize hint */}
        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-semibold text-neutral-500">
          <span className="rounded-md bg-[#F8F3EA] px-2 py-1 text-[#1A1A1A]">
            {defaultSize.label}
          </span>
          <span className="inline-flex items-center gap-1 text-[#D92323] group-hover:underline">
            <SlidersHorizontal className="h-3 w-3" />
            {t.catalog.customize}
          </span>
        </div>

        {/* Footer: Condensed Price Tag + Quick Add (+) Button */}
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-neutral-100 pt-3.5">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              {t.catalog.from}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold tracking-tight text-[#D92323]">
                {formatPrice(defaultSize.price, lang)}
              </span>
              {defaultSize.originalPrice && (
                <span className="text-xs font-semibold text-neutral-400 line-through">
                  {formatPrice(defaultSize.originalPrice, lang)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow-md transition active:scale-95 ${
              justAdded
                ? 'bg-emerald-600'
                : 'bg-[#D92323] hover:bg-[#B01A1A]'
            }`}
            aria-label={`Add ${product.nameEn} to cart`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>{t.catalog.added}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 stroke-[2.8]" />
                <span>{t.catalog.quickAdd}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
