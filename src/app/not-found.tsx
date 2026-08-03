import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-editorial flex min-h-[60vh] flex-col items-center justify-center gap-8 py-32 text-center">
      <p className="label-editorial text-[0.625rem] text-ink-subtle">Erro 404</p>
      <h1 className="heading-editorial text-base md:text-lg">
        Página não encontrada
      </h1>
      <p className="max-w-sm text-xs leading-[1.9] font-light text-ink-muted">
        O endereço que você acessou não existe ou foi movido.
      </p>
      <ButtonLink href="/" variant="outline">
        Voltar ao início
      </ButtonLink>
    </div>
  );
}
