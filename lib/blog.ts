import { readFileSync } from "node:fs";
import { join } from "node:path";

export const blogDescription =
  "Guias de Alisson Rosa sobre automação com IA, sistemas sob medida e painéis administrativos para empresas.";

export const blogFeedPath = "/blog/rss.xml";
export const blogCoverSize = { width: 1200, height: 630 };

const posts = [
  {
    slug: "automacao-com-ia-no-whatsapp",
    title: "Automação com IA no WhatsApp: o que dá pra automatizar sem virar bot de menu",
    summary: "Veja como triagem, respostas e agendamentos podem funcionar por mensagem livre e quando encaminhar a conversa para uma pessoa.",
    date: "2026-12-07",
    coverAlt: "Celular com uma conversa em andamento e balões de mensagem que representam cliente e atendimento.",
    tags: ["Automação", "IA", "WhatsApp"],
  },
  {
    slug: "sistema-sob-medida-ou-planilha",
    title: "Sistema sob medida ou planilha? Quando vale a pena um sistema próprio",
    summary: "Compare custo, trabalho manual, acesso e rastreabilidade antes de decidir se sua empresa precisa sair da planilha.",
    date: "2026-12-07",
    coverAlt: "Uma planilha com linhas e colunas ao lado de um cadastro estruturado em um sistema.",
    tags: ["Planilhas", "Sistemas sob medida"],
  },
  {
    slug: "painel-administrativo-economia-de-tempo",
    title: "Como um painel administrativo economiza horas por semana numa empresa",
    summary: "Descubra quais tarefas um painel administrativo ajuda a reduzir e como medir a economia de tempo com a rotina da sua empresa.",
    date: "2026-12-07",
    coverAlt: "Painel administrativo ilustrado com gráfico de barras, lista de pendências e indicadores.",
    tags: ["Dashboards", "Sistemas sob medida"],
  },
];

export function getPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getPostBody(slug: string) {
  return readFileSync(join(process.cwd(), "content", "blog", `${slug}.md`), "utf8");
}

export function postCover(slug: string) {
  return `/assets/blog/${slug}.webp`;
}

export function postDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
