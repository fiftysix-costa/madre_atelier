import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";

const sections = [
  { label: "Pedidos", href: "/minha-conta/pedidos" },
  { label: "Meus dados", href: "/minha-conta/dados" },
  { label: "Lista de desejos", href: "/favoritos" },
];

export default function MinhaContaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageShell
      title="Minha conta"
      crumbs={[{ label: "Início", href: "/" }, { label: "Minha conta" }]}
    >
      <div className="grid gap-12 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <nav aria-label="Seções da conta">
          <ul className="flex flex-col gap-3">
            {sections.map((section) => (
              <li key={section.href}>
                <Link
                  href={section.href}
                  className="label-editorial text-[0.625rem] text-ink-muted transition-colors hover:text-ink"
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>{children}</div>
      </div>
    </PageShell>
  );
}
