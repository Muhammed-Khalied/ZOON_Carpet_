import React from 'react';
import { Award, CheckCircle, Facebook, Instagram, PhoneCall, ShieldCheck, Youtube } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/carpets';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { lang, t, setActiveCategory } = useApp();

  return (
    <footer className="bg-[#1A1A1A] text-white">
      {/* Quality & ISO Warranty Trust Strip */}
      <div className="border-b border-white/10 bg-[#D92323]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 py-4 sm:justify-between">
          <div className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
            <Award className="h-5 w-5 text-[#FFC72C]" />
            <span>{t.footer.isoBadge}</span>
          </div>
          <div className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
            <ShieldCheck className="h-5 w-5 text-[#FFC72C]" />
            <span>{t.footer.warrantyBadge}</span>
          </div>
          <div className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
            <CheckCircle className="h-5 w-5 text-[#FFC72C]" />
            <span>{t.footer.stainBadge}</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand Column */}
        <div>
          <BrandLogo variant="light" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">{t.footer.about}</p>
          <div className="mt-5 flex items-center gap-3">
            {[
              { Icon: Facebook, label: 'Facebook' },
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Youtube, label: 'YouTube' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-[#D92323] hover:text-[#FFC72C]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#FFC72C]">
            {t.footer.quickLinks}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li>
              <a href="#catalog" className="hover:text-[#FFC72C]">
                {t.nav.catalog}
              </a>
            </li>
            <li>
              <a href="#mega-bundles" className="hover:text-[#FFC72C]">
                {t.nav.megaBundles}
              </a>
            </li>
            <li>
              <a href="#room-sets" className="hover:text-[#FFC72C]">
                {t.nav.roomSets}
              </a>
            </li>
            <li>
              <a href="#showrooms" className="hover:text-[#FFC72C]">
                {t.nav.showrooms}
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#FFC72C]">
                {t.nav.about}
              </a>
            </li>
          </ul>
        </div>

        {/* Top Categories */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#FFC72C]">
            {t.footer.categories}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <a
                  href="#catalog"
                  onClick={() => setActiveCategory(cat.id)}
                  className="hover:text-[#FFC72C]"
                >
                  {cat.emoji} {lang === 'ar' ? cat.labelAr : cat.labelEn}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hotline & Hours */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#FFC72C]">
            {t.footer.contact}
          </h3>
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#262626] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFC72C] text-[#1A1A1A]">
                <PhoneCall className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white/65">
                  {t.showrooms.hotline}
                </div>
                <a
                  href="tel:19845"
                  className="font-impact text-3xl tracking-wider text-white hover:text-[#FFC72C]"
                >
                  19845
                </a>
              </div>
            </div>
            <p className="mt-3 text-xs text-white/70">{t.footer.dailyHours}</p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10 py-5 pb-24 md:pb-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-white/55 sm:flex-row">
          <span>{t.footer.rights}</span>
          <span>CARPET ZOONE • FACTORY-DIRECT RETAIL</span>
        </div>
      </div>
    </footer>
  );
};
