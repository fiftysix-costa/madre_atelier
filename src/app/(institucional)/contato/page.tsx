import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com a ${siteConfig.name} por e-mail ou Instagram.`,
  alternates: { canonical: "/contato" },
};

const channels = [
  {
    label: "E-mail",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    label: "Instagram",
    value: "@madre.atelier",
    href: siteConfig.social.instagram,
  },
];

export default function ContatoPage() {
  return (
    <PageShell
      title="Contato"
      intro="Dúvidas sobre uma peça, prazos ou o serviço sob medida? Fale com o ateliê por um destes canais."
      crumbs={[{ label: "Início", href: "/" }, { label: "Contato" }]}
    >
      <dl className="flex flex-col divide-y divide-line border-y border-line">
        {channels.map((channel) => (
          <div
            key={channel.label}
            className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <dt className="label-editorial text-[0.625rem] text-ink-muted">
              {channel.label}
            </dt>
            <dd>
              <a
                href={channel.href}
                className="text-xs font-light text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {channel.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
