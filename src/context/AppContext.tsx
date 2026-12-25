import React, { createContext, useContext, useEffect, useState } from 'react';
import { SHOWROOMS } from '../data/showrooms';
import { TranslationDict, translations } from '../data/translations';
import { CarpetProduct, CategoryId, FulfillmentMode, Language, ShowroomBranch } from '../types';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationDict;
  isRTL: boolean;
  fulfillmentMode: FulfillmentMode;
  setFulfillmentMode: (mode: FulfillmentMode) => void;
  selectedBranch: ShowroomBranch;
  setSelectedBranch: (branch: ShowroomBranch) => void;
  isBranchModalOpen: boolean;
  setIsBranchModalOpen: (open: boolean) => void;
  activeCategory: CategoryId;
  setActiveCategory: (cat: CategoryId) => void;
  customizingProduct: CarpetProduct | null;
  setCustomizingProduct: (product: CarpetProduct | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('carpet-zoone-lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>(() => {
    try {
      const saved = localStorage.getItem('carpet-zoone-fulfillment');
      return saved === 'pickup' ? 'pickup' : 'delivery';
    } catch {
      return 'delivery';
    }
  });

  const [selectedBranch, setSelectedBranchState] = useState<ShowroomBranch>(() => {
    try {
      const savedId = localStorage.getItem('carpet-zoone-branch');
      return SHOWROOMS.find((b) => b.id === savedId) || SHOWROOMS[0];
    } catch {
      return SHOWROOMS[0];
    }
  });

  const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('hot-deals');
  const [customizingProduct, setCustomizingProduct] = useState<CarpetProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('carpet-zoone-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('carpet-zoone-fulfillment', fulfillmentMode);
    } catch {
      // ignore
    }
  }, [fulfillmentMode]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));

  const setSelectedBranch = (branch: ShowroomBranch) => {
    setSelectedBranchState(branch);
    try {
      localStorage.setItem('carpet-zoone-branch', branch.id);
    } catch {
      // ignore
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: translations[lang],
        isRTL: lang === 'ar',
        fulfillmentMode,
        setFulfillmentMode,
        selectedBranch,
        setSelectedBranch,
        isBranchModalOpen,
        setIsBranchModalOpen,
        activeCategory,
        setActiveCategory,
        customizingProduct,
        setCustomizingProduct,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
