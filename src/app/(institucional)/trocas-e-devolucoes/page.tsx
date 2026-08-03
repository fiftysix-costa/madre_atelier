import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { TextSection } from "@/components/sections/text-section";
import { sobMedida, trocaDevolucao } from "@/lib/content/policies";

export const metadata: Metadata = {
  title: "Trocas e Devoluções",
  description:
    "Política de trocas, devoluções e peças sob medida da Madre Atelier.",
  alternates: { canonical: "/trocas-e-devolucoes" },
};

export default function TrocasPage() {
  return (
    <PageShell
      title="Trocas e Devoluções"
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Trocas e Devoluções" },
      ]}
    >
      <TextSection block={trocaDevolucao} contained={false} hideTitle />
      <div className="mt-14">
        <TextSection block={sobMedida} contained={false} />
      </div>
    </PageShell>
  );
}
