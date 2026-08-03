import type { Metadata } from "next";
import { PendingSection } from "@/components/layout/pending-section";

export const metadata: Metadata = {
  title: "Meus dados",
  robots: { index: false, follow: false },
};

export default function DadosPage() {
  return (
    <PendingSection summary="Dados cadastrais e endereços de entrega. Os tipos Customer e Address já existem no domínio." />
  );
}
