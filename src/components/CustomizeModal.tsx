import React, { useEffect, useState } from 'react';
import { Check, Layers, PackagePlus, Ruler, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { CARPET_ADDONS } from '../data/carpets';
import { formatPrice } from '../data/translations';
import { CarpetAddonOption } from '../types';

export const CustomizeModal: React.FC = () => {
  const { lang, t, customizingProduct, setCustomizingProduct } = useApp();
  const { addToCart } = useCart();

  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [roomBundle, setRoomBundle] = useState<boolean>(false);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  useEffect(() => {
    if (customizingProduct) {
      const defaultSize = customizingProduct.sizes[1] || customizingProduct.sizes[0];
      setSelectedSizeId(defaultSize.id);
      setRoomBundle(Boolean(customizingProduct.isRoomBundleFeatured));
      setSelectedAddonIds([]);
    }
  }, [customizingProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCustomizingProduct(null);
    };
    if (customizingProduct) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [customizingProduct, setCustomizingProduct]);

  if (!customizingProduct) return null;

  const selectedSize =
    customizingProduct.sizes.find((s) => s.id === selectedSizeId) ||
    customizingProduct.sizes[0];

  const selectedAddons: CarpetAddonOption[] = CARPET_ADDONS.filter((a) =>
    selectedAddonIds.includes(a.id)
  );

  const bundlePrice =
    roomBundle && customizingProduct.bundleUpgrade?.enabled
      ? customizingProduct.bundleUpgrade.extraPrice
      : 0;

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const finalTotal = selectedSize.price + bundlePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      product: customizingProduct,
      size: selectedSize,
      roomBundle,
      addons: selectedAddons,
      openDrawer: true,
    });
    setCustomizingProduct(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1A1A1A]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={() => setCustomizingProduct(null)}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-[#FFFDF9] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image Header */}
        <div className="relative h-48 shrink-0 bg-[#1A1A1A] sm:h-56">
          <img
            src={customizingProduct.image}
            alt={lang === 'ar' ? customizingProduct.nameAr : customizingProduct.nameEn}
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/35 to-transparent" />

          <button
            type="button"
            onClick={() => setCustomizingProduct(null)}
            className="absolute top-4 end-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1A1A]/80 text-white backdrop-blur-sm transition hover:bg-[#D92323]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 start-5 end-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC72C] px-2.5 py-0.5 font-display text-xs font-extrabold uppercase text-[#1A1A1A]">
                <Layers className="h-3.5 w-3.5 text-[#D92323]" />
                {lang === 'ar' ? customizingProduct.badgeAr : customizingProduct.badgeEn}
              </span>
              {customizingProduct.discountPercent && (
                <span className="rounded-full bg-[#D92323] px-2.5 py-0.5 font-impact text-xs tracking-wider text-white">
                  -{customizingProduct.discountPercent}% {t.catalog.off}
                </span>
              )}
            </div>
            <h2 className="mt-2 font-impact text-2xl uppercase tracking-wide text-white sm:text-3xl">
              {lang === 'ar' ? customizingProduct.nameAr : customizingProduct.nameEn}
            </h2>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          {/* Quick Specs Strip */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F8F3EA] p-3 text-center text-xs">
            <div>
              <div className="font-bold uppercase text-neutral-400">{t.modal.pile}</div>
              <div className="mt-0.5 font-extrabold text-[#1A1A1A]">
                {customizingProduct.pileHeight}
              </div>
            </div>
            <div className="border-x border-neutral-300/60 px-2">
              <div className="font-bold uppercase text-neutral-400">{t.modal.material}</div>
              <div className="mt-0.5 truncate font-extrabold text-[#1A1A1A]">
                {lang === 'ar'
                  ? customizingProduct.materialAr
                  : customizingProduct.materialEn}
              </div>
            </div>
            <div>
              <div className="font-bold uppercase text-neutral-400">{t.modal.origin}</div>
              <div className="mt-0.5 truncate font-extrabold text-[#1A1A1A]">
                {customizingProduct.origin}
              </div>
            </div>
          </div>

          {/* Step 1: Choose Carpet Size */}
          <div>
            <div className="mb-3 flex items-center gap-2 font-display text-base font-bold uppercase tracking-wider text-[#1A1A1A]">
              <Ruler className="h-4 w-4 text-[#D92323]" />
              <span>{t.modal.selectSize}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {customizingProduct.sizes.map((size) => {
                const active = size.id === selectedSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`flex flex-col items-start rounded-2xl border-2 p-3 text-start transition ${
                      active
                        ? 'border-[#D92323] bg-[#D92323]/5 shadow-sm'
                        : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <span className="text-xs font-extrabold text-[#1A1A1A]">
                      {size.label}
                    </span>
                    <span className="mt-1 font-display text-base font-bold text-[#D92323]">
                      {formatPrice(size.price, lang)}
                    </span>
                    {size.originalPrice && (
                      <span className="text-[11px] font-semibold text-neutral-400 line-through">
                        {formatPrice(size.originalPrice, lang)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Upgrade to Room Bundle */}
          {customizingProduct.bundleUpgrade?.enabled && (
            <div>
              <div className="mb-3 flex items-center gap-2 font-display text-base font-bold uppercase tracking-wider text-[#1A1A1A]">
                <PackagePlus className="h-4 w-4 text-[#D92323]" />
                <span>{t.modal.roomBundleTitle}</span>
              </div>

              <button
                type="button"
                onClick={() => setRoomBundle((v) => !v)}
                className={`flex w-full items-center justify-between gap-4 rounded-2xl border-2 p-4 text-start transition ${
                  roomBundle
                    ? 'border-[#D92323] bg-[#FFC72C]/15 shadow-sm'
                    : 'border-neutral-200 bg-white hover:border-[#FFC72C]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${
                      roomBundle
                        ? 'border-[#D92323] bg-[#D92323] text-white'
                        : 'border-neutral-300 bg-white'
                    }`}
                  >
                    {roomBundle && <Check className="h-4 w-4 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold text-[#1A1A1A]">
                        {lang === 'ar'
                          ? customizingProduct.bundleUpgrade.labelAr
                          : customizingProduct.bundleUpgrade.labelEn}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#FFC72C] px-2 py-0.5 font-impact text-[11px] uppercase tracking-wider text-[#1A1A1A]">
                        <Sparkles className="h-3 w-3 text-[#D92323]" />
                        {t.modal.roomBundleBadge}{' '}
                        {formatPrice(customizingProduct.bundleUpgrade.savings, lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-600">
                      {lang === 'ar'
                        ? customizingProduct.bundleUpgrade.includesAr
                        : customizingProduct.bundleUpgrade.includesEn}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 font-display text-base font-bold text-[#D92323]">
                  +{formatPrice(customizingProduct.bundleUpgrade.extraPrice, lang)}
                </div>
              </button>
            </div>
          )}

          {/* Step 3: Edge Finish / Underlay Add-ons */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-base font-bold uppercase tracking-wider text-[#1A1A1A]">
                {t.modal.addonsTitle}
              </span>
              <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-bold text-neutral-500">
                {t.modal.optional}
              </span>
            </div>

            <div className="space-y-2.5">
              {CARPET_ADDONS.map((addon) => {
                const checked = selectedAddonIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-start transition ${
                      checked
                        ? 'border-[#D92323] bg-[#D92323]/5'
                        : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                          checked
                            ? 'border-[#D92323] bg-[#D92323] text-white'
                            : 'border-neutral-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#1A1A1A]">
                          {lang === 'ar' ? addon.nameAr : addon.nameEn}
                        </div>
                        <div className="text-xs text-neutral-500">
                          {lang === 'ar' ? addon.descAr : addon.descEn}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-display text-sm font-bold text-[#1A1A1A]">
                      +{formatPrice(addon.price, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Bottom Total & CTA */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-neutral-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
              {t.modal.totalPrice}
            </div>
            <div className="font-impact text-2xl tracking-wide text-[#D92323] sm:text-3xl">
              {formatPrice(finalTotal, lang)}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 rounded-full bg-[#D92323] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B01A1A] active:scale-95 sm:text-base"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>{t.modal.addToCart}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
