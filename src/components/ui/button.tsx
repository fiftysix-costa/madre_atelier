import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant = "solid" | "outline" | "quiet";
export type ButtonSize = "sm" | "md";

const base =
  "inline-flex items-center justify-center label-editorial transition-colors duration-300 disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  solid: "bg-ink text-paper hover:bg-ink/85",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  quiet: "text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "text-[0.625rem] px-6 py-2.5",
  md: "text-[0.6875rem] px-9 py-3.5",
};

function classes(variant: ButtonVariant, size: ButtonSize, className?: string) {
  const sizing = variant === "quiet" ? "text-[0.625rem]" : sizes[size];
  return cn(base, variants[variant], sizing, className);
}

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button({
  variant = "solid",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={classes(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children">;

export function ButtonLink({
  variant = "solid",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={classes(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
