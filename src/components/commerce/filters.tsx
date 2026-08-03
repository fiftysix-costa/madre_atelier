"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Facet } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";

interface FiltersProps {
  facets: Facet[];
  className?: string;
}

/** Filter state lives in the URL, so results stay shareable and cacheable. */
export function Filters({ facets, className }: FiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selected = (facetId: string) =>
    searchParams.getAll(facetId).filter(Boolean);

  function toggle(facetId: string, value: string) {
    const params = new URLSearchParams(searchParams);
    const current = params.getAll(facetId);
    params.delete(facetId);

    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    for (const item of next) params.append(facetId, item);
    params.delete("page");

    router.push(`${pathname}?${params}`, { scroll: false });
  }

  const active = facets.some((facet) => selected(facet.id).length > 0);

  return (
    <div className={cn("flex flex-col gap-10", className)}>
      {facets
        .filter((facet) => facet.options.length > 0)
        .map((facet) => (
          <fieldset key={facet.id}>
            <legend className="label-editorial mb-4 text-[0.625rem] text-ink">
              {facet.name}
            </legend>
            <ul className="flex flex-col gap-2.5">
              {facet.options.map((option) => {
                const checked = selected(facet.id).includes(option.value);
                return (
                  <li key={option.value}>
                    <label className="flex cursor-pointer items-center gap-3 text-xs font-light text-ink-muted transition-colors hover:text-ink">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(facet.id, option.value)}
                        className="size-3.5 accent-ink"
                      />
                      <span className={cn(checked && "text-ink")}>
                        {option.label}
                      </span>
                      <span className="text-ink-subtle">({option.count})</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}

      {active ? (
        <button
          type="button"
          onClick={() => router.push(pathname, { scroll: false })}
          className="label-editorial self-start text-[0.625rem] text-ink underline underline-offset-4"
        >
          Limpar filtros
        </button>
      ) : null}
    </div>
  );
}
