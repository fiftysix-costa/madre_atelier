import type { Money } from "@/lib/commerce/types";
import { cn } from "@/lib/utils/cn";
import { formatMoney } from "@/lib/utils/format";

interface PriceTagProps {
  price: Money;
  compareAtPrice?: Money | null;
  className?: string;
}

export function PriceTag({ price, compareAtPrice, className }: PriceTagProps) {
  const discounted =
    compareAtPrice != null && compareAtPrice.amount > price.amount;

  return (
    <p className={cn("flex items-baseline gap-2 text-xs font-light", className)}>
      {discounted ? (
        <span className="text-ink-subtle line-through">
          {formatMoney(compareAtPrice)}
        </span>
      ) : null}
      <span className={cn(discounted ? "text-ink" : "text-ink-muted")}>
        {formatMoney(price)}
      </span>
    </p>
  );
}
