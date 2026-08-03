export const siteConfig = {
  name: "Madre Atelier",
  tagline: "Ateliê handmade — peças confeccionadas à mão e sob demanda.",
  description:
    "Ateliê brasileiro de peças handmade, confeccionadas à mão e sob demanda. Coleção Retorno 26 com envio para todo o Brasil.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://madreatelier.com",
  locale: "pt-BR",

  contact: {
    email: "mxdre.brand@gmail.com",
    // Placeholder herdado do layout de referência — substituir pelo número real.
    whatsapp: "(xx) xxxxx-xxxx",
    whatsappUrl: "https://wa.me/55000000000",
  },

  social: {
    instagram: "https://instagram.com/madre.atelier",
  },

  commerce: {
    maxInstallments: 6,
    productionDays: "15 a 25 dias úteis",
    madeToMeasureSurcharge: 0.2,
  },
} as const;

export type SiteConfig = typeof siteConfig;
