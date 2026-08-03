import type { CommerceProvider } from "./provider";
import { mockProvider } from "./providers/mock";
import { nuvemshopProvider } from "./providers/nuvemshop";

const providers: Record<string, CommerceProvider> = {
  mock: mockProvider,
  nuvemshop: nuvemshopProvider,
};

/**
 * Single entry point for every server-side catalogue read.
 * Components import this, never a provider directly.
 */
export function getCommerce(): CommerceProvider {
  const selected = process.env.COMMERCE_PROVIDER ?? "mock";
  const provider = providers[selected];

  if (!provider) {
    throw new Error(
      `COMMERCE_PROVIDER="${selected}" desconhecido. Use: ${Object.keys(providers).join(", ")}.`,
    );
  }

  return provider;
}

export type { CommerceProvider } from "./provider";
export * from "./types";
