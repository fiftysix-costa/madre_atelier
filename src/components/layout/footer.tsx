import Link from "next/link";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { InstagramIcon } from "@/components/ui/icons";
import { footerColumns } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Wordmark } from "./wordmark";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-editorial grid gap-14 py-16 md:py-20 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20">
        <div className="flex flex-col gap-10">
          <Link href="/" aria-label={`${siteConfig.name} — página inicial`}>
            <Wordmark variant="dark" className="h-6" />
          </Link>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            {footerColumns.map((group, groupIndex) => (
              <div
                key={groupIndex}
                className="flex flex-col gap-9"
              >
                {group.map((column) => (
                  <nav key={column.title} aria-label={column.title}>
                    <h2 className="heading-editorial mb-3 text-sm">
                      {column.title}
                    </h2>
                    <ul className="flex flex-col gap-1.5">
                      {column.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="text-xs font-light text-ink-muted transition-colors hover:text-ink"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>
            ))}
          </div>

          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label={`${siteConfig.name} no Instagram`}
            className="w-fit border border-ink/20 p-2.5 text-ink transition-colors hover:border-ink"
          >
            <InstagramIcon className="size-4" />
          </a>
        </div>

        <NewsletterForm />
      </div>

      <div className="border-t border-line">
        <div className="container-editorial flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.625rem] font-light tracking-[0.14em] text-ink-subtle uppercase">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-[0.625rem] font-light tracking-[0.14em] text-ink-subtle uppercase transition-colors hover:text-ink"
          >
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
