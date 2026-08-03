import type {
  Category,
  MediaImage,
  Product,
  ProductOption,
  Review,
} from "@/lib/commerce/types";

const brl = (amount: number) => ({ amount, currency: "BRL" as const });

const shot = (slug: string, alt: string): MediaImage => ({
  url: `/images/products/${slug}.webp`,
  alt,
  width: 1200,
  height: 1500,
});

const sizeOption = (id: string): ProductOption => ({
  id: `${id}-tamanho`,
  name: "Tamanho",
  type: "size",
  values: [
    { id: `${id}-pp`, label: "PP", swatch: null },
    { id: `${id}-p`, label: "P", swatch: null },
    { id: `${id}-m`, label: "M", swatch: null },
    { id: `${id}-g`, label: "G", swatch: null },
  ],
});

interface Seed {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  description: string;
  categoryIds: string[];
  tags: string[];
  featured: boolean;
}

const seeds: Seed[] = [
  {
    id: "p1",
    slug: "blusa-misty-preta",
    name: "Blusa Misty Preta",
    price: 399,
    description:
      "Blusa em renda francesa com gola alta e punhos ajustados. Modelagem justa ao corpo, confeccionada à mão sob demanda.",
    categoryIds: ["c-blusas", "c-retorno-26"],
    tags: ["renda", "preto", "retorno-26"],
    featured: true,
  },
  {
    id: "p2",
    slug: "top-beladonna",
    name: "Top Beladonna",
    price: 299,
    description:
      "Top estruturado com busto esculpido e acabamento em cetim. Peça-chave da coleção, pensada para composições noturnas.",
    categoryIds: ["c-tops", "c-retorno-26"],
    tags: ["cetim", "preto", "retorno-26"],
    featured: true,
  },
  {
    id: "p3",
    slug: "blusa-misty-branca",
    name: "Blusa Misty Branca",
    price: 399,
    description:
      "A releitura em off-white da Misty. Renda leve, forro em algodão e fechamento por botões forrados.",
    categoryIds: ["c-blusas", "c-retorno-26"],
    tags: ["renda", "off-white", "retorno-26"],
    featured: true,
  },
  {
    id: "p4",
    slug: "vestido-amara",
    name: "Vestido Amara",
    price: 549,
    compareAt: 649,
    description:
      "Vestido midi com sobreposição em alças finas e cintura marcada. Caimento fluido em tecido encorpado.",
    categoryIds: ["c-vestidos", "c-retorno-26"],
    tags: ["vestido", "preto", "retorno-26"],
    featured: true,
  },
  {
    id: "p5",
    slug: "calca-noire",
    name: "Calça Noire",
    price: 459,
    description:
      "Calça de alfaiataria com cós alto e pregas frontais. Barra reta e comprimento sob medida.",
    categoryIds: ["c-calcas"],
    tags: ["alfaiataria", "preto"],
    featured: false,
  },
  {
    id: "p6",
    slug: "camisa-solene",
    name: "Camisa Solene",
    price: 389,
    description:
      "Camisa de algodão egípcio com colarinho estruturado e punho duplo. Corte amplo nas costas.",
    categoryIds: ["c-blusas"],
    tags: ["algodao", "off-white"],
    featured: false,
  },
  {
    id: "p7",
    slug: "corset-verena",
    name: "Corset Verena",
    price: 629,
    description:
      "Corset com barbatanas internas e amarração nas costas. Modelagem construída em nove painéis.",
    categoryIds: ["c-tops"],
    tags: ["corset", "preto"],
    featured: false,
  },
  {
    id: "p8",
    slug: "saia-lumen",
    name: "Saia Lumen",
    price: 429,
    description:
      "Saia envelope com fenda lateral e cós embutido. Acabamento artesanal em toda a barra.",
    categoryIds: ["c-saias"],
    tags: ["saia", "off-white"],
    featured: false,
  },
];

export const products: Product[] = seeds.map((seed) => {
  const option = sizeOption(seed.id);
  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    description: seed.description,
    descriptionHtml: `<p>${seed.description}</p>`,
    price: brl(seed.price),
    compareAtPrice: seed.compareAt ? brl(seed.compareAt) : null,
    images: [shot(seed.slug, seed.name)],
    options: [option],
    variants: option.values.map((value) => ({
      id: `${seed.id}-${value.id}`,
      sku: `${seed.slug}-${value.label}`.toUpperCase(),
      title: value.label,
      price: brl(seed.price),
      compareAtPrice: seed.compareAt ? brl(seed.compareAt) : null,
      optionValueIds: [value.id],
      inventory: { available: true, quantity: null },
      image: null,
    })),
    categoryIds: seed.categoryIds,
    tags: seed.tags,
    availability: "made_to_order",
    featured: seed.featured,
    rating: null,
    madeToOrder: true,
    seo: {
      title: `${seed.name} — Madre Atelier`,
      description: seed.description,
      image: shot(seed.slug, seed.name),
    },
  };
});

export const categories: Category[] = [
  {
    id: "c-retorno-26",
    slug: "retorno-26",
    name: "Coleção Retorno 26",
    description:
      "A coleção atual do ateliê. Peças construídas em renda, cetim e alfaiataria.",
    image: null,
    parentId: null,
    productCount: products.filter((p) => p.categoryIds.includes("c-retorno-26"))
      .length,
  },
  {
    id: "c-blusas",
    slug: "blusas",
    name: "Blusas",
    description: "Blusas e camisas confeccionadas sob demanda.",
    image: null,
    parentId: null,
    productCount: products.filter((p) => p.categoryIds.includes("c-blusas"))
      .length,
  },
  {
    id: "c-tops",
    slug: "tops",
    name: "Tops",
    description: "Tops e corsets estruturados.",
    image: null,
    parentId: null,
    productCount: products.filter((p) => p.categoryIds.includes("c-tops"))
      .length,
  },
  {
    id: "c-vestidos",
    slug: "vestidos",
    name: "Vestidos",
    description: "Vestidos midi e longos.",
    image: null,
    parentId: null,
    productCount: products.filter((p) => p.categoryIds.includes("c-vestidos"))
      .length,
  },
  {
    id: "c-calcas",
    slug: "calcas",
    name: "Calças",
    description: "Alfaiataria em modelagens amplas e retas.",
    image: null,
    parentId: null,
    productCount: products.filter((p) => p.categoryIds.includes("c-calcas"))
      .length,
  },
  {
    id: "c-saias",
    slug: "saias",
    name: "Saias",
    description: "Saias envelope e midi.",
    image: null,
    parentId: null,
    productCount: products.filter((p) => p.categoryIds.includes("c-saias"))
      .length,
  },
];

export const reviews: Review[] = [];
