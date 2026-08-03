import type {
  Category,
  Product,
  ProductListResult,
  ProductQuery,
  Review,
} from "./types";

/**
 * The seam between the storefront and whatever platform backs it.
 * Swapping Nuvemshop for VTEX/Shopify means adding one implementation here —
 * no component imports anything below this line.
 */
export interface CommerceProvider {
  readonly name: string;

  getProducts(query?: ProductQuery): Promise<ProductListResult>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getFeaturedProducts(limit?: number): Promise<Product[]>;
  getRelatedProducts(productId: string, limit?: number): Promise<Product[]>;

  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;

  searchProducts(term: string, limit?: number): Promise<Product[]>;
  getReviews(productId: string): Promise<Review[]>;
}
