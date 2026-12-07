# Alisson Rosa — Portfólio

Portfólio em Next.js para apresentar projetos Full Stack, integrações, automações e parcerias técnicas com agências. Textos em primeira pessoa e contato direto.

## Desenvolvimento

```sh
npm ci
npm run dev
```

## Verificação

```sh
npm run build
npm run start -- --hostname 127.0.0.1 --port 3087
npm run check:preview
```

Para verificar outro endereço, use `npm run check:preview -- https://seu-dominio`.

O teste verifica as rotas existentes, os três idiomas, o catálogo, as galerias dos projetos, a busca e as tags do blog, seus metadados, o RSS e o sitemap. Algumas interfaces usam dados fictícios de apresentação, identificados nas páginas.

## Estrutura

- `components/PortfolioHome.tsx` e `components/Portfolio.tsx`: home, navegação e componentes compartilhados.
- `components/ProjetoLayout.tsx`: estrutura dos casos.
- `components/ProjetosPage.tsx`: catálogo.
- `app/(pt)/projetos/` e `app/(international)/`: rotas do portfólio por idioma.
- `content/blog/` e `lib/blog.ts`: textos em Markdown e metadados dos artigos.
- `public/assets/`: imagens do site.
- `scripts/check-preview.mjs`: verificação HTTP sem dependências adicionais.

## Publicação

O projeto existente na Vercel acompanha a branch `main`. A configuração de build está em `vercel.json`.
