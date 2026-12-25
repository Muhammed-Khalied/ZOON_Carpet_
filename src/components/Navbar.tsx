import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  MapPin,
  Menu,
  ShoppingBag,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/translations';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const {
    lang,
    toggleLang,
    t,
    fulfillmentMode,
    setFulfillmentMode,
    selectedBranch,
    setIsBranchModalOpen,
    setActiveCategory,
  } = useApp();
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#catalog', label: t.nav.catalog },
    { href: '#mega-bundles', label: t.nav.megaBundles },
    { href: '#room-sets', label: t.nav.roomSets },
    { href: '#showrooms', label: t.nav.showrooms },
    { href: '#about', label: t.nav.about },
  ];

  const handleOrderNow = () => {
    setActiveCategory('hot-deals');
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-[#D92323]/15 bg-[#FFFDF9]/95 backdrop-blur-md shadow-sm">
      {/* Top Deal Ticker Strip */}
      <div className="bg-[#1A1A1A] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs font-semibold">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="inline-flex shrink-0 items-center rounded bg-[#FFC72C] px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]">
              {lang === 'ar' ? 'كود ZOONE15' : 'CODE: ZOONE15'}
            </span>
            <span className="truncate text-white/90">
              {lang === 'ar'
                ? 'خصم إضافي 15% على كل السجاد + توصيل مجاني للطلبات فوق 6,000 ج.م'
                : 'Extra 15% OFF sitewide + FREE doorstep roll delivery on orders over 6,000 EGP'}
            </span>
          </div>

          <button
            onClick={toggleLang}
            className="ms-3 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-[#FFC72C] transition hover:bg-white/20"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        {/* Left: Logo */}
        <BrandLogo variant="dark" />

        {/* Center: Quick Anchor Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-sm font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors hover:text-[#D92323]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Delivery/Pickup Switch + Cart + Order Now */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Home Delivery / Showroom Pickup Toggle & Branch Trigger */}
          <div className="hidden items-center rounded-full border border-neutral-200 bg-[#F8F3EA] p-1 md:flex">
            <button
              type="button"
              onClick={() => setFulfillmentMode('delivery')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                fulfillmentMode === 'delivery'
                  ? 'bg-[#D92323] text-white shadow-sm'
                  : 'text-neutral-700 hover:text-[#1A1A1A]'
              }`}
            >
              <Truck className="h-3.5 w-3.5" />
              <span>{t.nav.delivery}</span>
            </button>
            <button
              type="button"
              onClick={() => setFulfillmentMode('pickup')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                fulfillmentMode === 'pickup'
                  ? 'bg-[#D92323] text-white shadow-sm'
                  : 'text-neutral-700 hover:text-[#1A1A1A]'
              }`}
            >
              <Store className="h-3.5 w-3.5" />
              <span>{t.nav.pickup}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsBranchModalOpen(true)}
              className="ms-1 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-[#1A1A1A] shadow-sm transition hover:bg-[#FFC72C]/30"
              title={t.branchModal.title}
            >
              <MapPin className="h-3.5 w-3.5 text-[#D92323]" />
              <span className="max-w-[96px] truncate">
                {lang === 'ar' ? selectedBranch.cityAr : selectedBranch.cityEn}
              </span>
              <ChevronDown className="h-3 w-3 text-neutral-500" />
            </button>
          </div>

          {/* Interactive Cart Button */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full border-2 border-[#1A1A1A] bg-white px-3.5 py-2 text-sm font-bold text-[#1A1A1A] transition hover:border-[#D92323] hover:bg-[#FFFDF9]"
            aria-label="Open cart"
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 text-[#D92323]" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -end-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FFC72C] px-1 text-[11px] font-extrabold text-[#1A1A1A] ring-2 ring-white">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="hidden font-display text-sm font-bold tracking-wide sm:inline">
              {totalItems > 0 ? formatPrice(subtotal, lang) : t.nav.cart}
            </span>
          </button>

          {/* Prominent Red "Order Now" CTA */}
          <button
            type="button"
            onClick={handleOrderNow}
            className="hidden rounded-full bg-[#D92323] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#B01A1A] active:scale-95 sm:inline-flex"
          >
            {t.nav.orderNow}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#1A1A1A] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-[#FFFDF9] px-4 py-4 shadow-lg lg:hidden">
          {/* Fulfillment & Branch Switcher on Mobile */}
          <div className="mb-4 flex flex-col gap-2 rounded-2xl bg-[#F8F3EA] p-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFulfillmentMode('delivery')}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold ${
                  fulfillmentMode === 'delivery'
                    ? 'bg-[#D92323] text-white'
                    : 'bg-white text-neutral-700'
                }`}
              >
                <Truck className="h-4 w-4" />
                {t.nav.delivery}
              </button>
              <button
                type="button"
                onClick={() => setFulfillmentMode('pickup')}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold ${
                  fulfillmentMode === 'pickup'
                    ? 'bg-[#D92323] text-white'
                    : 'bg-white text-neutral-700'
                }`}
              >
                <Store className="h-4 w-4" />
                {t.nav.pickup}
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsBranchModalOpen(true);
              }}
              className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#1A1A1A]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#D92323]" />
                {lang === 'ar' ? selectedBranch.nameAr : selectedBranch.nameEn}
              </span>
              <ChevronDown className="h-4 w-4 text-neutral-400" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 font-display text-base font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-[#D92323]/10 hover:text-[#D92323]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
