import type { Facet, Product } from "./types";

function tally(values: string[]): Record<string, number> {
  return values.reduce<Record<string, number>>((acc, value) => {
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
}

/** Derives filter facets from a result set — identical across providers. */
export function buildFacets(items: Product[]): Facet[] {
  const tagCounts = tally(items.flatMap((p) => p.tags));
  const sizeCounts = tally(
    items.flatMap((p) =>
      p.options
        .filter((o) => o.type === "size")
        .flatMap((o) => o.values.map((v) => v.label)),
    ),
  );

  const toOptions = (counts: Record<string, number>) =>
    Object.entries(counts).map(([value, count]) => ({
      value,
      label: value,
      count,
    }));

  return [
    { id: "tag", name: "Tags", type: "tag", options: toOptions(tagCounts) },
    { id: "size", name: "Tamanho", type: "size", options: toOptions(sizeCounts) },
  ];
}
