"use client";

import { useSyncExternalStore } from "react";
import { createPersistedStore } from "@/lib/store/persisted-store";

const EMPTY: string[] = [];

const store = createPersistedStore<string[]>("madre.wishlist.v1", EMPTY, (raw) =>
  Array.isArray(raw) ? raw.filter((id): id is string => typeof id === "string") : null,
);

export function useWishlist() {
  const ids = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  return {
    ids,
    has: (productId: string) => ids.includes(productId),
    toggle(productId: string) {
      store.set((current) =>
        current.includes(productId)
          ? current.filter((id) => id !== productId)
          : [...current, productId],
      );
    },
  };
}
