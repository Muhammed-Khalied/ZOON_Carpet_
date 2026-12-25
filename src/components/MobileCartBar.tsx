import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/translations';

export const MobileCartBar: React.FC = () => {
  const { lang, t } = useApp();
  const { totalItems, total, setIsCartOpen } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-3 start-3 end-3 z-40 md:hidden">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="flex w-full items-center justify-between rounded-2xl bg-[#D92323] px-4 py-3.5 text-white shadow-2xl ring-2 ring-[#FFC72C] active:scale-[0.99]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 min-w-[32px] items-center justify-center rounded-xl bg-[#FFC72C] px-2 font-impact text-sm text-[#1A1A1A]">
            {totalItems}
          </span>
          <div className="text-start leading-tight">
            <div className="font-display text-sm font-bold uppercase tracking-wider">
              {t.cart.viewCart}
            </div>
            <div className="text-[11px] text-white/85">
              {totalItems} {t.cart.itemsLabel}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 font-impact text-lg tracking-wide text-[#FFC72C]">
          <span>{formatPrice(total, lang)}</span>
          <ShoppingBag className="h-5 w-5 text-white" />
        </div>
      </button>
    </div>
  );
};
