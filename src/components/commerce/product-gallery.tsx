"use client";

import Image from "next/image";
import { useState } from "react";
import type { MediaImage } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";

interface ProductGalleryProps {
  images: MediaImage[];
  className?: string;
}

export function ProductGallery({ images, className }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  if (!active) {
    return <div className={cn("aspect-4/5 w-full bg-paper-alt", className)} />;
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Image
        key={active.url}
        src={active.url}
        alt={active.alt}
        width={active.width}
        height={active.height}
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="aspect-4/5 w-full bg-paper-alt object-cover"
      />

      {images.length > 1 ? (
        <ul className="flex gap-3">
          {images.map((image, index) => (
            <li key={image.url}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver imagem ${index + 1} de ${images.length}`}
                aria-current={index === activeIndex}
                className={cn(
                  "block w-16 overflow-hidden border transition-colors",
                  index === activeIndex ? "border-ink" : "border-transparent",
                )}
              >
                <Image
                  src={image.url}
                  alt=""
                  width={image.width}
                  height={image.height}
                  sizes="64px"
                  className="aspect-4/5 w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
