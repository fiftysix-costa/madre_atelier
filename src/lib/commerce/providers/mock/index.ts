import { buildFacets } from "@/lib/commerce/facets";
import type { CommerceProvider } from "@/lib/commerce/provider";
import type {
  Product,
  ProductListResult,
  ProductQuery,
  ProductSort,
} from "@/lib/commerce/types";
import { categories, products, reviews } from "./fixtures";

const DEFAULT_PAGE_SIZE = 12;

const comparators: Record<ProductSort, (a: Product, b: Product) => number> = {
  relevance: () => 0,
  newest: () => 0,
  "price-asc": (a, b) => a.price.amount - b.price.amount,
  "price-desc": (a, b) => b.price.amount - a.price.amount,
  "name-asc": (a, b) => a.name.localeCompare(b.name, "pt-BR"),
};

function matches(product: Product, query: ProductQuery, categoryId?: string) {
  if (categoryId && !product.categoryIds.includes(categoryId)) return false;
  if (query.tags?.length && !query.tags.some((t) => product.tags.includes(t))) {
    return false;
  }
  if (query.minPrice != null && product.price.amount < query.minPrice) {
    return false;
  }
  if (query.maxPrice != null && product.price.amount > query.maxPrice) {
    return false;
  }
  if (query.optionValueIds?.length) {
    const owned = product.options.flatMap((o) => o.values.map((v) => v.id));
    if (!query.optionValueIds.some((id) => owned.includes(id))) return false;
  }
  if (query.search) {
    const term = query.search.toLowerCase();
    const haystack = `${product.name} ${product.description} ${product.tags.join(" ")}`;
    if (!haystack.toLowerCase().includes(term)) return false;
  }
  return true;
}

export const mockProvider: CommerceProvider = {
  name: "mock",

  async getProducts(query = {}): Promise<ProductListResult> {
    const category = query.categorySlug
      ? categories.find((c) => c.slug === query.categorySlug)
      : undefined;

    const filtered = products
      .filter((p) => matches(p, query, category?.id))
      .sort(comparators[query.sort ?? "relevance"]);

    const page = Math.max(1, query.page ?? 1);
    const pageSize = query.pageSize ?? DEFAULT_PAGE_SIZE;
    const start = (page - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      page,
      pageSize,
      total: filtered.length,
      totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
      facets: buildFacets(filtered),
    };
  },

  async getProductBySlug(slug) {
    return products.find((p) => p.slug === slug) ?? null;
  },

  async getFeaturedProducts(limit = 4) {
    return products.filter((p) => p.featured).slice(0, limit);
  },

  async getRelatedProducts(productId, limit = 4) {
    const source = products.find((p) => p.id === productId);
    if (!source) return [];
    return products
      .filter(
        (p) =>
          p.id !== productId &&
          p.categoryIds.some((id) => source.categoryIds.includes(id)),
      )
      .slice(0, limit);
  },

  async getCategories() {
    return categories;
  },

  async getCategoryBySlug(slug) {
    return categories.find((c) => c.slug === slug) ?? null;
  },

  async searchProducts(term, limit = 8) {
    const needle = term.trim().toLowerCase();
    if (!needle) return [];
    return products
      .filter((p) =>
        `${p.name} ${p.tags.join(" ")}`.toLowerCase().includes(needle),
      )
      .slice(0, limit);
  },

  async getReviews(productId) {
    return reviews.filter((r) => r.productId === productId);
  },
};
