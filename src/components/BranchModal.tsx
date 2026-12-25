import React, { useEffect } from 'react';
import { Check, Clock, MapPin, Store, Truck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHOWROOMS } from '../data/showrooms';

export const BranchModal: React.FC = () => {
  const {
    lang,
    t,
    isBranchModalOpen,
    setIsBranchModalOpen,
    fulfillmentMode,
    setFulfillmentMode,
    selectedBranch,
    setSelectedBranch,
  } = useApp();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsBranchModalOpen(false);
    };
    if (isBranchModalOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isBranchModalOpen, setIsBranchModalOpen]);

  if (!isBranchModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={() => setIsBranchModalOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#1A1A1A] px-6 py-4 text-white">
          <div>
            <h2 className="font-impact text-xl uppercase tracking-wide text-[#FFC72C]">
              {t.branchModal.title}
            </h2>
            <p className="text-xs text-white/75">{t.branchModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsBranchModalOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#D92323]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Fulfillment Mode Cards */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFulfillmentMode('delivery')}
              className={`flex flex-col items-start rounded-2xl border-2 p-4 text-start transition ${
                fulfillmentMode === 'delivery'
                  ? 'border-[#D92323] bg-[#D92323]/5'
                  : 'border-neutral-200 bg-white hover:border-neutral-300'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Truck className="h-5 w-5 text-[#D92323]" />
                {fulfillmentMode === 'delivery' && (
                  <Check className="h-4 w-4 text-[#D92323]" />
                )}
              </div>
              <span className="mt-2 font-display text-sm font-bold uppercase text-[#1A1A1A]">
                {t.nav.delivery}
              </span>
              <span className="mt-1 text-[11px] leading-snug text-neutral-500">
                {t.branchModal.deliveryDesc}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setFulfillmentMode('pickup')}
              className={`flex flex-col items-start rounded-2xl border-2 p-4 text-start transition ${
                fulfillmentMode === 'pickup'
                  ? 'border-[#D92323] bg-[#D92323]/5'
                  : 'border-neutral-200 bg-white hover:border-neutral-300'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Store className="h-5 w-5 text-[#D92323]" />
                {fulfillmentMode === 'pickup' && (
                  <Check className="h-4 w-4 text-[#D92323]" />
                )}
              </div>
              <span className="mt-2 font-display text-sm font-bold uppercase text-[#1A1A1A]">
                {t.nav.pickup}
              </span>
              <span className="mt-1 text-[11px] leading-snug text-neutral-500">
                {t.branchModal.pickupDesc}
              </span>
            </button>
          </div>

          {/* Branch List */}
          <div>
            <div className="mb-2.5 font-display text-xs font-bold uppercase tracking-wider text-neutral-500">
              {t.branchModal.selectBranch}
            </div>
            <div className="max-h-60 space-y-2.5 overflow-y-auto pe-1">
              {SHOWROOMS.map((branch) => {
                const active = selectedBranch.id === branch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranch(branch)}
                    className={`flex w-full items-start justify-between gap-3 rounded-2xl border-2 p-3.5 text-start transition ${
                      active
                        ? 'border-[#D92323] bg-[#FFC72C]/15'
                        : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <div>
                      <div className="font-display text-sm font-bold text-[#1A1A1A]">
                        {lang === 'ar' ? branch.nameAr : branch.nameEn}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-600">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D92323]" />
                        <span>{lang === 'ar' ? branch.addressAr : branch.addressEn}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {lang === 'ar' ? branch.deliveryEtaAr : branch.deliveryEtaEn}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                        active
                          ? 'border-[#D92323] bg-[#D92323] text-white'
                          : 'border-neutral-300'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBranchModalOpen(false)}
            className="w-full rounded-full bg-[#D92323] py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B01A1A]"
          >
            {t.branchModal.confirm}
          </button>
        </div>
      </div>
    </div>
  );
};
