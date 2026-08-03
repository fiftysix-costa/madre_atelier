import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getCommerce } from "@/lib/commerce";

const STATIC_PATHS = [
  "",
  "/produtos",
  "/sobre",
  "/prazos",
  "/trocas-e-devolucoes",
  "/contato",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const commerce = getCommerce();
  const [{ items: products }, categories] = await Promise.all([
    commerce.getProducts({ pageSize: 200 }),
    commerce.getCategories(),
  ]);

  const now = new Date();

  return [
    ...STATIC_PATHS.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...categories.map((category) => ({
      url: `${siteConfig.url}/categoria/${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${siteConfig.url}/produtos/${product.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
