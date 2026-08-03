# Madre Atelier

Loja virtual da Madre Atelier. Next.js 16 (App Router) + TypeScript + Tailwind v4.

## Rodando

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Arquitetura

A camada visual não conhece a plataforma de e-commerce. Três camadas:

```
components/  →  lib/commerce/types.ts  →  lib/commerce/providers/
   UI              domínio próprio          mock | nuvemshop
```

Todo acesso a catálogo passa por `getCommerce()` (`src/lib/commerce/index.ts`), que
resolve o provider pela variável `COMMERCE_PROVIDER`. Nenhum componente importa um
provider diretamente.

**Trocar de plataforma** (VTEX, Shopify, Tray…): criar `src/lib/commerce/providers/<nome>/`
implementando a interface `CommerceProvider` (`src/lib/commerce/provider.ts`), registrar
no mapa em `index.ts` e mudar a env. Nada mais muda.

### Ligando a Nuvemshop

Preencher no `.env.local` e trocar o provider:

```
COMMERCE_PROVIDER=nuvemshop
NUVEMSHOP_STORE_ID=...
NUVEMSHOP_ACCESS_TOKEN=...
NUVEMSHOP_USER_AGENT=Madre Atelier (contato@...)
```

## Onde mexer

| Para mudar | Arquivo |
|---|---|
| Blocos, ordem e textos da home | `src/lib/content/home.ts` |
| Textos de prazos, trocas e sob medida | `src/lib/content/policies.ts` |
| E-mail, WhatsApp, Instagram, parcelamento | `src/config/site.ts` |
| Menu do header e colunas do rodapé | `src/config/navigation.ts` |
| Cores, tipografia e espaçamentos | `src/app/globals.css` |
| Produtos de demonstração | `src/lib/commerce/providers/mock/fixtures.ts` |

A home é montada a partir de dados: `src/app/page.tsx` percorre `homeBlocks` e mapeia
cada bloco para um componente. Nenhum texto ou imagem está fixo em JSX.

## Imagens

As fotos em `public/images/products/` e três das de `public/images/editorial/` são
placeholders gerados. Substituir os arquivos mantendo os nomes é suficiente — os
caminhos vêm dos dados, não do código.

## Newsletter

`src/lib/newsletter.ts` é o único ponto de integração. Sem `NEWSLETTER_ENDPOINT`
configurado, a inscrição é registrada no log do servidor e não é enviada a lugar nenhum.
