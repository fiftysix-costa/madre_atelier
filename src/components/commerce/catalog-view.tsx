import { Filters } from "@/components/commerce/filters";
import { Pagination } from "@/components/commerce/pagination";
import { ProductGrid } from "@/components/commerce/product-grid";
import type { ProductListResult } from "@/lib/commerce/types";

interface CatalogViewProps {
  result: ProductListResult;
  /** Builds a page href preserving the current filters. */
  buildHref: (page: number) => string;
  emptyMessage?: string;
}

export function CatalogView({
  result,
  buildHref,
  emptyMessage = "Nenhuma peça encontrada com esses filtros.",
}: CatalogViewProps) {
  return (
    <div className="grid gap-12 lg:grid-cols-[13rem_1fr] lg:gap-16">
      <aside aria-label="Filtros">
        <Filters facets={result.facets} />
      </aside>

      <div>
        <p className="label-editorial mb-8 text-[0.625rem] text-ink-subtle">
          {result.total} {result.total === 1 ? "peça" : "peças"}
        </p>

        {result.items.length === 0 ? (
          <p className="text-xs font-light text-ink-muted">{emptyMessage}</p>
        ) : (
          <>
            <ProductGrid
              products={result.items}
              columns={3}
              priorityCount={3}
            />
            <Pagination
              page={result.page}
              totalPages={result.totalPages}
              buildHref={buildHref}
              className="mt-16"
            />
          </>
        )}
      </div>
    </div>
  );
}
