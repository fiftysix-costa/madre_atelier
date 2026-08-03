import type { Metadata } from "next";
import { CatalogView } from "@/components/commerce/catalog-view";
import { PageShell } from "@/components/layout/page-shell";
import { getCommerce } from "@/lib/commerce";
import {
  buildPageHref,
  toProductQuery,
  type SearchParams,
} from "@/lib/commerce/query-params";

export const metadata: Metadata = {
  title: "Peças",
  description:
    "Todas as peças da Madre Atelier, confeccionadas à mão e sob demanda.",
  alternates: { canonical: "/produtos" },
};

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const result = await getCommerce().getProducts(toProductQuery(params));

  return (
    <PageShell
      title="Peças"
      crumbs={[{ label: "Início", href: "/" }, { label: "Peças" }]}
    >
      <CatalogView
        result={result}
        buildHref={(page) => buildPageHref("/produtos", params, page)}
      />
    </PageShell>
  );
}
