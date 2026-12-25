import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FREE_DELIVERY_THRESHOLD, useCart } from '../context/CartContext';
import { formatPrice } from '../data/translations';
import { CartItemRef, CheckoutOrderSchema, MAX_ITEM_QUANTITY } from '../../shared/schemas';
import { submitOrderApi } from '../utils/api';

type DrawerStep = 'cart' | 'checkout' | 'success';

export const CartDrawer: React.FC = () => {
  const {
    lang,
    t,
    isRTL,
    fulfillmentMode,
    setFulfillmentMode,
    selectedBranch,
    setIsBranchModalOpen,
  } = useApp();

  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
    promo,
    promoDiscount,
    deliveryFee,
    total,
    applyPromo,
    removePromo,
  } = useCart();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoLoading, setPromoLoading] = useState(false);

  // Checkout form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    if (isCartOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      if (step === 'success') setStep('cart');
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, setIsCartOpen, step]);

  if (!isCartOpen) return null;

  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - (subtotal - promoDiscount)
  );

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setPromoLoading(true);
    setPromoError(null);
    const result = await applyPromo(promoInput);
    setPromoLoading(false);
    if (!result.ok) {
      setPromoError(result.error || t.cart.promoInvalid);
    } else {
      setPromoInput('');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);

    const payload = {
      items: items.map((item) => ({
        productId: item.productId,
        sizeId: item.sizeId,
        roomBundle: item.roomBundle,
        addonIds: item.addons.map((a) => a.id) as CartItemRef['addonIds'],
        quantity: item.quantity,
      })),
      fulfillmentMode,
      branchId: selectedBranch.id,
      paymentMethod,
      ...(promo ? { promoCode: promo.code } : {}),
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        ...(fulfillmentMode === 'delivery' ? { address: address.trim() } : {}),
        ...(notes.trim() ? { notes: notes.trim() } : {}),
      },
    };

    const validated = CheckoutOrderSchema.safeParse(payload);
    if (!validated.success) {
      setCheckoutError(validated.error.issues[0]?.message || 'Please check your checkout details');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitOrderApi(validated.data, total);

      if (!result.ok || !result.orderNumber) {
        setCheckoutError(result.error || 'Could not place order. Please check your details.');
        setSubmitting(false);
        return;
      }

      setOrderNumber(result.orderNumber);
      setConfirmedTotal(result.total ?? total);
      clearCart();
      setStep('success');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex shrink-0 items-center justify-between bg-[#1A1A1A] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label={t.cart.backToCart}
              >
                <ArrowLeft className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            )}
            <ShoppingBag className="h-5 w-5 text-[#FFC72C]" />
            <h2 className="font-impact text-xl uppercase tracking-wide">
              {step === 'checkout'
                ? t.cart.checkoutTitle
                : step === 'success'
                ? t.cart.orderSuccessTitle
                : t.cart.title}
            </h2>
            {step === 'cart' && totalItems > 0 && (
              <span className="rounded-full bg-[#FFC72C] px-2 py-0.5 text-xs font-extrabold text-[#1A1A1A]">
                {totalItems}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#D92323]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* STEP 3: ORDER SUCCESS */}
        {step === 'success' ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-11 w-11" />
            </div>
            <h3 className="mt-5 font-impact text-3xl uppercase text-[#1A1A1A]">
              {t.cart.orderSuccessTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm text-neutral-600">
              {t.cart.orderSuccessSub}
            </p>
            <div className="mt-6 rounded-2xl border-2 border-dashed border-[#D92323]/40 bg-[#F8F3EA] px-6 py-4">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                {t.cart.orderNumber}
              </div>
              <div className="mt-1 font-impact text-2xl tracking-wider text-[#D92323]">
                {orderNumber}
              </div>
              <div className="mt-2 text-xs font-semibold text-[#1A1A1A]">
                {fulfillmentMode === 'pickup' ? t.nav.pickup : t.nav.delivery} •{' '}
                {lang === 'ar' ? selectedBranch.nameAr : selectedBranch.nameEn}
              </div>
              {confirmedTotal !== null && (
                <div className="mt-2 text-sm font-extrabold text-[#1A1A1A]">
                  {t.cart.total}: {formatPrice(confirmedTotal, lang)}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('cart');
                setIsCartOpen(false);
              }}
              className="mt-8 w-full rounded-full bg-[#D92323] py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B01A1A]"
            >
              {t.cart.continueShopping}
            </button>
          </div>
        ) : items.length === 0 ? (
          /* EMPTY CART STATE */
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F8F3EA] text-[#D92323]">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-[#1A1A1A]">
              {t.cart.emptyTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm text-neutral-500">
              {t.cart.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-6 rounded-full bg-[#D92323] px-7 py-3 font-display text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#B01A1A]"
            >
              {t.cart.browseNow}
            </button>
          </div>
        ) : step === 'cart' ? (
          /* STEP 1: CART ITEMS & SUMMARY */
          <>
            {/* Free Delivery Progress Hint */}
            {fulfillmentMode === 'delivery' && remainingForFreeDelivery > 0 && (
              <div className="bg-[#FFC72C]/25 px-5 py-2.5 text-xs font-bold text-[#1A1A1A]">
                {t.cart.freeDeliveryHint.replace(
                  '{amount}',
                  formatPrice(remainingForFreeDelivery, lang)
                )}
              </div>
            )}

            {/* Scrollable Cart Items */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {items.map((item) => {
                const addonsUnit = item.addons.reduce((s, a) => s + a.price, 0);
                const lineTotal =
                  (item.unitPrice + item.bundleExtraPrice + addonsUnit) * item.quantity;

                return (
                  <div
                    key={item.cartKey}
                    className="flex gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={lang === 'ar' ? item.nameAr : item.nameEn}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="truncate font-display text-sm font-bold text-[#1A1A1A]">
                          {lang === 'ar' ? item.nameAr : item.nameEn}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartKey)}
                          className="shrink-0 text-neutral-400 transition hover:text-[#D92323]"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                        <span className="rounded bg-[#F8F3EA] px-2 py-0.5 text-[#1A1A1A]">
                          {item.sizeLabel}
                        </span>
                        {item.roomBundle && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#FFC72C]/35 px-2 py-0.5 text-[#1A1A1A]">
                            <PackageCheck className="h-3 w-3 text-[#D92323]" />
                            {t.cart.bundleIncluded}
                          </span>
                        )}
                      </div>

                      {item.addons.length > 0 && (
                        <div className="mt-1 text-[11px] text-neutral-500">
                          {item.addons
                            .map((a) => (lang === 'ar' ? a.nameAr : a.nameEn))
                            .join(' • ')}
                        </div>
                      )}

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-neutral-200 bg-[#FFFDF9]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartKey, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[#1A1A1A] hover:bg-neutral-100"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-extrabold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= MAX_ITEM_QUANTITY}
                            onClick={() => updateQuantity(item.cartKey, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[#1A1A1A] hover:bg-neutral-100 disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-display text-base font-bold text-[#D92323]">
                          {formatPrice(lineTotal, lang)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Promo + Totals + Checkout Button */}
            <div className="shrink-0 space-y-4 border-t border-neutral-200 bg-white p-5">
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      maxLength={24}
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError(null);
                      }}
                      placeholder={t.cart.promoPlaceholder}
                      className="w-full rounded-xl border border-neutral-200 bg-[#FFFDF9] py-2 ps-9 pe-3 text-xs font-semibold uppercase text-[#1A1A1A] placeholder:normal-case focus:border-[#D92323] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={promoLoading}
                    className="rounded-xl bg-[#1A1A1A] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FFC72C] transition hover:bg-neutral-800 disabled:opacity-50"
                  >
                    {t.cart.apply}
                  </button>
                </div>

                {promo && (
                  <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    <span>
                      {t.cart.promoApplied}: {promo.code}
                    </span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-emerald-800 hover:underline"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {promoError && (
                  <p className="text-[11px] font-semibold text-[#D92323]">
                    {promoError}
                  </p>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>{t.cart.subtotal}</span>
                  <span className="font-bold text-[#1A1A1A]">
                    {formatPrice(subtotal, lang)}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>{t.cart.discount}</span>
                    <span className="font-bold">-{formatPrice(promoDiscount, lang)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>
                    {t.cart.deliveryFee} (
                    {fulfillmentMode === 'pickup' ? t.nav.pickup : t.nav.delivery})
                  </span>
                  <span
                    className={`font-bold ${
                      deliveryFee === 0 ? 'text-emerald-600' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {deliveryFee === 0 ? t.cart.free : formatPrice(deliveryFee, lang)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-2 font-display text-lg font-bold text-[#1A1A1A]">
                  <span>{t.cart.total}</span>
                  <span className="text-[#D92323]">{formatPrice(total, lang)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full rounded-full bg-[#D92323] py-3.5 font-display text-base font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B01A1A] active:scale-[0.99]"
              >
                {t.cart.proceedCheckout}
              </button>
            </div>
          </>
        ) : (
          /* STEP 2: CHECKOUT FORM */
          <form onSubmit={handlePlaceOrder} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {/* Fulfillment Switch */}
              <div>
                <label className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {t.cart.fulfillment}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('delivery')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 py-2.5 text-xs font-bold transition ${
                      fulfillmentMode === 'delivery'
                        ? 'border-[#D92323] bg-[#D92323] text-white'
                        : 'border-neutral-200 bg-white text-[#1A1A1A]'
                    }`}
                  >
                    <Truck className="h-4 w-4" />
                    {t.nav.delivery}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('pickup')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 py-2.5 text-xs font-bold transition ${
                      fulfillmentMode === 'pickup'
                        ? 'border-[#D92323] bg-[#D92323] text-white'
                        : 'border-neutral-200 bg-white text-[#1A1A1A]'
                    }`}
                  >
                    <Store className="h-4 w-4" />
                    {t.nav.pickup}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsBranchModalOpen(true)}
                  className="mt-2 flex w-full items-center justify-between rounded-xl border border-neutral-200 bg-[#F8F3EA] px-3.5 py-2.5 text-xs font-bold text-[#1A1A1A]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#D92323]" />
                    {lang === 'ar' ? selectedBranch.nameAr : selectedBranch.nameEn}
                  </span>
                  <span className="text-[#D92323] underline">{t.nav.branch}</span>
                </button>
              </div>

              {/* Customer Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1A1A1A]">
                    {t.cart.fullName} *
                  </label>
                  <input
                    required
                    type="text"
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#D92323] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1A1A1A]">
                    {t.cart.phone} *
                  </label>
                  <input
                    required
                    type="tel"
                    maxLength={20}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01012345678"
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#D92323] focus:outline-none"
                  />
                </div>

                {fulfillmentMode === 'delivery' && (
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#1A1A1A]">
                      {t.cart.address} *
                    </label>
                    <textarea
                      required
                      rows={2}
                      maxLength={250}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#D92323] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1A1A1A]">
                    {t.cart.notes}
                  </label>
                  <input
                    type="text"
                    maxLength={200}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#D92323] focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Method: Cash on Delivery (COD) / Card */}
              <div>
                <label className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {t.cart.paymentMethod}
                </label>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3.5 text-start transition ${
                      paymentMethod === 'cod'
                        ? 'border-[#D92323] bg-[#FFC72C]/15'
                        : 'border-neutral-200 bg-white'
                    }`}
                  >
                    <Banknote className="h-5 w-5 shrink-0 text-[#D92323]" />
                    <div>
                      <div className="text-sm font-bold text-[#1A1A1A]">{t.cart.cod}</div>
                      <div className="text-[11px] text-neutral-500">{t.cart.codSub}</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3.5 text-start transition ${
                      paymentMethod === 'card'
                        ? 'border-[#D92323] bg-[#FFC72C]/15'
                        : 'border-neutral-200 bg-white'
                    }`}
                  >
                    <CreditCard className="h-5 w-5 shrink-0 text-[#D92323]" />
                    <div>
                      <div className="text-sm font-bold text-[#1A1A1A]">{t.cart.card}</div>
                      <div className="text-[11px] text-neutral-500">{t.cart.cardSub}</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Checkout Submit Footer */}
            <div className="shrink-0 border-t border-neutral-200 bg-white p-5">
              {checkoutError && (
                <div className="mb-3 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-[#D92323]">
                  {checkoutError}
                </div>
              )}
              <div className="mb-3 flex items-center justify-between font-display text-lg font-bold">
                <span>{t.cart.total}</span>
                <span className="text-[#D92323]">{formatPrice(total, lang)}</span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#D92323] py-3.5 font-display text-base font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B01A1A] disabled:opacity-50"
              >
                {submitting ? '...' : t.cart.placeOrder}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
