"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { MenuIcon } from "@/components/ui/icons";
import { headerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { homeBlocks } from "@/lib/content/home";
import { cn } from "@/lib/utils/cn";
import { SearchBar } from "./search-bar";
import { Wordmark } from "./wordmark";

/** Contrast the header needs while transparent over the home banner. */
const HERO_TONE =
  homeBlocks.find((block) => block.type === "banner")?.headerLogo ?? "dark";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Only the home page opens with a full-bleed banner behind the header.
  const overHero = pathname === "/";

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  const transparent = overHero && !scrolled;
  // Over the banner the header borrows the banner's contrast; once it turns
  // solid it always sits on paper.
  const tone = transparent ? HERO_TONE : "dark";
  const onTone = tone === "light" ? "text-paper" : "text-ink";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          transparent
            ? "bg-transparent"
            : "border-b border-line bg-paper/95 backdrop-blur-sm",
        )}
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-10 lg:px-18">
          <Link href="/" aria-label={`${siteConfig.name} — página inicial`}>
            <Wordmark variant={tone} priority className="h-4 md:h-5" />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-9 md:flex"
          >
            {headerNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "label-editorial text-[0.625rem] transition-opacity hover:opacity-60",
                  onTone,
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* accountNav — área do cliente desativada. Para reativar,
                descomentar o export em config/navigation.ts e este bloco:
            <Link
              href={accountNav.href}
              className={cn(
                "label-editorial flex items-center gap-2 text-[0.625rem] transition-opacity hover:opacity-60",
                onTone,
              )}
            >
              {accountNav.label}
              <UserIcon className="size-4" />
            </Link>
            */}
          </nav>

          <div className="flex items-center gap-4 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              className={onTone}
            >
              <MenuIcon className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <Dialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Menu"
        variant="drawer"
      >
        <SearchBar onSubmitted={() => setMenuOpen(false)} className="mb-8" />

        <nav aria-label="Navegação principal">
          <ul className="flex flex-col gap-5">
            {/* accountNav sai daqui junto — reativar como [...headerNav, accountNav] */}
            {headerNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="label-editorial text-xs text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Dialog>
    </>
  );
}
