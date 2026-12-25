export type Language = 'en' | 'ar';

export type FulfillmentMode = 'delivery' | 'pickup';

export type CategoryId =
  | 'hot-deals'
  | 'soft-line'
  | 'trendy'
  | 'goldy'
  | 'divan'
  | 'rocket'
  | 'granada'
  | 'velvet'
  | 'kapo'
  | 'merkan'
  | 'nano'
  | 'wakanda';

export interface CarpetSizeOption {
  id: string;
  label: string;
  dimensions: string;
  price: number;
  originalPrice?: number;
}

export interface CarpetAddonOption {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  price: number;
}

export interface CarpetProduct {
  id: string;
  category: CategoryId;
  isHotDeal?: boolean;
  isRoomBundleFeatured?: boolean;
  discountPercent?: number;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  materialEn: string;
  materialAr: string;
  badgeEn: string;
  badgeAr: string;
  pileHeight: string;
  origin: string;
  image: string;
  sizes: CarpetSizeOption[];
  bundleUpgrade?: {
    enabled: boolean;
    labelEn: string;
    labelAr: string;
    includesEn: string;
    includesAr: string;
    extraPrice: number;
    savings: number;
  };
}

export interface CartItem {
  cartKey: string;
  productId: string;
  sizeId: string;
  nameEn: string;
  nameAr: string;
  image: string;
  sizeLabel: string;
  unitPrice: number;
  roomBundle: boolean;
  bundleExtraPrice: number;
  addons: CarpetAddonOption[];
  quantity: number;
}

export interface ShowroomBranch {
  id: string;
  nameEn: string;
  nameAr: string;
  cityEn: string;
  cityAr: string;
  addressEn: string;
  addressAr: string;
  hoursEn: string;
  hoursAr: string;
  phone: string;
  mapUrl: string;
  tagEn: string;
  tagAr: string;
  deliveryEtaEn: string;
  deliveryEtaAr: string;
}

export interface CategoryMeta {
  id: CategoryId;
  emoji: string;
  labelEn: string;
  labelAr: string;
  subtitleEn: string;
  subtitleAr: string;
}
