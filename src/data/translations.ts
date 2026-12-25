import { Language } from '../types';

export interface TranslationDict {
  brandTag: string;
  nav: {
    catalog: string;
    megaBundles: string;
    roomSets: string;
    showrooms: string;
    about: string;
    orderNow: string;
    delivery: string;
    pickup: string;
    branch: string;
    cart: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    subheadline: string;
    shopCatalog: string;
    viewHotDeals: string;
    badgeTop: string;
    badgeBottom: string;
    promoTag: string;
    promoSub: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
  };
  catalog: {
    searchPlaceholder: string;
    showing: string;
    items: string;
    noResults: string;
    resetSearch: string;
    hotDeal: string;
    off: string;
    from: string;
    customize: string;
    quickAdd: string;
    added: string;
  };
  bundlesBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    perks: string[];
  };
  modal: {
    selectSize: string;
    roomBundleTitle: string;
    roomBundleBadge: string;
    addonsTitle: string;
    totalPrice: string;
    addToCart: string;
    pile: string;
    material: string;
    origin: string;
    optional: string;
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{ title: string; desc: string; stat: string }>;
  };
  showrooms: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hours: string;
    hotline: string;
    directions: string;
    orderBranch: string;
    selectedBranch: string;
  };
  branchModal: {
    title: string;
    subtitle: string;
    deliveryDesc: string;
    pickupDesc: string;
    selectBranch: string;
    confirm: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseNow: string;
    bundleIncluded: string;
    promoPlaceholder: string;
    apply: string;
    promoApplied: string;
    promoInvalid: string;
    subtotal: string;
    discount: string;
    deliveryFee: string;
    free: string;
    total: string;
    freeDeliveryHint: string;
    proceedCheckout: string;
    backToCart: string;
    checkoutTitle: string;
    fulfillment: string;
    fullName: string;
    phone: string;
    address: string;
    notes: string;
    paymentMethod: string;
    cod: string;
    codSub: string;
    card: string;
    cardSub: string;
    placeOrder: string;
    orderSuccessTitle: string;
    orderSuccessSub: string;
    orderNumber: string;
    continueShopping: string;
    viewCart: string;
    itemsLabel: string;
  };
  footer: {
    about: string;
    quickLinks: string;
    categories: string;
    contact: string;
    dailyHours: string;
    isoBadge: string;
    warrantyBadge: string;
    stainBadge: string;
    rights: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    brandTag: 'FACTORY-DIRECT CARPETS',
    nav: {
      catalog: 'Catalog',
      megaBundles: 'Mega Bundles',
      roomSets: 'Room Sets',
      showrooms: 'Showrooms',
      about: 'About',
      orderNow: 'Order Now',
      delivery: 'Home Delivery',
      pickup: 'Showroom Pickup',
      branch: 'Branch',
      cart: 'Cart',
    },
    hero: {
      eyebrow: 'FACTORY-DIRECT MEGA CARPET SALE • UP TO 40% OFF',
      headlineLine1: 'BOLD PATTERNS.',
      headlineLine2: 'PLUSH COMFORT.',
      headlineLine3: 'UNBEATABLE DEALS.',
      subheadline:
        'Heavy-duty high-density woven carpets, 100% stain-resistant fibers, and room-ready bundles at direct factory prices — roll-packed and delivered straight to your door.',
      shopCatalog: 'Shop Catalog',
      viewHotDeals: 'View Hot Deals',
      badgeTop: '100% STAIN-RESISTANT',
      badgeBottom: '& FACTORY DIRECT',
      promoTag: 'UP TO 40% OFF',
      promoSub: 'DAILY ROOM BUNDLES',
      stat1Val: '1M+',
      stat1Label: 'Knots / m² Density',
      stat2Val: '24–48H',
      stat2Label: 'Fast Roll Delivery',
      stat3Val: '5 YRS',
      stat3Label: 'Weave Warranty',
    },
    catalog: {
      searchPlaceholder: 'Search Persian, geometric, shag, runner, washable...',
      showing: 'Showing',
      items: 'carpets & essentials',
      noResults: 'No carpets match your search.',
      resetSearch: 'Reset Filters',
      hotDeal: 'HOT DEAL',
      off: 'OFF',
      from: 'From',
      customize: 'Sizes & Bundles',
      quickAdd: 'Add',
      added: 'Added!',
    },
    bundlesBanner: {
      eyebrow: 'MEGA BUNDLES & ROOM SETS',
      title: 'UPGRADE YOUR ENTIRE ROOM IN ONE CLICK',
      subtitle:
        'Pair any centerpiece rug with a matching hallway runner and heavy-duty non-slip underlay. Instant factory bundle savings up to 1,250 EGP.',
      cta: 'Explore Room Sets',
      perks: [
        'Matching 80×250 cm Hallway Runner Included',
        'Anti-Slip Felt Underlay Pad Included',
        'Priority Roll-Packed Doorstep Delivery',
      ],
    },
    modal: {
      selectSize: '1. Choose Carpet Size',
      roomBundleTitle: '2. Upgrade to a Room Bundle',
      roomBundleBadge: 'SAVE',
      addonsTitle: '3. Edge Finish & Underlay Add-ons',
      totalPrice: 'Total Price',
      addToCart: 'Add to Cart',
      pile: 'Pile',
      material: 'Material',
      origin: 'Origin',
      optional: 'Optional',
    },
    why: {
      eyebrow: 'WHY CARPET ZOONE?',
      title: 'BUILT FOR REAL HOMES. PRICED LIKE A FACTORY OUTLET.',
      subtitle:
        'No showroom markups, no delicate fabrics that fade after one season — just bold design, dense looms, and rapid delivery.',
      cards: [
        {
          title: 'High-Density Weaving',
          desc: 'Up to 1,000,000 knots/m² with fade-proof heat-set fibers built to handle heavy family foot traffic.',
          stat: '5-Year Warranty',
        },
        {
          title: 'Factory-Direct Prices',
          desc: 'Straight from our looms to your living room with zero middleman markups and daily mega bundle deals.',
          stat: 'Save Up to 40%',
        },
        {
          title: 'Fast Doorstep Delivery',
          desc: 'Moisture-sealed, roll-packed, and dispatched from your nearest Carpet Zoone branch within 24–48 hours.',
          stat: 'Free Over 6,000 EGP',
        },
      ],
    },
    showrooms: {
      eyebrow: 'VISIT OUR SHOWROOMS',
      title: 'FEEL THE PLUSH IN PERSON OR PICK UP TODAY',
      subtitle:
        'Walk into any Carpet Zoone branch to compare textures, grab factory-outlet steals, or select your branch for express pickup.',
      hours: 'Opening Hours',
      hotline: 'Hotline',
      directions: 'Get Directions',
      orderBranch: 'Order from this Branch',
      selectedBranch: 'Active Branch',
    },
    branchModal: {
      title: 'Choose Fulfillment & Branch',
      subtitle: 'Switch between Home Delivery and Showroom Pickup anytime.',
      deliveryDesc: 'Roll-packed straight to your doorstep in 24–48 hours.',
      pickupDesc: 'Reserve online & pick up same day — zero delivery fee.',
      selectBranch: 'Select Nearest Carpet Zoone Branch',
      confirm: 'Confirm Selection',
    },
    cart: {
      title: 'Your Carpet Cart',
      emptyTitle: 'Your cart is empty',
      emptySubtitle: 'Browse our bold carpets, plush shags, and mega room bundles to get started.',
      browseNow: 'Browse Catalog',
      bundleIncluded: '+ Room Bundle (Runner + Underlay)',
      promoPlaceholder: 'Promo code (try ZOONE15)',
      apply: 'Apply',
      promoApplied: 'Promo applied',
      promoInvalid: 'Invalid code. Try ZOONE15, WELCOME10, or FREESHIP',
      subtotal: 'Subtotal',
      discount: 'Promo Discount',
      deliveryFee: 'Delivery Fee',
      free: 'FREE',
      total: 'Total',
      freeDeliveryHint: 'Add {amount} more for FREE delivery!',
      proceedCheckout: 'Proceed to Checkout',
      backToCart: 'Back to Cart',
      checkoutTitle: 'Fast Checkout',
      fulfillment: 'Fulfillment Method',
      fullName: 'Full Name',
      phone: 'Mobile Number',
      address: 'Delivery Address (Street, Building, Apt)',
      notes: 'Delivery Notes (Optional)',
      paymentMethod: 'Payment Method',
      cod: 'Cash on Delivery (COD)',
      codSub: 'Pay in cash when your rolled carpets arrive',
      card: 'Card on Delivery / Online',
      cardSub: 'Visa, Mastercard, or Meeza accepted',
      placeOrder: 'Confirm & Place Order',
      orderSuccessTitle: 'Order Confirmed!',
      orderSuccessSub: 'Our branch team is preparing and roll-packing your carpets now.',
      orderNumber: 'Order #',
      continueShopping: 'Continue Shopping',
      viewCart: 'View Cart',
      itemsLabel: 'items',
    },
    footer: {
      about:
        'Carpet Zoone brings factory-direct woven carpets, modern geometric rugs, plush shags, and room bundles at bold everyday deals.',
      quickLinks: 'Quick Links',
      categories: 'Top Categories',
      contact: 'Order Hotline & Support',
      dailyHours: 'Daily 10:00 AM – 11:00 PM',
      isoBadge: 'ISO 9001 Quality Looms',
      warrantyBadge: '5-Year Weave Warranty',
      stainBadge: '100% Stain-Resistant Tech',
      rights: '© 2026 Carpet Zoone. All rights reserved.',
    },
  },
  ar: {
    brandTag: 'سجاد مباشر من المصنع',
    nav: {
      catalog: 'الكتالوج',
      megaBundles: 'عروض الباقات',
      roomSets: 'أطقم الغرف',
      showrooms: 'الفروع',
      about: 'عن زوون',
      orderNow: 'اطلب الآن',
      delivery: 'توصيل للمنزل',
      pickup: 'استلام من الفرع',
      branch: 'الفرع',
      cart: 'السلة',
    },
    hero: {
      eyebrow: 'تخفيضات المصنع الكبرى على السجاد • خصم حتى 40%',
      headlineLine1: 'نقوش جريئة.',
      headlineLine2: 'نعومة فائقة.',
      headlineLine3: 'عروض لا تُقاوَم.',
      subheadline:
        'سجاد منسوج عالي الكثافة، ألياف مقاومة للبقع بنسبة 100%، وباقات غرف كاملة بأسعار المصنع مباشرة — مغلف بعناية ويصل حتى باب منزلك.',
      shopCatalog: 'تصفح الكتالوج',
      viewHotDeals: 'عروض اليوم الساخنة',
      badgeTop: 'مقاوم للبقع 100%',
      badgeBottom: 'وبسعر المصنع مباشرة',
      promoTag: 'خصم حتى 40%',
      promoSub: 'باقات غرف يومية',
      stat1Val: '+1M',
      stat1Label: 'عقدة / م² كثافة',
      stat2Val: '24–48 ساعة',
      stat2Label: 'توصيل سريع للمنزل',
      stat3Val: '5 سنوات',
      stat3Label: 'ضمان النسيج',
    },
    catalog: {
      searchPlaceholder: 'ابحث عن سجاد كلاسيك، مودرن، شاج، مشايات، قابل للغسيل...',
      showing: 'عرض',
      items: 'سجادة ومستلزمات',
      noResults: 'لا توجد سجادات مطابقة لبحثك.',
      resetSearch: 'إعادة ضبط الفلاتر',
      hotDeal: 'عرض ساخن',
      off: 'خصم',
      from: 'يبدأ من',
      customize: 'المقاسات والباقات',
      quickAdd: 'أضف',
      added: 'تمت الإضافة!',
    },
    bundlesBanner: {
      eyebrow: 'باقات ميجا وأطقم الغرف',
      title: 'جهّز غرفتك بالكامل بضغطة زر واحدة',
      subtitle:
        'اجمع بين أي سجادة رئيسية مع مشاية ممر مطابقة ولباد مانع للانزلاق بخصم فوري من المصنع يصل إلى 1,250 ج.م.',
      cta: 'استكشف باقات الغرف',
      perks: [
        'مشاية ممر مطابقة مقاس 80×250 سم',
        'لباد مانع للانزلاق عالي الكثافة',
        'أولوية التوصيل السريع مغلف بالرول',
      ],
    },
    modal: {
      selectSize: '1. اختر مقاس السجادة',
      roomBundleTitle: '2. الترقية إلى باقة الغرفة الكاملة',
      roomBundleBadge: 'وفر',
      addonsTitle: '3. إضافات التشطيب واللباد',
      totalPrice: 'الإجمالي',
      addToCart: 'أضف إلى السلة',
      pile: 'ارتفاع الوبرة',
      material: 'الخامة',
      origin: 'المنشأ',
      optional: 'اختياري',
    },
    why: {
      eyebrow: 'لماذا كاربت زوون؟',
      title: 'مصمم لبيوتنا. بسعر منفذ المصنع.',
      subtitle:
        'بدون هوامش وسطاء، وبدون خامات تبهت سريعاً — فقط تصاميم جريئة، أنوال عالية الكثافة، وتوصيل فائق السرعة.',
      cards: [
        {
          title: 'نسيج عالي الكثافة',
          desc: 'حتى مليون عقدة لكل متر مربع بألوان ثابتة وخامات تتحمل الاستخدام العائلي المكثف.',
          stat: 'ضمان 5 سنوات',
        },
        {
          title: 'أسعار المصنع مباشرة',
          desc: 'مباشرة من أنوالنا إلى بيتك بدون أي وسطاء مع عروض وباقات يومية جبارة.',
          stat: 'وفر حتى 40%',
        },
        {
          title: 'توصيل سريع لباب البيت',
          desc: 'تغليف محكم ضد الرطوبة وشحن سريع من أقرب فرع خلال 24 إلى 48 ساعة.',
          stat: 'مجاني فوق 6,000 ج.م',
        },
      ],
    },
    showrooms: {
      eyebrow: 'زُر فروعنا ومعارضنا',
      title: 'جرّب النعومة بنفسك أو استلم طلبك اليوم',
      subtitle:
        'تفضل بزيارة أقرب فرع لكاربت زوون لمقارنة الخامات، أو اختر فرعك المفضل للاستلام الفوري بدون مصاريف شحن.',
      hours: 'مواعيد العمل',
      hotline: 'الخط الساخن',
      directions: 'الاتجاهات على الخريطة',
      orderBranch: 'اطلب من هذا الفرع',
      selectedBranch: 'الفرع المختار',
    },
    branchModal: {
      title: 'اختر طريقة الاستلام والفرع',
      subtitle: 'يمكنك التبديل بين التوصيل للمنزل والاستلام من الفرع في أي وقت.',
      deliveryDesc: 'توصيل مغلف حتى باب منزلك خلال 24–48 ساعة.',
      pickupDesc: 'احجز أونلاين واستلم في نفس اليوم — بدون رسوم توصيل.',
      selectBranch: 'اختر أقرب فرع لكاربت زوون',
      confirm: 'تأكيد الاختيار',
    },
    cart: {
      title: 'سلة السجاد',
      emptyTitle: 'السلة فارغة حالياً',
      emptySubtitle: 'تصفح تشكيلتنا من السجاد العصري والكلاسيك وباقات الغرف الموفرة.',
      browseNow: 'تصفح الكتالوج',
      bundleIncluded: '+ باقة الغرفة (مشاية + لباد)',
      promoPlaceholder: 'كود الخصم (جرب ZOONE15)',
      apply: 'تطبيق',
      promoApplied: 'تم تفعيل الكود',
      promoInvalid: 'كود غير صحيح. جرب ZOONE15 أو WELCOME10 أو FREESHIP',
      subtotal: 'المجموع الفرعي',
      discount: 'خصم البرومو',
      deliveryFee: 'رسوم التوصيل',
      free: 'مجاني',
      total: 'الإجمالي النهائي',
      freeDeliveryHint: 'أضف {amount} للحصول على توصيل مجاني!',
      proceedCheckout: 'إتمام الطلب',
      backToCart: 'العودة للسلة',
      checkoutTitle: 'إتمام الطلب السريع',
      fulfillment: 'طريقة الاستلام',
      fullName: 'الاسم بالكامل',
      phone: 'رقم الموبايل',
      address: 'عنوان التوصيل (الشارع، العمارة، الشقة)',
      notes: 'ملاحظات التوصيل (اختياري)',
      paymentMethod: 'طريقة الدفع',
      cod: 'الدفع عند الاستلام (كاش)',
      codSub: 'ادفع نقداً عند استلام سجادك',
      card: 'بطاقة بنكية عند الاستلام / أونلاين',
      cardSub: 'فيزا، ماستركارد، أو ميزة',
      placeOrder: 'تأكيد وإرسال الطلب',
      orderSuccessTitle: 'تم تأكيد طلبك بنجاح!',
      orderSuccessSub: 'فريق الفرع يقوم الآن بتجهيز وتغليف السجاد الخاص بك.',
      orderNumber: 'رقم الطلب #',
      continueShopping: 'متابعة التسوق',
      viewCart: 'عرض السلة',
      itemsLabel: 'قطع',
    },
    footer: {
      about:
        'كاربت زوون يقدم لك سجاد منسوج مباشرة من المصنع بتصاميم مودرن وكلاسيك وشاج وباقات غرف بأقوى العروض اليومية.',
      quickLinks: 'روابط سريعة',
      categories: 'أشهر الأقسام',
      contact: 'الخط الساخن والدعم',
      dailyHours: 'يومياً من 10 صباحاً – 11 مساءً',
      isoBadge: 'أنوال معتمدة ISO 9001',
      warrantyBadge: 'ضمان نسيج 5 سنوات',
      stainBadge: 'تقنية مقاومة البقع 100%',
      rights: '© 2026 كاربت زوون. جميع الحقوق محفوظة.',
    },
  },
};

export function formatPrice(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(
    Math.round(amount)
  );
  return lang === 'ar' ? `${formatted} ج.م` : `${formatted} EGP`;
}
