import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const blogDescription =
  "Guias práticos de Alisson Rosa para testar automações no WhatsApp, avaliar planilhas e organizar o trabalho da equipe.";

export const blogFeedPath = "/blog/rss.xml";

const posts = [
  {
    slug: "automacao-com-ia-no-whatsapp",
    title: "A IA confirmou pelo WhatsApp. E na agenda?",
    summary:
      "Teste uma remarcação, uma vaga que sumiu e uma mensagem repetida antes de confiar sua agenda à automação.",
    date: "2026-12-07",
    updated: "2026-12-16",
    tags: ["WhatsApp", "Automação", "IA"],
  },
  {
    slug: "sistema-sob-medida-ou-planilha",
    title: "Quando vale trocar a planilha por um sistema?",
    summary:
      "Um pedido caiu de 40 para 35 peças. Siga a mudança até a cobrança e descubra onde a informação se perde.",
    date: "2026-12-07",
    updated: "2026-12-16",
    tags: ["Planilhas", "Sistemas sob medida"],
  },
  {
    slug: "painel-administrativo-economia-de-tempo",
    title: "87 propostas abertas. Para quem ligar primeiro?",
    summary:
      "Monte um painel que mostre os retornos de hoje e meça quanto tempo a equipe leva para agir.",
    date: "2026-12-07",
    updated: "2026-12-16",
    tags: ["Vendas", "Dashboards", "Sistemas sob medida"],
  },
];

export function getPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPreviewPosts() {
  const slug = "primeira-versao-de-um-aplicativo-sob-medida";
  if (process.env.NODE_ENV !== "development" || !existsSync(join(process.cwd(), "content", "blog", slug + ".md"))) {
    return getPosts();
  }
  return [
    {
      slug,
      title: "O que entra na primeira versão de um aplicativo sob medida?",
      summary:
        "Como escolher um fluxo principal, tratar as exceções e definir o que precisa funcionar para testar a primeira versão.",
      date: null,
      updated: undefined,
      tags: ["Aplicativos", "Sistemas sob medida"],
    },
    ...getPosts(),
  ];
}

export function getPost(slug: string) {
  return getPreviewPosts().find((post) => post.slug === slug);
}

export function getPostBody(slug: string) {
  return readFileSync(join(process.cwd(), "content", "blog", `${slug}.md`), "utf8");
}

export function readingTime(body: string) {
  const words = body.split(/\s+/).filter((word) => /[\wÀ-ÿ]/.test(word)).length;
  return Math.max(1, Math.ceil(words / 200)) + " min de leitura";
}

export function postDate(date: string, short = false) {
  const format = new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: short ? "short" : "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return short
    ? format.format(new Date(date)).replaceAll(" de ", " ").replace(".", "")
    : format.format(new Date(date));
}
