import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { TextSection } from "@/components/sections/text-section";
import { prazos } from "@/lib/content/policies";

export const metadata: Metadata = {
  title: "Prazos",
  description:
    "Prazos de produção e entrega das peças handmade da Madre Atelier.",
  alternates: { canonical: "/prazos" },
};

export default function PrazosPage() {
  return (
    <PageShell
      title="Prazos"
      crumbs={[{ label: "Início", href: "/" }, { label: "Prazos" }]}
    >
      <TextSection block={prazos} contained={false} hideTitle />
    </PageShell>
  );
}
