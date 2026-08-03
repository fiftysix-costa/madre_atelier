"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { ArrowIcon } from "@/components/ui/icons";

interface CarouselProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/** Scroll-snap track — native scrolling on touch, arrow controls on desktop. */
export function Carousel({ label, children, className }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollBy(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <div className={cn("relative", className)}>
      <ul
        ref={trackRef}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] md:gap-9 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      <div className="mt-6 hidden justify-end gap-2 md:flex">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Anterior"
          className="border border-ink/20 p-2.5 text-ink transition-colors hover:border-ink"
        >
          <ArrowIcon className="size-4 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Próximo"
          className="border border-ink/20 p-2.5 text-ink transition-colors hover:border-ink"
        >
          <ArrowIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
