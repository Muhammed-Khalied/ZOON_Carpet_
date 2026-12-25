import React from 'react';
import { Check, Clock, ExternalLink, MapPin, Phone, Store } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHOWROOMS } from '../data/showrooms';
import { ShowroomBranch } from '../types';

export const ShowroomsSection: React.FC = () => {
  const { lang, t, selectedBranch, setSelectedBranch, setFulfillmentMode } = useApp();

  const handleOrderFromBranch = (branch: ShowroomBranch) => {
    setSelectedBranch(branch);
    setFulfillmentMode('pickup');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="showrooms"
      className="border-t border-neutral-200 bg-[#F8F3EA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC72C]">
              <Store className="h-3.5 w-3.5" />
              <span>{t.showrooms.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-impact text-3xl uppercase tracking-wide text-[#1A1A1A] sm:text-5xl">
              {t.showrooms.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {t.showrooms.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SHOWROOMS.map((branch) => {
            const isSelected = selectedBranch.id === branch.id;

            return (
              <div
                key={branch.id}
                className={`flex flex-col rounded-2xl border-2 bg-white p-5 shadow-card transition ${
                  isSelected
                    ? 'border-[#D92323] ring-2 ring-[#D92323]/15'
                    : 'border-neutral-200/80 hover:border-[#D92323]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-block rounded-md bg-[#FFC72C]/30 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1A1A1A]">
                    {lang === 'ar' ? branch.tagAr : branch.tagEn}
                  </span>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D92323] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      <Check className="h-3 w-3" />
                      {t.showrooms.selectedBranch}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#1A1A1A]">
                  {lang === 'ar' ? branch.nameAr : branch.nameEn}
                </h3>

                <div className="mt-4 space-y-2.5 text-xs text-neutral-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D92323]" />
                    <span>{lang === 'ar' ? branch.addressAr : branch.addressEn}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-[#D92323]" />
                    <span className="font-semibold text-[#1A1A1A]">
                      {lang === 'ar' ? branch.hoursAr : branch.hoursEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-[#D92323]" />
                    <span className="font-bold text-[#1A1A1A]">
                      {t.showrooms.hotline}: {branch.phone}
                    </span>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => handleOrderFromBranch(branch)}
                    className={`w-full rounded-xl py-2.5 font-display text-xs font-bold uppercase tracking-wider transition ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-[#FFC72C] hover:bg-neutral-800'
                        : 'bg-[#D92323] text-white hover:bg-[#B01A1A]'
                    }`}
                  >
                    {t.showrooms.orderBranch}
                  </button>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-[#FFFDF9] py-2 text-xs font-bold text-[#1A1A1A] transition hover:border-[#1A1A1A]"
                  >
                    <span>{t.showrooms.directions}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
