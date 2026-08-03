import type { Product } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  priorityCount?: number;
  className?: string;
}

const columnClasses: Record<2 | 3 | 4, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

const columnSizes: Record<2 | 3 | 4, string> = {
  2: "(min-width: 640px) 50vw, 100vw",
  3: "(min-width: 768px) 33vw, 50vw",
  4: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
};

export function ProductGrid({
  products,
  columns = 4,
  priorityCount = 0,
  className,
}: ProductGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-x-6 gap-y-12 md:gap-x-9",
        columnClasses[columns],
        className,
      )}
    >
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            sizes={columnSizes[columns]}
            priority={index < priorityCount}
          />
        </li>
      ))}
    </ul>
  );
}
