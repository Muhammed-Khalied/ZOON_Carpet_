import React from 'react';
import { Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/carpets';
import { CategoryId } from '../types';

export const CategoryBar: React.FC = () => {
  const { lang, t, activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useApp();

  const handleSelect = (id: CategoryId) => {
    setActiveCategory(id);
    const catalog = document.getElementById('catalog');
    if (catalog) {
      const y = catalog.getBoundingClientRect().top + window.scrollY - 125;
      if (window.scrollY > y + 80) {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="sticky top-[93px] sm:top-[97px] z-30 border-b border-neutral-200 bg-[#FFFDF9]/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Horizontal Scrollable Pill Tabs */}
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Carpet categories"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition-all sm:text-sm ${
                    isActive
                      ? 'bg-[#D92323] text-white shadow-md ring-2 ring-[#D92323]/20'
                      : 'border border-neutral-200 bg-white text-[#1A1A1A] hover:border-[#D92323]/40 hover:bg-[#F8F3EA]'
                  }`}
                >
                  <span aria-hidden="true">{cat.emoji}</span>
                  <span className="whitespace-nowrap">
                    {lang === 'ar' ? cat.labelAr : cat.labelEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full shrink-0 lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              maxLength={80}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="w-full rounded-full border border-neutral-200 bg-white py-2 ps-10 pe-9 text-xs font-medium text-[#1A1A1A] placeholder:text-neutral-400 focus:border-[#D92323] focus:outline-none focus:ring-2 focus:ring-[#D92323]/20 sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 end-3 -translate-y-1/2 rounded-full p-0.5 text-neutral-400 hover:bg-neutral-100 hover:text-[#1A1A1A]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
