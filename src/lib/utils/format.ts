import type { Money } from "@/lib/commerce/types";

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: money.currency,
  }).format(money.amount);
}

export function formatInstallments(money: Money, installments: number): string {
  return `${installments}x de ${formatMoney({
    ...money,
    amount: money.amount / installments,
  })}`;
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
