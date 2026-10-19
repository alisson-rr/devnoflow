import assert from "node:assert/strict";

const base = process.argv[2] || "http://127.0.0.1:3087";
const pages = {
  "/": "Ideias ganham forma.",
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
const presentationImages = {
  "/projetos/licitai": "licitai.svg",
  "/projetos/iconico": "iconico.svg",
  "/projetos/embrapa": "embrapa.svg",
  "/projetos/vistorias-imobiliarias": "riosvist.svg",
  "/projetos/agenda-magnetica": "agenda-magnetica.svg",
  "/projetos/flowup": "flowup.svg",
};
const casePresentationImages = presentationImages;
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
  if (presentationImages[route]) {
    assert(html.includes(casePresentationImages[route]), `${route}: imagem de apresentação atual`);
    assert(html.includes("dados fictícios"), `${route}: nota de apresentação`);
  }
  console.log(`OK ${route}`);
}
const imageAssets = [
  "Fixwear/atual-home.webp",
  "Fixwear/atual-login.webp",
  "Fixwear/atual-perfis.webp",
  "portfolio/embrapa-apresentacao-v2.webp",
  "portfolio/riosvist-apresentacao-v2.webp",
  "portfolio/artbe.webp",
  "AvanceKids/site-desktop.webp",
  "AvanceKids/mobile-criancas-foto-v2.webp",
  "AvanceKids/mobile-plano-apresentacao-v2.webp",
  "AvanceKids/mobile-cadastro-crianca-v2.webp",
  "AvanceKids/mobile-perguntas-iniciais-v2.webp",
  "AvanceKids/mobile-triagem-comunicacao-v2.webp",
  "portfolio/flowup-form-apresentacao-v2.webp",
  "portfolio/flowup-workflow-apresentacao-v2.webp",
  "portfolio/agenda-magnetica-apresentacao-v2.webp",
  "portfolio/licitai-apresentacao-v2.webp",
  "portfolio/iconico-apresentacao-v2.webp",
  "covers/medbra-art.png",
  "Fixwear/app-atual/01-inicio-cliente.png",
  "Fixwear/app-atual/04-montagem-peca.png",
  "Fixwear/app-atual/07-acompanhamento-pedido.png",
  "Fixwear/app-atual/08-painel-costureiro.png",
  "Fixwear/app-atual/09-agenda-costureiro.png",
  "Fixwear/app-atual/10-financeiro-costureiro.png",
  "portfolio/southsea.webp",
  "AvanceKids/capa-artistica-v1.png",
  ...["flowup.svg", "agenda-magnetica.svg", "licitai.svg", "embrapa.svg", "riosvist.svg", "iconico.svg", "artbe.png"].map((name) => "covers/" + name),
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
for (const [route, asset] of Object.entries(presentationImages)) {
  assert(catalog.includes(asset), `${asset}: imagem atual no catálogo`);
  if (route !== "/projetos/iconico") {
    assert(home.includes(asset), `${asset}: imagem atual na home`);
  }
}
for (const html of [home, catalog]) {
  assert(html.includes("dados fictícios"), "nota de apresentação na home e catálogo");
}
assert.equal(
  (home.match(/class="project-card"/g) || []).length,
  5,
  "5 projetos na galeria da home",
);
assert.equal(
  (catalog.match(/class="project-card"/g) || []).length,
  7,
  "7 projetos visuais no catálogo",
);
const titles = [...catalog.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
  m[1].replace(/<[^>]*>/g, "").trim(),
);
assert.equal(titles.length, 30, "30 entradas representadas");
assert.equal(new Set(titles).size, titles.length, "catálogo sem duplicatas");
assert(
  home.indexOf("01 / FixWear") < home.indexOf("02 / Avance Kids"),
  "ordem dos destaques",
);
assert(
  (home.match(/href="\/projetos"/g) || []).length >= 2,
  "catálogo na navegação e chamada da home",
);
console.log(
  `OK: ${Object.keys(pages).length} páginas, ${imageAssets.length} imagens, 30 entradas sem duplicatas e 5 prints fora da pasta pública.`,
);

const avance = await (await fetch(base + "/projetos/avance-kids")).text();
assert.equal((avance.match(/class="phone-preview"/g) || []).length, 5, "5 telas completas do app no case");
assert(avance.includes("retrato sintético"), "origem do retrato informada");

for (const html of [home, catalog, avance]) {
  assert(html.includes("capa-artistica-v1.png"), "arte Avance nos destaques e case");
  assert(!html.includes("ClinicFlow"), "nome correto da Agenda Magnética");
}
for (const [route, asset] of Object.entries({"/projetos/artbe":"artbe.png", "/projetos/medbra":"medbra-art.png"})) {
  const html = await (await fetch(base + route)).text();
  assert(html.includes(asset), `${route}: capa local integrada`);
  assert(catalog.includes(asset), `${route}: capa no catálogo`);
}
assert(!avance.includes('site-desktop.webp'), "capa antiga da landing substituída pela arte");
console.log("OK: arte Avance integrada e 5 telas completas preservadas.");

for (const html of [home, catalog]) {
  assert(!/flowlife|flow life/i.test(html), "FlowLife fora da apresentação pública");
  assert(!html.includes("Em foco também"), "chamada artificial Avance removida");
}
assert.equal((await fetch(base + "/projetos/flowlife")).status,404,"case FlowLife fora do público");
const fixwear = await (await fetch(base + "/projetos/fixwear")).text();
assert.equal((fixwear.match(/class="phone-preview"/g)||[]).length,6,"seis telas principais FixWear");
assert(!fixwear.includes("atual-login.webp")&&!fixwear.includes("atual-perfis.webp"),"galeria antiga FixWear substituída");
assert(fixwear.includes("O problema")&&fixwear.includes("A solução no produto"),"texto concreto do case FixWear");
assert(fixwear.includes("valores fictícios"),"exemplos FixWear identificados");
console.log("OK: seis telas FixWear, Medbrá e remoções solicitadas.");
