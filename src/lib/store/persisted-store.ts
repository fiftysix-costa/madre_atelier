/**
 * Minimal external store backed by localStorage, read through
 * `useSyncExternalStore`. Cart and wishlist live client-side until a platform
 * session replaces them; swapping to server state means changing only the
 * `read`/`write` calls below.
 */
export interface PersistedStore<T> {
  subscribe(listener: () => void): () => void;
  getSnapshot(): T;
  getServerSnapshot(): T;
  set(updater: (current: T) => T): void;
}

export function createPersistedStore<T>(
  key: string,
  initial: T,
  revive: (raw: unknown) => T | null,
): PersistedStore<T> {
  const listeners = new Set<() => void>();
  let snapshot = initial;
  let hydrated = false;

  function read(): T {
    if (typeof window === "undefined") return initial;
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return initial;
      return revive(JSON.parse(raw)) ?? initial;
    } catch {
      return initial;
    }
  }

  function write(value: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable (private mode, quota) — in-memory state still works.
    }
  }

  return {
    subscribe(listener) {
      if (!hydrated) {
        hydrated = true;
        const stored = read();
        if (stored !== initial) {
          snapshot = stored;
          queueMicrotask(() => listeners.forEach((l) => l()));
        }
      }
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    set(updater) {
      snapshot = updater(snapshot);
      write(snapshot);
      listeners.forEach((listener) => listener());
    },
  };
}
