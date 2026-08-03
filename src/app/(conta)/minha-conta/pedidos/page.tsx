import type { Metadata } from "next";
import { PendingSection } from "@/components/layout/pending-section";

export const metadata: Metadata = {
  title: "Pedidos",
  robots: { index: false, follow: false },
};

export default function PedidosPage() {
  return (
    <PendingSection summary="O histórico de pedidos, status de produção e código de rastreamento vêm da plataforma. O tipo Order, com OrderStatus e trackingCode, já está definido." />
  );
}
