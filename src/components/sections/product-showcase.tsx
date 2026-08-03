import Link from "next/link";
import { ProductGrid } from "@/components/commerce/product-grid";
import { getCommerce } from "@/lib/commerce";
import type { ProductShowcaseBlock } from "@/lib/content/types";

export async function ProductShowcase({
  block,
}: {
  block: ProductShowcaseBlock;
}) {
  const commerce = getCommerce();

  const products = block.categorySlug
    ? (await commerce.getProducts({
        categorySlug: block.categorySlug,
        pageSize: block.limit,
      })).items
    : await commerce.getFeaturedProducts(block.limit);

  if (products.length === 0) return null;

  return (
    <section id={block.id} className="container-editorial py-16 md:py-24">
      <h2 className="heading-editorial mb-10 text-sm md:mb-12 md:text-base">
        {block.title}
      </h2>

      <ProductGrid products={products} columns={4} />

      {block.viewAll ? (
        <Link
          href={block.viewAll.href}
          className="mt-12 inline-block text-[0.6875rem] font-light text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
        >
          {block.viewAll.label}
        </Link>
      ) : null}
    </section>
  );
}
