import type { ProductQuery, ProductSort } from "./types";

export type SearchParams = Record<string, string | string[] | undefined>;

const SORTS: ProductSort[] = [
  "relevance",
  "newest",
  "price-asc",
  "price-desc",
  "name-asc",
];

function list(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Single place translating URL state into a provider query. */
export function toProductQuery(params: SearchParams): ProductQuery {
  const sort = first(params.sort);
  const page = Number(first(params.page));

  return {
    search: first(params.q),
    tags: list(params.tag),
    sort: SORTS.includes(sort as ProductSort) ? (sort as ProductSort) : undefined,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function buildPageHref(
  pathname: string,
  params: SearchParams,
  page: number,
): string {
  const search = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (key === "page") continue;
    for (const item of list(value)) search.append(key, item);
  }
  if (page > 1) search.set("page", String(page));

  const query = search.toString();
  return query ? `${pathname}?${query}` : pathname;
}
