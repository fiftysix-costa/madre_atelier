"use client";

import { ProductGrid } from "@/components/commerce/product-grid";
import { ButtonLink } from "@/components/ui/button";
import { useWishlist } from "@/hooks/use-wishlist";
import type { Product } from "@/lib/commerce/types";

/**
 * The wishlist lives in the browser, so the catalogue is resolved on the
 * server and filtered here. Swap for an id-based fetch if the catalogue grows.
 */
export function WishlistContents({ catalog }: { catalog: Product[] }) {
  const { ids } = useWishlist();
  const saved = catalog.filter((product) => ids.includes(product.id));

  if (saved.length === 0) {
    return (
      <div className="border border-line px-8 py-16 text-center">
        <p className="text-xs font-light text-ink-muted">
          Você ainda não salvou nenhuma peça.
        </p>
        <ButtonLink href="/produtos" variant="outline" className="mt-8">
          Ver a coleção
        </ButtonLink>
      </div>
    );
  }

  return <ProductGrid products={saved} columns={4} />;
}
