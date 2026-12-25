import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItemRef,
  MAX_CART_ITEMS,
  MAX_ITEM_QUANTITY,
  PromoCodeInputSchema,
  StoredCartSchema,
} from '../../shared/schemas';
import { CARPETS, CARPET_ADDONS } from '../data/carpets';
import { CarpetAddonOption, CarpetProduct, CarpetSizeOption, CartItem } from '../types';
import { validatePromoApi } from '../utils/api';
import { useApp } from './AppContext';

const STORAGE_KEY = 'carpet-zoone-cart-v2';
export const FREE_DELIVERY_THRESHOLD = 6000;
const BASE_DELIVERY_FEE = 140;

export interface PromoState {
  code: string;
  type: 'percent' | 'freeship';
  value: number;
}

interface AddToCartParams {
  product: CarpetProduct;
  size: CarpetSizeOption;
  roomBundle: boolean;
  addons: CarpetAddonOption[];
  openDrawer?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (params: AddToCartParams) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  promo: PromoState | null;
  promoDiscount: number;
  deliveryFee: number;
  total: number;
  applyPromo: (rawCode: string) => Promise<{ ok: boolean; error?: string }>;
  removePromo: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Re-hydrates stored cart references strictly against canonical catalog entries.
 * Never trusts prices, titles, or image URLs from localStorage.
 */
function hydrateCartRefs(refs: CartItemRef[]): CartItem[] {
  const hydrated: CartItem[] = [];

  for (const ref of refs) {
    const product = CARPETS.find((c) => c.id === ref.productId);
    if (!product) continue;

    const size = product.sizes.find((s) => s.id === ref.sizeId);
    if (!size) continue;

    const roomBundle = Boolean(ref.roomBundle && product.bundleUpgrade?.enabled);
    const bundleExtraPrice = roomBundle ? product.bundleUpgrade!.extraPrice : 0;

    const uniqueAddonIds = Array.from(new Set(ref.addonIds)).sort();
    const addons = uniqueAddonIds
      .map((id) => CARPET_ADDONS.find((a) => a.id === id))
      .filter((a): a is CarpetAddonOption => Boolean(a));

    const cartKey = `${product.id}__${size.id}__${roomBundle ? 'bundle' : 'single'}__${uniqueAddonIds.join(',')}`;

    hydrated.push({
      cartKey,
      productId: product.id,
      sizeId: size.id,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      image: product.image,
      sizeLabel: size.label,
      unitPrice: size.price,
      roomBundle,
      bundleExtraPrice,
      addons,
      quantity: Math.min(MAX_ITEM_QUANTITY, Math.max(1, Math.trunc(ref.quantity))),
    });
  }

  return hydrated.slice(0, MAX_CART_ITEMS);
}

function serializeCartToRefs(items: CartItem[]): CartItemRef[] {
  return items.slice(0, MAX_CART_ITEMS).map((item) => ({
    productId: item.productId,
    sizeId: item.sizeId,
    roomBundle: item.roomBundle,
    addonIds: item.addons.map((a) => a.id) as CartItemRef['addonIds'],
    quantity: Math.min(MAX_ITEM_QUANTITY, Math.max(1, Math.trunc(item.quantity))),
  }));
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { fulfillmentMode } = useApp();

  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsedJson: unknown = JSON.parse(raw);
      const validated = StoredCartSchema.safeParse(parsedJson);
      if (!validated.success) {
        localStorage.removeItem(STORAGE_KEY);
        return [];
      }
      return hydrateCartRefs(validated.data);
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promo, setPromo] = useState<PromoState | null>(null);

  useEffect(() => {
    try {
      // Persist ONLY minimal validated item references (never prices/HTML/URLs)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializeCartToRefs(items)));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const addToCart = ({
    product,
    size,
    roomBundle,
    addons,
    openDrawer = true,
  }: AddToCartParams) => {
    const addonIds = Array.from(new Set(addons.map((a) => a.id))).sort();
    const cartKey = `${product.id}__${size.id}__${roomBundle ? 'bundle' : 'single'}__${addonIds.join(',')}`;
    const bundleExtraPrice =
      roomBundle && product.bundleUpgrade?.enabled ? product.bundleUpgrade.extraPrice : 0;

    setItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey
            ? { ...i, quantity: Math.min(MAX_ITEM_QUANTITY, i.quantity + 1) }
            : i
        );
      }
      if (prev.length >= MAX_CART_ITEMS) {
        return prev;
      }
      const nextItem: CartItem = {
        cartKey,
        productId: product.id,
        sizeId: size.id,
        nameEn: product.nameEn,
        nameAr: product.nameAr,
        image: product.image,
        sizeLabel: size.label,
        unitPrice: size.price,
        roomBundle,
        bundleExtraPrice,
        addons,
        quantity: 1,
      };
      return [nextItem, ...prev];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (cartKey: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? {
                ...item,
                quantity: Math.min(MAX_ITEM_QUANTITY, item.quantity + delta),
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (cartKey: string) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
    setPromo(null);
  };

  const applyPromo = async (rawCode: string): Promise<{ ok: boolean; error?: string }> => {
    const parsed = PromoCodeInputSchema.safeParse({ code: rawCode });
    if (!parsed.success) {
      return { ok: false, error: 'Invalid promo code format' };
    }

    const result = await validatePromoApi(parsed.data.code);
    if (!result.ok || !result.promo) {
      return { ok: false, error: result.error };
    }

    setPromo(result.promo);
    return { ok: true };
  };

  const removePromo = () => setPromo(null);

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => {
      const addonsSum = item.addons.reduce((aSum, a) => aSum + a.price, 0);
      const itemTotal = (item.unitPrice + item.bundleExtraPrice + addonsSum) * item.quantity;
      return sum + itemTotal;
    }, 0);

    const promoDiscount =
      promo && promo.type === 'percent' ? Math.round(subtotal * promo.value) : 0;

    const discountedSubtotal = Math.max(0, subtotal - promoDiscount);

    const isFreeShipping =
      items.length === 0 ||
      fulfillmentMode === 'pickup' ||
      discountedSubtotal >= FREE_DELIVERY_THRESHOLD ||
      promo?.type === 'freeship';

    const deliveryFee = isFreeShipping ? 0 : BASE_DELIVERY_FEE;
    const total = discountedSubtotal + deliveryFee;

    return { totalItems, subtotal, promoDiscount, deliveryFee, total };
  }, [items, promo, fulfillmentMode]);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        ...totals,
        promo,
        applyPromo,
        removePromo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
