import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PendingSection } from "@/components/layout/pending-section";

export const metadata: Metadata = {
  title: "Cadastro",
  robots: { index: false, follow: true },
};

export default function CadastroPage() {
  return (
    <PageShell
      title="Cadastro"
      crumbs={[{ label: "Início", href: "/" }, { label: "Cadastro" }]}
    >
      <PendingSection summary="O cadastro de clientes será criado contra a API da plataforma, reaproveitando o tipo Customer e os componentes de formulário já existentes." />
    </PageShell>
  );
}
