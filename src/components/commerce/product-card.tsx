import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";
import { PriceTag } from "./price-tag";

interface ProductCardProps {
  product: Product;
  /** Feeds `next/image` responsive selection; pass the grid's real geometry. */
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
}: ProductCardProps) {
  const cover = product.images[0];
  const href = `/produtos/${product.slug}`;

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="overflow-hidden bg-paper-alt">
        {cover ? (
          <Image
            src={cover.url}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes={sizes}
            priority={priority}
            className="aspect-4/5 w-full object-cover transition-transform duration-700 ease-(--ease-editorial) group-hover:scale-[1.03]"
          />
        ) : (
          <div className="aspect-4/5 w-full bg-paper-alt" />
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <h3 className="label-editorial text-[0.625rem] text-ink">
          <Link href={href} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <PriceTag
          price={product.price}
          compareAtPrice={product.compareAtPrice}
        />
        <span
          aria-hidden
          className="mt-1 text-[0.6875rem] font-light text-ink underline decoration-ink/30 underline-offset-4 transition-colors group-hover:decoration-ink"
        >
          Ver tudo
        </span>
      </div>
    </article>
  );
}
