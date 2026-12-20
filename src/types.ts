export type Lang = 'bs' | 'en';

export type ProductCategoryId = 'all' | 'tote' | 'backpack' | 'crossbody';

export type CarryModeId = 'shoulder' | 'backpack' | 'hand' | 'crossbody';

export type LeatherToneId =
  | 'chestnut'
  | 'cognac'
  | 'saddle'
  | 'espresso'
  | 'obsidian'
  | 'burgundy'
  | 'olive';

export type ShippingMethodId = 'courier_bih' | 'pickup_sarajevo' | 'courier_eu';

export type PaymentMethodId = 'cod' | 'card' | 'bank';

export interface LocalizedText {
  bs: string;
  en: string;
}

export interface LeatherToneOption {
  id: LeatherToneId;
  name: LocalizedText;
  swatchHex: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  isStudio?: boolean;
}

export interface ProductVariant {
  toneId: LeatherToneId;
  cardImage: string;
  cardFit?: 'cover' | 'contain';
  cardPosition?: string;
  cardIsStudio?: boolean;
  wornImage?: string;
  seasonLabel?: LocalizedText;
  gallery: GalleryImage[];
}

export interface Product {
  id: string;
  sku: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  name: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
  priceKm: number;
  leadTime: LocalizedText;
  editionNote?: LocalizedText;
  dimensions: string;
  weight: string;
  material: LocalizedText;
  lining: LocalizedText;
  hardware: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  carryModes: CarryModeId[];
  variants: ProductVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  toneId: LeatherToneId;
  monogram: string;
  giftWrap: boolean;
  unitPriceKm: number;
  quantity: number;
}

export interface ShippingOption {
  id: ShippingMethodId;
  title: LocalizedText;
  description: LocalizedText;
  priceKm: number;
  freeThresholdKm?: number;
  eta: LocalizedText;
}

export interface SeasonStoryItem {
  id: 'spring' | 'summer' | 'autumn' | 'winter';
  label: LocalizedText;
  bagTitle: LocalizedText;
  image: string;
  alt: LocalizedText;
  objectPosition: string;
  productId: string;
  toneId: LeatherToneId;
}

export interface CheckoutCustomer {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  note: string;
}

export interface CardDraft {
  holder: string;
  number: string;
  expiry: string;
  cvc: string;
}

export interface OrderLineSnapshot {
  productName: LocalizedText;
  toneName: LocalizedText;
  monogram: string;
  giftWrap: boolean;
  image: string;
  unitPriceKm: number;
  quantity: number;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  status: 'confirmed';
  customer: CheckoutCustomer;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  cardLast4?: string;
  promoCode?: string;
  subtotalKm: number;
  discountKm: number;
  shippingKm: number;
  totalKm: number;
  items: OrderLineSnapshot[];
}
