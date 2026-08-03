import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";

export type LogoVariant = "dark" | "light";

const LOGOS: Record<LogoVariant, string> = {
  dark: "/brand/logo-horizontal-preto.png",
  light: "/brand/logo-horizontal-branco.png",
};

/** Intrinsic size of both files — they share the same artboard. */
const INTRINSIC = { width: 1080, height: 132 };

interface WordmarkProps {
  /** Pick the variant that contrasts with whatever sits behind the logo. */
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
}

export function Wordmark({
  variant = "dark",
  className,
  priority = false,
}: WordmarkProps) {
  return (
    <Image
      src={LOGOS[variant]}
      alt={siteConfig.name}
      width={INTRINSIC.width}
      height={INTRINSIC.height}
      priority={priority}
      sizes="(min-width: 768px) 260px, 200px"
      className={cn("w-auto", className)}
    />
  );
}
