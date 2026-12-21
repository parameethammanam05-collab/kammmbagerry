export type ProductCategory = 'all' | 'pound-cake' | 'sliced-cake' | 'croissant-pastry' | 'bread-cookie';

export interface SizeOption {
  id: string;
  label: string;
  subLabel?: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl?: string;
  svgVariant?: 'matcha-crepe' | 'thai-tea-chiffon' | 'brioche-cookie';
  highlightTag?: string;
  basePrice: number;
  sizes: SizeOption[];
  flavors: string[];
  allowInscription: boolean;
  ingredients: string;
  shelfLife: string;
  prepTime: string;
  isPopular?: boolean;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  categoryLabel: string;
  imageUrl?: string;
  svgVariant?: Product['svgVariant'];
  selectedSizeLabel: string;
  selectedFlavor: string;
  inscription?: string;
  includeCandles?: boolean;
  specialNote?: string;
  unitPrice: number;
  quantity: number;
}

export type DeliveryMethod = 'delivery' | 'pickup';
export type PaymentMethod = 'promptpay' | 'cod';
export type OrderStatus = 'confirmed' | 'baking' | 'delivering' | 'completed';

export interface Order {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  deliveryFee: number;
  total: number;
  deliveryMethod: DeliveryMethod;
  deliveryDate: string;
  deliverySlot: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
}
