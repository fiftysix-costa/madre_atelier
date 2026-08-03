import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PendingSection } from "@/components/layout/pending-section";

export const metadata: Metadata = {
  title: "Login",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <PageShell
      title="Login"
      crumbs={[{ label: "Início", href: "/" }, { label: "Login" }]}
    >
      <PendingSection summary="A autenticação de clientes depende da plataforma de e-commerce. O tipo Customer e a rota da área do cliente já existem." />
    </PageShell>
  );
}
