import React, { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CARPETS, CATEGORIES } from '../data/carpets';
import { CarpetCard } from './CarpetCard';

export const CarpetGrid: React.FC = () => {
  const { lang, t, activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useApp();

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CARPETS.filter((item) => {
      const matchesCategory =
        q.length > 0
          ? true
          : activeCategory === 'hot-deals'
          ? Boolean(item.isHotDeal || item.isRoomBundleFeatured)
          : item.category === activeCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        item.nameEn,
        item.nameAr,
        item.descriptionEn,
        item.descriptionAr,
        item.materialEn,
        item.materialAr,
        item.badgeEn,
        item.badgeAr,
        item.category,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      {/* Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D92323]">
            <span>{activeCategoryMeta.emoji}</span>
            <span>
              {searchQuery
                ? lang === 'ar'
                  ? `نتائج البحث: "${searchQuery}"`
                  : `Search results: "${searchQuery}"`
                : lang === 'ar'
                ? activeCategoryMeta.labelAr
                : activeCategoryMeta.labelEn}
            </span>
          </div>
          <h2 className="mt-1 font-impact text-3xl uppercase tracking-wide text-[#1A1A1A] sm:text-4xl">
            {lang === 'ar' ? activeCategoryMeta.labelAr : activeCategoryMeta.labelEn}
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            {lang === 'ar' ? activeCategoryMeta.subtitleAr : activeCategoryMeta.subtitleEn}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#F8F3EA] px-4 py-1.5 text-xs font-bold text-[#1A1A1A] sm:self-auto">
          <span>{t.catalog.showing}</span>
          <span className="rounded-full bg-[#D92323] px-2 py-0.5 text-white">
            {filteredProducts.length}
          </span>
          <span>{t.catalog.items}</span>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <CarpetCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-[#1A1A1A]">
            {t.catalog.noResults}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('hot-deals');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D92323] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#B01A1A]"
          >
            <RotateCcw className="h-4 w-4" />
            {t.catalog.resetSearch}
          </button>
        </div>
      )}
    </section>
  );
};
