import type { Metadata } from "next";
import { PendingSection } from "@/components/layout/pending-section";

export const metadata: Metadata = {
  title: "Minha conta",
  robots: { index: false, follow: false },
};

export default function MinhaContaPage() {
  return (
    <PendingSection summary="O resumo da conta aparece aqui após a autenticação ser conectada à plataforma." />
  );
}
