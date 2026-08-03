"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

interface SearchBarProps {
  onSubmitted?: () => void;
  autoFocus?: boolean;
  className?: string;
}

export function SearchBar({
  onSubmitted,
  autoFocus = false,
  className,
}: SearchBarProps) {
  const router = useRouter();
  const [term, setTerm] = useState("");

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const query = term.trim();
        if (!query) return;
        router.push(`/busca?q=${encodeURIComponent(query)}`);
        onSubmitted?.();
      }}
      className={cn("flex items-center gap-3 border-b border-ink/20", className)}
    >
      <SearchIcon className="size-4 shrink-0 text-ink-muted" />
      <input
        type="search"
        name="q"
        value={term}
        autoFocus={autoFocus}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Buscar peças"
        aria-label="Buscar peças"
        className="w-full bg-transparent py-2.5 text-sm font-light placeholder:text-ink-subtle focus:outline-none"
      />
      <button type="submit" className="label-editorial text-[0.625rem] text-ink-muted transition-colors hover:text-ink">
        Buscar
      </button>
    </form>
  );
}
