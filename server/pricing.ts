import { CARPETS, CARPET_ADDONS } from '../src/data/carpets';
import { CartItemRef, CheckoutOrderInput } from '../shared/schemas';

export const FREE_DELIVERY_THRESHOLD = 6000;
export const BASE_DELIVERY_FEE = 140;

interface ServerPromoRule {
  code: string;
  type: 'percent' | 'freeship';
  value: number;
  active: boolean;
}

// Authoritative promo table — lives ONLY on the server, never trusted from client
const SERVER_PROMOS: Record<string, ServerPromoRule> = {
  ZOONE15: { code: 'ZOONE15', type: 'percent', value: 0.15, active: true },
  WELCOME10: { code: 'WELCOME10', type: 'percent', value: 0.1, active: true },
  FREESHIP: { code: 'FREESHIP', type: 'freeship', value: 0, active: true },
};

export interface AuthoritativeLineItem {
  productId: string;
  nameEn: string;
  sizeId: string;
  sizeLabel: string;
  unitPrice: number;
  roomBundle: boolean;
  bundleExtraPrice: number;
  addonIds: string[];
  addonsTotal: number;
  quantity: number;
  lineTotal: number;
}

export interface AuthoritativeQuote {
  items: AuthoritativeLineItem[];
  subtotal: number;
  promoCode: string | null;
  promoDiscount: number;
  deliveryFee: number;
  total: number;
  currency: 'EGP';
}

export function lookupPromo(rawCode: string): ServerPromoRule | null {
  const normalized = rawCode.trim().toUpperCase();
  const rule = SERVER_PROMOS[normalized];
  return rule && rule.active ? rule : null;
}

/**
 * Recalculates every price, bundle upgrade, addon, promo discount, and delivery fee
 * strictly from authoritative server catalog records. Rejects unknown product/size IDs.
 */
export function calculateAuthoritativeQuote(
  itemRefs: CartItemRef[],
  fulfillmentMode: CheckoutOrderInput['fulfillmentMode'],
  rawPromoCode?: string
): AuthoritativeQuote {
  const pricedItems: AuthoritativeLineItem[] = itemRefs.map((ref) => {
    const product = CARPETS.find((c) => c.id === ref.productId);
    if (!product) {
      throw new PricingError(`Unknown product: ${ref.productId}`);
    }

    const size = product.sizes.find((s) => s.id === ref.sizeId);
    if (!size) {
      throw new PricingError(`Invalid size '${ref.sizeId}' for product '${ref.productId}'`);
    }

    const roomBundleApplied = Boolean(ref.roomBundle && product.bundleUpgrade?.enabled);
    const bundleExtraPrice = roomBundleApplied ? product.bundleUpgrade!.extraPrice : 0;

    // Deduplicate addonIds so attackers cannot double-charge or manipulate array length
    const uniqueAddonIds = Array.from(new Set(ref.addonIds));
    const addonsTotal = uniqueAddonIds.reduce((sum, addonId) => {
      const addon = CARPET_ADDONS.find((a) => a.id === addonId);
      if (!addon) {
        throw new PricingError(`Unknown addon: ${addonId}`);
      }
      return sum + addon.price;
    }, 0);

    const lineTotal = (size.price + bundleExtraPrice + addonsTotal) * ref.quantity;

    return {
      productId: product.id,
      nameEn: product.nameEn,
      sizeId: size.id,
      sizeLabel: size.label,
      unitPrice: size.price,
      roomBundle: roomBundleApplied,
      bundleExtraPrice,
      addonIds: uniqueAddonIds,
      addonsTotal,
      quantity: ref.quantity,
      lineTotal,
    };
  });

  const subtotal = pricedItems.reduce((sum, i) => sum + i.lineTotal, 0);

  let promoRule: ServerPromoRule | null = null;
  if (rawPromoCode) {
    promoRule = lookupPromo(rawPromoCode);
    if (!promoRule) {
      throw new PricingError('Invalid or expired promo code');
    }
  }

  const promoDiscount =
    promoRule && promoRule.type === 'percent'
      ? Math.round(subtotal * promoRule.value)
      : 0;

  const discountedSubtotal = Math.max(0, subtotal - promoDiscount);
  const isFreeShipping =
    fulfillmentMode === 'pickup' ||
    discountedSubtotal >= FREE_DELIVERY_THRESHOLD ||
    promoRule?.type === 'freeship';

  const deliveryFee = isFreeShipping ? 0 : BASE_DELIVERY_FEE;
  const total = discountedSubtotal + deliveryFee;

  return {
    items: pricedItems,
    subtotal,
    promoCode: promoRule?.code ?? null,
    promoDiscount,
    deliveryFee,
    total,
    currency: 'EGP',
  };
}

export class PricingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PricingError';
  }
}
