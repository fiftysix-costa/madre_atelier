import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";

interface CategoryCardProps {
  category: Category;
  sizes?: string;
  className?: string;
}

export function CategoryCard({
  category,
  sizes = "(min-width: 768px) 33vw, 100vw",
  className,
}: CategoryCardProps) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="overflow-hidden bg-paper-alt">
        {category.image ? (
          <Image
            src={category.image.url}
            alt={category.image.alt}
            width={category.image.width}
            height={category.image.height}
            sizes={sizes}
            className="aspect-4/5 w-full object-cover transition-transform duration-700 ease-(--ease-editorial) group-hover:scale-[1.03]"
          />
        ) : (
          <div className="aspect-4/5 w-full bg-paper-alt" />
        )}
      </div>

      <h3 className="label-editorial mt-4 text-[0.625rem]">
        <Link
          href={`/categoria/${category.slug}`}
          className="after:absolute after:inset-0"
        >
          {category.name}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-light text-ink-muted">
        {category.productCount}{" "}
        {category.productCount === 1 ? "peça" : "peças"}
      </p>
    </article>
  );
}
