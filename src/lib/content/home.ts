import { siteConfig } from "@/config/site";
import { producaoEntrega, trocaDevolucao } from "./policies";
import type { HomeBlock } from "./types";

export const homeBlocks: HomeBlock[] = [
  {
    type: "banner",
    id: "hero",
    image: {
      url: "/images/editorial/hero-desktop.webp",
      alt: "Editorial Madre Atelier — camisa cropped preta de mangas amplas com amarração frontal em ilhoses, sobre saia azul",
      width: 2400,
      height: 1500,
    },
    mobileImage: {
      url: "/images/editorial/hero-mobile.webp",
      alt: "Editorial Madre Atelier — camisa cropped preta de mangas amplas com amarração frontal em ilhoses, sobre saia azul",
      width: 1200,
      height: 1600,
    },
    height: "full",
    priority: true,
    overlay: null,
    // O topo do editorial é fundo branco — a logo preta é a que aparece.
    headerLogo: "dark",
    scrollHint: "dark",
  },
  {
    type: "announcement",
    id: "vantagens",
    items: [
      `Parcele em até ${siteConfig.commerce.maxInstallments}x`,
      "Envio para todo o Brasil",
    ],
  },
  {
    type: "productShowcase",
    id: "retorno-26",
    title: "Coleção Retorno 26",
    // Handle exato da categoria na Nuvemshop — sem hífen.
    categorySlug: "retorno26",
    limit: 4,
    viewAll: { label: "Ver tudo", href: "/categoria/retorno26" },
  },
  {
    type: "banner",
    id: "banner-producao",
    image: {
      url: "/images/editorial/banner-modelagem.webp",
      alt: "Editorial da coleção Retorno 26 — vestido curto azul de volume balonê",
      width: 2400,
      height: 1400,
    },
    mobileImage: {
      url: "/images/editorial/banner-modelagem-mobile.webp",
      alt: "Editorial da coleção Retorno 26 — vestido curto azul de volume balonê",
      width: 1200,
      height: 1600,
    },
    height: "tall",
    priority: false,
    overlay: {
      eyebrow: "Feito à mão",
      headline: "Modelagem, corte e costura no nosso ateliê",
      supporting: null,
      cta: { label: "Sobre o ateliê", href: "/sobre" },
      align: "left",
      tone: "dark",
    },
  },
  producaoEntrega,
  {
    type: "banner",
    id: "banner-troca",
    image: {
      url: "/images/editorial/banner-troca.webp",
      alt: "Detalhe de peça azul da coleção Retorno 26 — cinto e saia estruturada",
      width: 2400,
      height: 1400,
    },
    mobileImage: {
      url: "/images/editorial/banner-troca-mobile.webp",
      alt: "Detalhe de peça azul da coleção Retorno 26 — cinto e saia estruturada",
      width: 1200,
      height: 1600,
    },
    height: "tall",
    priority: false,
    overlay: {
      eyebrow: "Compra tranquila",
      headline: "Sete dias para decidir, trinta para o reembolso",
      supporting: null,
      cta: { label: "Ler a política", href: "/trocas-e-devolucoes" },
      align: "left",
      tone: "dark",
    },
  },
  trocaDevolucao,
];
