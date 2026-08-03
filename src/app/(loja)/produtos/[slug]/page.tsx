import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/commerce/breadcrumb";
import { PriceTag } from "@/components/commerce/price-tag";
import { ProductGallery } from "@/components/commerce/product-gallery";
import { ProductGrid } from "@/components/commerce/product-grid";
import { ProductPurchase } from "@/components/commerce/product-purchase";
import { siteConfig } from "@/config/site";
import { getCommerce } from "@/lib/commerce";
import type { Product } from "@/lib/commerce/types";
import { formatInstallments } from "@/lib/utils/format";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCommerce().getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.seo.description,
    alternates: { canonical: `/produtos/${product.slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: product.seo.image ? [product.seo.image.url] : undefined,
    },
  };
}

function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => `${siteConfig.url}${image.url}`),
    offers: {
      "@type": "Offer",
      price: product.price.amount,
      priceCurrency: product.price.currency,
      availability:
        product.availability === "out_of_stock"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: `${siteConfig.url}/produtos/${product.slug}`,
    },
  };
}

export default async function ProdutoPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const commerce = getCommerce();
  const product = await commerce.getProductBySlug(slug);
  if (!product) notFound();

  const related = await commerce.getRelatedProducts(product.id, 4);

  return (
    <div className="container-editorial pt-32 pb-20 md:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd(product)),
        }}
      />

      <Breadcrumb
        className="mb-10"
        items={[
          { label: "Início", href: "/" },
          { label: "Peças", href: "/produtos" },
          { label: product.name },
        ]}
      />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ProductGallery images={product.images} />

        <div className="flex flex-col gap-8 lg:pt-4">
          <div className="flex flex-col gap-4">
            <h1 className="heading-editorial text-base md:text-lg">
              {product.name}
            </h1>
            <PriceTag
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              className="text-sm"
            />
            <p className="text-[0.6875rem] font-light text-ink-subtle">
              Em até{" "}
              {formatInstallments(
                product.price,
                siteConfig.commerce.maxInstallments,
              )}{" "}
              sem juros
            </p>
          </div>

          <div
            className="product-copy"
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />

          <ProductPurchase product={product} />

          {product.madeToOrder ? (
            <p className="border-t border-line pt-6 text-[0.6875rem] leading-relaxed font-light text-ink-subtle">
              Peça confeccionada à mão sob demanda. Prazo de produção de{" "}
              {siteConfig.commerce.productionDays} após a confirmação do
              pagamento.
            </p>
          ) : null}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-24 md:mt-32">
          <h2 className="heading-editorial mb-10 text-sm md:text-base">
            Você também pode gostar
          </h2>
          <ProductGrid products={related} columns={4} />
        </section>
      ) : null}
    </div>
  );
}
