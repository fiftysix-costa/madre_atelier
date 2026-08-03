/**
 * Vocabulary of the Madre Atelier store, independent of any commerce platform.
 * Adapters map their payloads into these shapes; UI only ever sees these.
 */

export type CurrencyCode = "BRL";

export interface Money {
  amount: number;
  currency: CurrencyCode;
}

export interface MediaImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface Seo {
  title: string;
  description: string;
  image: MediaImage | null;
}

export type Availability =
  | "in_stock"
  | "out_of_stock"
  | "made_to_order"
  | "preorder";

export type ProductOptionType = "size" | "color" | "material";

export interface ProductOptionValue {
  id: string;
  label: string;
  /** Swatch colour for `color` options, so the UI never hardcodes a palette. */
  swatch: string | null;
}

export interface ProductOption {
  id: string;
  name: string;
  type: ProductOptionType;
  values: ProductOptionValue[];
}

export interface Inventory {
  available: boolean;
  /** `null` when the platform does not track a finite quantity. */
  quantity: number | null;
}

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  price: Money;
  compareAtPrice: Money | null;
  optionValueIds: string[];
  inventory: Inventory;
  image: MediaImage | null;
}

export interface ProductRating {
  average: number;
  count: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Plain text — for meta descriptions and structured data. */
  description: string;
  /** Sanitised rich text — for display. Safe to inject. */
  descriptionHtml: string;
  price: Money;
  compareAtPrice: Money | null;
  images: MediaImage[];
  options: ProductOption[];
  variants: ProductVariant[];
  categoryIds: string[];
  tags: string[];
  availability: Availability;
  featured: boolean;
  rating: ProductRating | null;
  /** Atelier pieces are cut on demand; drives copy and delivery estimates. */
  madeToOrder: boolean;
  seo: Seo;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: MediaImage | null;
  parentId: string | null;
  productCount: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  body: string;
  createdAt: string;
}

export type ProductSort =
  | "relevance"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export interface ProductQuery {
  categorySlug?: string;
  search?: string;
  tags?: string[];
  sort?: ProductSort;
  page?: number;
  pageSize?: number;
  minPrice?: number;
  maxPrice?: number;
  /** Option value ids, e.g. selected sizes or colours. */
  optionValueIds?: string[];
}

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

export interface Facet {
  id: string;
  name: string;
  type: ProductOptionType | "category" | "tag";
  options: FacetOption[];
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ProductListResult extends Page<Product> {
  facets: Facet[];
}

/* ---------------------------------------------------------------- cart --- */

export interface CartLine {
  id: string;
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  variantTitle: string;
  image: MediaImage | null;
  unitPrice: Money;
  quantity: number;
}

export interface AppliedCoupon {
  code: string;
  discount: Money;
}

export interface Cart {
  lines: CartLine[];
  itemCount: number;
  subtotal: Money;
  discount: Money;
  total: Money;
  coupon: AppliedCoupon | null;
}

export interface ShippingQuote {
  id: string;
  carrier: string;
  service: string;
  price: Money;
  estimatedDays: number;
}

/* ------------------------------------------------------------ customer --- */

export interface Address {
  postalCode: string;
  street: string;
  number: string;
  complement: string | null;
  district: string;
  city: string;
  state: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  addresses: Address[];
}

export type OrderStatus =
  | "pending_payment"
  | "in_production"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  placedAt: string;
  lines: CartLine[];
  total: Money;
  trackingCode: string | null;
}
