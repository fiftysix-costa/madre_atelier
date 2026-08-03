import type { Metadata } from "next";
import { ProductGrid } from "@/components/commerce/product-grid";
import { PageShell } from "@/components/layout/page-shell";
import { SearchBar } from "@/components/layout/search-bar";
import { getCommerce } from "@/lib/commerce";
import type { SearchParams } from "@/lib/commerce/query-params";

export const metadata: Metadata = {
  title: "Busca",
  robots: { index: false, follow: true },
};

export default async function BuscaPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const term = typeof params.q === "string" ? params.q : "";
  const results = term ? await getCommerce().searchProducts(term, 24) : [];

  return (
    <PageShell
      title="Busca"
      crumbs={[{ label: "Início", href: "/" }, { label: "Busca" }]}
    >
      <SearchBar className="mb-14 max-w-lg" autoFocus />

      {term ? (
        <>
          <p className="label-editorial mb-8 text-[0.625rem] text-ink-subtle">
            {results.length}{" "}
            {results.length === 1 ? "resultado" : "resultados"} para “{term}”
          </p>
          {results.length > 0 ? (
            <ProductGrid products={results} columns={4} />
          ) : (
            <p className="text-xs font-light text-ink-muted">
              Nada encontrado. Tente outro termo.
            </p>
          )}
        </>
      ) : (
        <p className="text-xs font-light text-ink-muted">
          Digite o nome de uma peça para começar.
        </p>
      )}
    </PageShell>
  );
}
