import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Ateliê de moda fundado em 2024 por Lucas Matheus. Peças confeccionadas à mão e sob demanda, com produto, imagem e comunicação desenvolvidos como partes de um mesmo universo.",
  alternates: { canonical: "/sobre" },
};

const paragraphs = [
  "A MADRE é um ateliê de moda fundado em 2024 por Lucas Matheus, designer gráfico e designer de moda. A marca nasceu do encontro entre essas duas formações e do desejo de construir um projeto autoral, no qual produto, imagem e comunicação fossem desenvolvidos como partes de um mesmo universo.",
  "Com experiência em direção de arte, identidade visual e criação, Lucas encontrou na moda uma forma de transformar pesquisa e referências, em matéria, volume e construção.",
  "Na MADRE, acompanha pessoalmente todas as etapas do processo, desde o conceito das coleções e o desenho das peças até a modelagem, o corte, a costura, os acabamentos e a direção de imagem.",
  "As coleções propõem uma leitura contemporânea do feminino, aproximando formas clássicas de proporções marcantes, cores precisas e detalhes inesperados. Cada peça é confeccionada à mão e sob demanda, em uma produção cuidadosa que respeita o tempo necessário para sua construção.",
  "Mais do que desenvolver roupas, a MADRE ATELIER busca criar uma identidade completa.",
  "Uma marca em que forma, acabamento, imagem e narrativa partem do mesmo olhar.",
];

export default function SobrePage() {
  return (
    <>
      <PageShell
        title="Sobre a MADRE ATELIER"
        crumbs={[{ label: "Início", href: "/" }, { label: "Sobre" }]}
        className="pb-14"
      >
        <div className="flex flex-col gap-5">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="max-w-4xl text-xs leading-[1.9] font-light text-ink-muted md:text-[0.8125rem]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </PageShell>

      {/*
       * Sem variante mobile, a altura acompanha a proporção da própria imagem —
       * assim ela aparece inteira em qualquer largura, sem recorte.
       */}
      <section className="w-full pb-20">
        <Image
          src="/images/editorial/sobre.webp"
          alt="Editorial Madre Atelier — bastidores do ateliê"
          width={2400}
          height={1400}
          sizes="100vw"
          className="h-auto w-full"
        />
      </section>
    </>
  );
}
