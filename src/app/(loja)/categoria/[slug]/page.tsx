import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/commerce/catalog-view";
import { PageShell } from "@/components/layout/page-shell";
import { getCommerce } from "@/lib/commerce";
import {
  buildPageHref,
  toProductQuery,
  type SearchParams,
} from "@/lib/commerce/query-params";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCommerce().getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categoria/${category.slug}` },
  };
}

export default async function CategoriaPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const query = await searchParams;

  const commerce = getCommerce();
  const category = await commerce.getCategoryBySlug(slug);
  if (!category) notFound();

  const result = await commerce.getProducts({
    ...toProductQuery(query),
    categorySlug: slug,
  });

  return (
    <PageShell
      title={category.name}
      intro={category.description || undefined}
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Peças", href: "/produtos" },
        { label: category.name },
      ]}
    >
      <CatalogView
        result={result}
        buildHref={(page) => buildPageHref(`/categoria/${slug}`, query, page)}
      />
    </PageShell>
  );
}
