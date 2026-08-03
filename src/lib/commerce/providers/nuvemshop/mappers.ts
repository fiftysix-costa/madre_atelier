import type {
  Category,
  MediaImage,
  Product,
  ProductOption,
  ProductOptionType,
  ProductVariant,
} from "@/lib/commerce/types";
import { htmlToText, sanitizeHtml } from "@/lib/utils/html";

/** Nuvemshop returns translatable fields as `{ pt: "...", es: "..." }`. */
export type Localized = Record<string, string | null>;

export interface NuvemshopImage {
  id: number;
  src: string;
  alt: string[] | null;
  width: number | null;
  height: number | null;
}

export interface NuvemshopVariantValue {
  pt?: string | null;
  [lang: string]: string | null | undefined;
}

export interface NuvemshopVariant {
  id: number;
  sku: string | null;
  price: string | null;
  promotional_price: string | null;
  stock: number | null;
  stock_management: boolean;
  values: NuvemshopVariantValue[];
  image_id: number | null;
}

export interface NuvemshopProduct {
  id: number;
  name: Localized;
  description: Localized;
  handle: Localized;
  attributes: Localized[];
  variants: NuvemshopVariant[];
  images: NuvemshopImage[];
  categories: { id: number; name: Localized }[];
  tags: string;
  published: boolean;
  free_shipping: boolean;
  seo_title: Localized | null;
  seo_description: Localized | null;
}

export interface NuvemshopCategory {
  id: number;
  name: Localized;
  description: Localized;
  handle: Localized;
  parent: number | null;
}

const LANG = "pt";

function text(field: Localized | null | undefined, fallback = ""): string {
  if (!field) return fallback;
  return field[LANG] ?? Object.values(field).find(Boolean) ?? fallback;
}

function brl(value: string | null): number {
  const parsed = Number.parseFloat(value ?? "");
  return Number.isFinite(parsed) ? parsed : 0;
}

function mapImage(image: NuvemshopImage, productName: string): MediaImage {
  return {
    url: image.src,
    alt: image.alt?.[0]?.trim() || productName,
    width: image.width ?? 1200,
    height: image.height ?? 1500,
  };
}

function optionType(name: string): ProductOptionType {
  const normalized = name.toLowerCase();
  if (normalized.includes("cor")) return "color";
  if (normalized.includes("tecido") || normalized.includes("material")) {
    return "material";
  }
  return "size";
}

function mapOptions(source: NuvemshopProduct): ProductOption[] {
  return source.attributes.map((attribute, index) => {
    const name = text(attribute, `Opção ${index + 1}`);
    const labels = new Set<string>();

    for (const variant of source.variants) {
      const label = text(variant.values[index] as Localized);
      if (label) labels.add(label);
    }

    return {
      id: `${source.id}-opt-${index}`,
      name,
      type: optionType(name),
      values: [...labels].map((label) => ({
        id: `${source.id}-opt-${index}-${label}`,
        label,
        swatch: null,
      })),
    };
  });
}

function mapVariants(
  source: NuvemshopProduct,
  options: ProductOption[],
): ProductVariant[] {
  const productName = text(source.name);

  return source.variants.map((variant) => {
    const labels = variant.values.map((value) => text(value as Localized));
    const price = brl(variant.promotional_price ?? variant.price);
    const listPrice = brl(variant.price);
    const variantImage = source.images.find((i) => i.id === variant.image_id);

    return {
      id: String(variant.id),
      sku: variant.sku ?? String(variant.id),
      title: labels.filter(Boolean).join(" / ") || "Único",
      price: { amount: price, currency: "BRL" },
      compareAtPrice:
        listPrice > price ? { amount: listPrice, currency: "BRL" } : null,
      optionValueIds: labels
        .map((label, index) =>
          options[index]?.values.find((v) => v.label === label)?.id,
        )
        .filter((id): id is string => Boolean(id)),
      inventory: {
        available: !variant.stock_management || (variant.stock ?? 0) > 0,
        quantity: variant.stock_management ? (variant.stock ?? 0) : null,
      },
      image: variantImage ? mapImage(variantImage, productName) : null,
    };
  });
}

export function mapProduct(source: NuvemshopProduct): Product {
  const name = text(source.name, `Produto ${source.id}`);
  const options = mapOptions(source);
  const variants = mapVariants(source, options);
  const images = source.images.map((image) => mapImage(image, name));

  const cheapest = variants.reduce<ProductVariant | null>(
    (best, variant) =>
      best == null || variant.price.amount < best.price.amount ? variant : best,
    null,
  );

  const inStock = variants.some((variant) => variant.inventory.available);

  // Nuvemshop stores descriptions as rich text pasted from the admin editor,
  // so it arrives as HTML with entities and editor-specific attributes.
  const rawDescription = text(source.description);
  const description = htmlToText(rawDescription);

  return {
    id: String(source.id),
    slug: text(source.handle, String(source.id)),
    name,
    description,
    descriptionHtml: sanitizeHtml(rawDescription),
    price: cheapest?.price ?? { amount: 0, currency: "BRL" },
    compareAtPrice: cheapest?.compareAtPrice ?? null,
    images,
    options,
    variants,
    categoryIds: source.categories.map((category) => String(category.id)),
    tags: source.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    availability: inStock ? "in_stock" : "out_of_stock",
    featured: false,
    rating: null,
    madeToOrder: false,
    seo: {
      title: text(source.seo_title, `${name} — Madre Atelier`),
      description: htmlToText(text(source.seo_description, rawDescription)),
      image: images[0] ?? null,
    },
  };
}

export function mapCategory(
  source: NuvemshopCategory,
  productCount = 0,
): Category {
  return {
    id: String(source.id),
    slug: text(source.handle, String(source.id)),
    name: text(source.name, `Categoria ${source.id}`),
    description: text(source.description),
    image: null,
    parentId: source.parent != null ? String(source.parent) : null,
    productCount,
  };
}
