"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";
import { WishlistButton } from "./wishlist-button";

const STORE_URL = process.env.NEXT_PUBLIC_STORE_URL ?? "";

export function ProductPurchase({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const variant =
    product.variants.find((item) => item.id === variantId) ?? null;
  const unavailable = variant == null || !variant.inventory.available;

  return (
    <div className="flex flex-col gap-8">
      {product.options.map((option) => (
        <fieldset key={option.id}>
          <legend className="label-editorial mb-4 text-[0.625rem] text-ink-muted">
            {option.name}
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const target = product.variants.find((item) =>
                item.optionValueIds.includes(value.id),
              );
              const selected = target?.id === variantId;
              const available = target?.inventory.available ?? false;

              return (
                <button
                  key={value.id}
                  type="button"
                  disabled={!available}
                  aria-pressed={selected}
                  onClick={() => target && setVariantId(target.id)}
                  className={cn(
                    "label-editorial min-w-12 border px-3 py-2 text-[0.625rem] transition-colors",
                    selected
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 text-ink hover:border-ink",
                    !available && "cursor-not-allowed opacity-35 line-through",
                  )}
                >
                  {value.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="flex items-start gap-3">
        {/*
         * Nuvemshop has no headless cart: the only way in is a POST to
         * /comprar/, one item per navigation. So the storefront hands the
         * customer over at the moment of purchase rather than holding a cart.
         */}
        <form
          method="post"
          action={`${STORE_URL}/comprar/`}
          className="flex-1"
        >
          <input type="hidden" name="add_to_cart" value={product.id} />
          <input type="hidden" name="variant_id" value={variantId} />
          <input type="hidden" name="quantity" value="1" />

          <Button type="submit" variant="solid" disabled={unavailable} className="w-full">
            {unavailable ? "Indisponível" : "Comprar agora"}
          </Button>

          <p className="mt-3 text-[0.6875rem] leading-relaxed font-light text-ink-subtle">
            Você será levado ao nosso checkout seguro para concluir a compra.
          </p>
        </form>

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="border border-ink/20 transition-colors hover:border-ink"
        />
      </div>
    </div>
  );
}
