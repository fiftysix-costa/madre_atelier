import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { getCommerce } from "@/lib/commerce";
import { WishlistContents } from "./wishlist-contents";

export const metadata: Metadata = {
  title: "Lista de desejos",
  robots: { index: false, follow: false },
};

export default async function FavoritosPage() {
  const { items } = await getCommerce().getProducts({ pageSize: 100 });

  return (
    <PageShell
      title="Lista de desejos"
      crumbs={[{ label: "Início", href: "/" }, { label: "Lista de desejos" }]}
    >
      <WishlistContents catalog={items} />
    </PageShell>
  );
}
