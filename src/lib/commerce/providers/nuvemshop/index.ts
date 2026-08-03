import { buildFacets } from "@/lib/commerce/facets";
import type { CommerceProvider } from "@/lib/commerce/provider";
import type { Product, ProductQuery, ProductSort } from "@/lib/commerce/types";
import { readConfig, request } from "./client";
import {
  mapCategory,
  mapProduct,
  type NuvemshopCategory,
  type NuvemshopProduct,
} from "./mappers";

const DEFAULT_PAGE_SIZE = 12;

const sortParam: Record<ProductSort, string | undefined> = {
  relevance: undefined,
  newest: "created-at-descending",
  "price-asc": "price-ascending",
  "price-desc": "price-descending",
  "name-asc": "alpha-ascending",
};

async function fetchProducts(query: ProductQuery = {}): Promise<{
  items: Product[];
  total: number;
}> {
  const config = readConfig();
  const categories = query.categorySlug
    ? await request<NuvemshopCategory[]>(config, "/categories")
    : null;
  const categoryId = categories?.data.find(
    (c) => mapCategory(c).slug === query.categorySlug,
  )?.id;

  const { data, totalCount } = await request<NuvemshopProduct[]>(
    config,
    "/products",
    {
      page: query.page ?? 1,
      per_page: query.pageSize ?? DEFAULT_PAGE_SIZE,
      published: "true",
      q: query.search,
      category_id: categoryId,
      sort_by: sortParam[query.sort ?? "relevance"],
    },
  );

  return { items: data.map(mapProduct), total: totalCount };
}

export const nuvemshopProvider: CommerceProvider = {
  name: "nuvemshop",

  async getProducts(query = {}) {
    const { items, total } = await fetchProducts(query);
    const pageSize = query.pageSize ?? DEFAULT_PAGE_SIZE;

    return {
      items,
      page: query.page ?? 1,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
      facets: buildFacets(items),
    };
  },

  async getProductBySlug(slug) {
    // `q` searches names only and never matches a handle, which carries a
    // random suffix (e.g. "top-rosario-vjd5u"). `handle` is the exact filter.
    const { data } = await request<NuvemshopProduct[]>(
      readConfig(),
      "/products",
      { handle: slug },
    );
    const found = data.find((product) => product.handle?.pt === slug);
    return found ? mapProduct(found) : null;
  },

  async getFeaturedProducts(limit = 4) {
    const { items } = await fetchProducts({ pageSize: limit, sort: "newest" });
    return items;
  },

  async getRelatedProducts(productId, limit = 4) {
    const config = readConfig();
    const { data } = await request<NuvemshopProduct>(
      config,
      `/products/${productId}`,
    );
    const categoryId = data.categories[0]?.id;
    if (!categoryId) return [];

    const { data: related } = await request<NuvemshopProduct[]>(
      config,
      "/products",
      { category_id: categoryId, per_page: limit + 1, published: "true" },
    );

    return related
      .map(mapProduct)
      .filter((product) => product.id !== productId)
      .slice(0, limit);
  },

  async getCategories() {
    const config = readConfig();
    const { data } = await request<NuvemshopCategory[]>(config, "/categories");
    return data.map((category) => mapCategory(category));
  },

  async getCategoryBySlug(slug) {
    const categories = await this.getCategories();
    return categories.find((category) => category.slug === slug) ?? null;
  },

  async searchProducts(term, limit = 8) {
    if (!term.trim()) return [];
    const { items } = await fetchProducts({ search: term, pageSize: limit });
    return items;
  },

  // Nuvemshop has no public reviews endpoint; reviews come from an app
  // integration, so this stays empty until one is connected.
  async getReviews() {
    return [];
  },
};
