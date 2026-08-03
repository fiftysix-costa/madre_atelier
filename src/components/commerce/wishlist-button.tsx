"use client";

import { useWishlist } from "@/hooks/use-wishlist";
import { HeartIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

interface WishlistButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

export function WishlistButton({
  productId,
  productName,
  className,
}: WishlistButtonProps) {
  const { has, toggle } = useWishlist();
  const saved = has(productId);

  return (
    <button
      type="button"
      onClick={() => toggle(productId)}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remover ${productName} da lista de desejos`
          : `Adicionar ${productName} à lista de desejos`
      }
      className={cn(
        "p-2 text-ink transition-colors hover:text-accent",
        className,
      )}
    >
      <HeartIcon filled={saved} className="size-5" />
    </button>
  );
}
