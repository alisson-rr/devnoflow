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

O smoke test verifica 14 páginas, imagens, 30 entradas únicas no catálogo, as seis telas principais da FixWear, a capa Medbrá e a remoção pública do Flow Life. Algumas interfaces usam dados fictícios de apresentação, identificados nas páginas.

## Estrutura

- `components/Portfolio.tsx`: home, navegação e componentes compartilhados.
- `components/ProjetoLayout.tsx`: estrutura dos casos.
- `components/ProjetosPage.tsx`: catálogo.
- `app/projetos/`: páginas dos projetos.
- `public/assets/`: imagens do site.
- `scripts/check-preview.mjs`: verificação HTTP sem dependências adicionais.

## Publicação

O projeto existente na Vercel acompanha a branch `main`. A configuração de build está em `vercel.json`.
