export interface NavLink {
  label: string;
  href: string;
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export const headerNav: NavLink[] = [
  { label: "Prazos", href: "/prazos" },
  { label: "Contato", href: "/contato" },
  { label: "Sobre", href: "/sobre" },
  { label: "Shop now", href: "/produtos" },
];

/**
 * Área do cliente desativada por ora — com o checkout na Nuvemshop, o login
 * pertence a ela. Para reativar: descomentar aqui e as duas marcações
 * `accountNav` em components/layout/header.tsx.
 */
// export const accountNav: NavLink = { label: "Login", href: "/login" };

/**
 * The reference layout shows these two column groups side by side.
 * Remove one entry to collapse the footer to a single group.
 */
export const footerColumns: NavColumn[][] = [
  [
    {
      title: "Contato",
      links: [{ label: "Sobre nós", href: "/sobre" }],
    },
    {
      title: "Informações",
      links: [
        { label: "Prazos", href: "/prazos" },
        { label: "Trocas e Devoluções", href: "/trocas-e-devolucoes" },
        { label: "Pedidos", href: "/minha-conta/pedidos" },
      ],
    },
  ],
  [
    {
      title: "Contato",
      links: [{ label: "Sobre nós", href: "/sobre" }],
    },
    {
      title: "Informações",
      links: [
        { label: "Prazos", href: "/prazos" },
        { label: "Trocas e Devoluções", href: "/trocas-e-devolucoes" },
        { label: "Pedidos", href: "/minha-conta/pedidos" },
      ],
    },
  ],
];
