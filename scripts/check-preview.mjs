import assert from "node:assert/strict";

const base = process.argv[2] || "http://127.0.0.1:3087";
const pages = {
  "/": "Desenvolvedor Full Stack e automações com IA",
  "/projetos": "Avance Kids",
  "/projetos/fixwear": "FixWear",
  "/projetos/medbra": "Medbrá",
  "/projetos/avance-kids": "Avance Kids",
  "/projetos/flowup": "FlowUp",
  "/projetos/licitai": "LicitAI",
  "/projetos/iconico": "ICÔNICO",
  "/projetos/embrapa": "Embrapa",
  "/projetos/artbe": "Artbe",
  "/projetos/vistorias-imobiliarias": "RiosVist",
  "/projetos/agenda-magnetica": "Agenda Magnética",
  "/projetos/gestao-esportiva": "gestão esportiva",
  "/projetos/automacao-whatsapp": "WhatsApp",
};
const retiredArtwork = [
  "AvanceKids/capa-artistica-v1.png",
  ...["agenda-magnetica.svg", "artbe.png", "embrapa.svg", "flowup.svg", "iconico.svg", "licitai.svg", "medbra-art.png", "riosvist.svg"].map((name) => `covers/${name}`),
  ...["automacao-com-ia-no-whatsapp", "painel-administrativo-economia-de-tempo", "sistema-sob-medida-ou-planilha"].map((slug) => `blog/${slug}.webp`),
];
const placeholderPattern = /\[(?:ADICIONAR (?:RESULTADO|ESCOPO DO PROJETO)|ADD (?:MEASURED RESULT|PROJECT SCOPE)|AÑADIR (?:RESULTADO MEDIDO|ALCANCE DEL PROYECTO))\]/i;
const caseSlugs = Object.keys(pages).filter((route) => route.startsWith("/projetos/")).map((route) => route.split("/").at(-1));
for (const [route, expected] of Object.entries(pages)) {
  const response = await fetch(base + route);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert(html.includes(expected), `${route}: conteúdo principal`);
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `${route}: h1 único`,
  );
  assert(
    html.includes('id="conteudo"'),
    `${route}: destino do link de pular conteúdo`,
  );
  assert(
    !html.includes("\uFFFD"),
    `${route}: sem texto com codificação quebrada`,
  );
  console.log(`OK ${route}`);
}
const imageAssets = [
  "portfolio/artbe.webp",
  "AvanceKids/mobile-criancas-foto-v2.webp",
  "AvanceKids/mobile-plano-apresentacao-v2.webp",
  "AvanceKids/mobile-cadastro-crianca-v2.webp",
  "AvanceKids/mobile-perguntas-iniciais-v2.webp",
  "AvanceKids/mobile-triagem-comunicacao-v2.webp",
  "Fixwear/app-atual/01-inicio-cliente.png",
  "Fixwear/app-atual/04-montagem-peca.png",
  "Fixwear/app-atual/07-acompanhamento-pedido.png",
  "Fixwear/app-atual/08-painel-costureiro.png",
  "Fixwear/app-atual/09-agenda-costureiro.png",
  "Fixwear/app-atual/10-financeiro-costureiro.png",
  "portfolio/southsea.webp",
];
for (const asset of imageAssets) {
  const response = await fetch(base + "/assets/" + asset);
  assert.equal(response.status, 200, asset);
  assert(response.headers.get("content-type")?.startsWith("image/"), asset);
  console.log(`OK imagem ${asset}`);
}
for (const asset of [
  "FlowUp/flowUp2.png",
  "FlowUp/flowUp3.png",
  "Embrapa/embrapa3.png",
  "AgendaM/1.png",
  "AgendaM/2.png",
  ...retiredArtwork,
]) {
  const response = await fetch(base + "/assets/" + asset);
  assert.equal(
    response.status,
    404,
    `Print retirado da pasta pública: ${asset}`,
  );
}
const home = await (await fetch(base + "/")).text();
const catalog = await (await fetch(base + "/projetos")).text();
const homeProjects = ["avance-kids", "fixwear", "flowup", "agenda-magnetica", "nexo-erp", "abrint"];
const catalogOnlyProjects = { licitai: "LicitAI", riosvist: "RiosVist", embrapa: "Embrapa" };
const catalogProjects = [...homeProjects, ...Object.keys(catalogOnlyProjects)];
const projectLabels = {
  "pt-BR": { solves: "O que resolve", scope: "Escopo" },
  en: { solves: "What it solves", scope: "Scope" },
  es: { solves: "Qué resuelve", scope: "Alcance" },
};

function projectCards(html) {
  return [...html.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map(([, id, content]) => ({ id, content }));
}

function assertProjectFacts(html, expected, language, url) {
  const cards = projectCards(html);
  assert.deepEqual(
    cards.filter(({ content }) => content.includes('class="project-facts"')).map(({ id }) => id).sort(),
    [...expected].sort(),
    `${url}: projetos em destaque`,
  );
  assert.doesNotMatch(html, /<dt(?:\s[^>]*)?>\s*(?:Status|Estado|Situação)\s*<\/dt>/iu, `${url}: sem rótulo de situação comercial`);
  for (const id of expected) {
    const card = cards.find((entry) => entry.id === id)?.content ?? "";
    const facts = card.match(/<dl class="project-facts">([\s\S]*?)<\/dl>/)?.[1] ?? "";
    const label = id === "abrint" ? projectLabels[language].scope : projectLabels[language].solves;
    assert.deepEqual([...facts.matchAll(/<dt>([^<]+)<\/dt>/g)].map(([, text]) => text), [label], `${url}: rótulo de ${id}`);
    assert.equal((facts.match(/<dd(?:\s|>)/g) || []).length, 1, `${url}: uma descrição para ${id}`);
  }
}

for (const asset of ["04-montagem-peca.png", "08-painel-costureiro.png", "mobile-triagem-comunicacao-v2.webp", "mobile-plano-apresentacao-v2.webp"]) {
  assert(home.includes(asset), `${asset}: tela do aplicativo na home`);
}
assert(!home.includes("atual-home.webp"), "landing antiga da FixWear fora da home");
assert(home.includes("Telas com dados de demonstração") && catalog.includes("Telas com dados de demonstração"), "legenda de demonstração");

const approvedPortuguese = {
  "avance-kids": "triagem inteligente e plano de ensino por idade funcional, para famílias de crianças neurodivergentes.",
  licitai: "painel de gestão de usuários, planos e assinantes, com assistentes de IA para área jurídica e licitações (Lei 14.133).",
  riosvist: "gestão completa de vistorias imobiliárias, com divergências, fotos, relatórios e controle de equipe.",
  flowup: "CRM próprio com formulários por etapas, funil e atendimento no WhatsApp.",
  "agenda-magnetica": "IA de atendimento no WhatsApp que agenda, remarca e cancela, com memória do cliente, sem bot de menu.",
  "nexo-erp": "vendas, estoque, emissão fiscal e financeiro no mesmo sistema.",
  fixwear: "marketplace de costura, do pedido ao painel da costureira.",
  embrapa: "formulários por etapas e indicadores socioambientais.",
  abrint: "plataforma, aplicativo e backoffice do Abrint Global Congress, para 270 expositores, 30 mil visitantes e mais de 80h de conteúdo.",
};
for (const [url, html] of [["/", home], ["/projetos", catalog]]) {
  const cards = projectCards(html);
  for (const slug of url === "/" ? homeProjects : catalogProjects) {
    const card = cards.find(({ id }) => id === slug)?.content ?? "";
    assert(card.includes(`<dd>${approvedPortuguese[slug]}</dd>`), `${url}: texto aprovado de ${slug}`);
    if (["flowup", "agenda-magnetica", "nexo-erp", "embrapa"].includes(slug)) assert(!card.includes("<img"), `${url}: card de ${slug} apenas com texto`);
  }
}
assert.equal(
  (catalog.match(/class="project-card"/g) || []).length,
  10,
  "10 cards menores no catálogo",
);
const titles = [...catalog.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
  m[1].replace(/<[^>]*>/g, "").trim(),
);
assert.equal(titles.length, 32, "32 entradas representadas");
assert.equal(new Set(titles).size, titles.length, "catálogo sem duplicatas");
assert(
  (home.match(/href="\/projetos"/g) || []).length >= 2,
  "catálogo na navegação e chamada da home",
);
console.log(
  `OK: ${Object.keys(pages).length} rotas existentes, ${imageAssets.length} capturas, 32 entradas e textos aprovados na home e no catálogo.`,
);

const avance = await (await fetch(base + "/projetos/avance-kids")).text();
assert.equal((avance.match(/class="phone-preview"/g) || []).length, 5, "5 telas completas do app no case");
assert(avance.includes("Telas com dados de demonstração"), "legenda das telas do Avance Kids");
for (const html of [home, catalog, avance]) {
  assert(!html.includes("ClinicFlow"), "nome correto da Agenda Magnética");
}
const artbe = await (await fetch(base + "/projetos/artbe")).text();
assert(artbe.includes("artbe.webp") && catalog.includes("artbe.webp"), "captura da loja Artbe");
console.log("OK: captura Artbe e 5 telas do Avance Kids preservadas.");

for (const html of [home, catalog]) {
  assert(!/flowlife|flow life/i.test(html), "FlowLife fora da apresentação pública");
  assert(!html.includes("Em foco também"), "chamada artificial Avance removida");
}
assert.equal((await fetch(base + "/projetos/flowlife")).status,404,"case FlowLife fora do público");
const fixwear = await (await fetch(base + "/projetos/fixwear")).text();
assert.equal((fixwear.match(/class="phone-preview"/g)||[]).length,6,"seis telas principais FixWear");
assert(!fixwear.includes("atual-login.webp")&&!fixwear.includes("atual-perfis.webp"),"galeria antiga FixWear substituída");
assert(fixwear.includes("O problema")&&fixwear.includes("A solução no produto"),"texto concreto do case FixWear");
assert(fixwear.includes("Desenvolvi sozinho todo o aplicativo da FixWear, incluindo a interface e a lógica que conecta os clientes aos profissionais da costura."), "autoria da aplicação FixWear");
assert(fixwear.includes("Telas com dados de demonstração"), "legenda das telas FixWear");
console.log("OK: seis telas FixWear com legenda de demonstração.");

const official = "https://devnoflow.vercel.app";
const canonicalUrl = (path) => official + (path === "/" ? "" : path);
const regionalRoutes = [["pt-BR", "/", "/projetos"], ["en", "/en", "/en/projects"], ["es", "/es", "/es/proyectos"]];
const localizedCases = regionalRoutes.map(([lang, , index]) => caseSlugs.map((slug) => ({
  lang, url: `${index}/${lang !== "pt-BR" && slug === "vistorias-imobiliarias" ? "riosvist" : slug}`,
})));
for (const [localeIndex, [language, localHome, projectIndex]] of regionalRoutes.entries()) {
  const routes = [{ lang: language, url: localHome }, { lang: language, url: projectIndex }, ...localizedCases[localeIndex]];
  for (const [pageIndex, { lang, url }] of routes.entries()) {
    const response = await fetch(base + url);
    const html = await response.text();
    assert.equal(response.status, 200, url);
    assert(html.includes(`<html lang="${lang}"`), `${url}: idioma do documento`);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${url}: h1 único`);
    assert(html.includes(`rel="canonical" href="${canonicalUrl(url)}"`), `${url}: canonical`);
    assert(html.includes('property="og:locale"'), `${url}: idioma para compartilhamento`);
    for (const [i, [alternateLang, alternateHome, alternateIndex]] of regionalRoutes.entries()) {
      const path = pageIndex === 0 ? alternateHome : pageIndex === 1 ? alternateIndex : localizedCases[i][pageIndex - 2].url;
      assert(html.toLowerCase().includes(`hreflang="${alternateLang.toLowerCase()}" href="${canonicalUrl(path)}"`), `${url}: alternativa ${alternateLang}`);
    }
    assert(!/vibe code|bubble|flutterflow/i.test(html), `${url}: posicionamento`);
    assert(!/github\.com\/alisson-rr/i.test(html), `${url}: sem link do GitHub`);
    assert(!placeholderPattern.test(html), `${url}: sem placeholders de resultado ou escopo`);
    for (const asset of retiredArtwork) assert(!html.includes(asset), `${url}: arte retirada ${asset}`);
    if (pageIndex === 0) {
      for (const anchor of ["projetos", "servicos", "sobre", "parcerias", "contato"]) assert(html.includes(`id="${anchor}"`), `${url}: ${anchor}`);
      assert(html.includes('name="email"') && html.includes('name="message"'), `${url}: formulário`);
      assert.deepEqual(projectCards(html).map(({ id }) => id).sort(), [...homeProjects].sort(), `${url}: exatamente os seis cards aprovados`);
      assertProjectFacts(html, homeProjects, lang, url);
      for (const project of Object.values(catalogOnlyProjects)) assert(!html.includes(project), `${url}: ${project} fora da home`);
      for (const reviewer of ["Leonardo Canalli", "Patrick Felipe Catricala"]) assert(html.includes(reviewer), `${url}: avaliação de ${reviewer}`);
      const workana = html.match(/<ul[^>]+workana-reviews[^>]*>([\s\S]+?)<\/ul>/)?.[1] ?? "";
      assert.equal((workana.match(/5(?:<!--[^>]*-->)*\/5/g) || []).length, 2, `${url}: duas avaliações de 5/5`);
    }
    if (pageIndex === 1) assertProjectFacts(html, catalogProjects, lang, url);
  }
}
assert.equal((await fetch(base + "/en/proyectos")).status, 404, "rota espanhola fora do locale inglês");
console.log("OK: 3 homepages, 3 catálogos e 36 cases, com idioma e metadados por URL.");

const posts = ["automacao-com-ia-no-whatsapp", "sistema-sob-medida-ou-planilha", "painel-administrativo-economia-de-tempo"];
const blog = await (await fetch(base + "/blog")).text();
assert(blog.includes('type="application/rss+xml"') && blog.includes("/blog/rss.xml"), "descoberta do RSS");
assert(!/<img\b|property="og:image"/.test(blog), "lista do blog sem capa");
for (const slug of posts) {
  assert(blog.includes(`href="/blog/${slug}"`), `${slug}: listado no blog`);
  const response = await fetch(`${base}/blog/${slug}`);
  assert.equal(response.status, 200, slug);
  const html = await response.text();
  assert(html.includes('property="og:type" content="article"'), `${slug}: Open Graph`);
  assert(html.includes(`rel="canonical" href="${official}/blog/${slug}"`), `${slug}: canonical`);
  assert(html.includes('href="/#contato"'), `${slug}: CTA`);
  assert(html.includes("<time dateTime="), `${slug}: data preservada`);
  assert(!/<img\b|property="og:image"/.test(html), `${slug}: sem capa`);
}
for (const query of ["q=automacao", "tag=WhatsApp"]) {
  const matches = await (await fetch(`${base}/blog?${query}`)).text();
  assert(matches.includes(`href="/blog/${posts[0]}"`) && !matches.includes(`href="/blog/${posts[1]}"`), `blog: filtro ${query}`);
}
const emptyBlog = await (await fetch(`${base}/blog?q=semcorrespondencia357`)).text();
assert(emptyBlog.includes("Nenhum artigo corresponde"), "blog: estado vazio");
assert.equal((await fetch(`${base}/blog/post-inexistente`)).status, 404, "blog: post inexistente");
const feed = await fetch(`${base}/blog/rss.xml`);
assert.match(feed.headers.get("content-type") ?? "", /^application\/rss\+xml/);
const rss = await feed.text();
assert.equal((rss.match(/<item>/g) || []).length, posts.length);
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const robots = await fetch(`${base}/robots.txt`);
assert.equal(robots.status, 200, "robots.txt");
assert((await robots.text()).includes(`Sitemap: ${official}/sitemap.xml`), "descoberta do sitemap no robots.txt");
for (const url of ["/blog", ...posts.map((slug) => `/blog/${slug}`), ...regionalRoutes.flatMap(([, h, p]) => [h, p]), ...localizedCases.flat().map(({ url }) => url)]) {
  assert(sitemap.includes(`<loc>${official}${url}</loc>`), `${url}: sitemap`);
}
console.log("OK: blog, três artigos, busca, tags, RSS e sitemap.");
