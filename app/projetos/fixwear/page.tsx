import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Contact, Footer, Header, PhonePreview, Screen } from "@/components/Portfolio";

export const metadata: Metadata = {
  title: "FixWear — Pedidos e gestão de serviços de costura",
  description:
    "Plataforma que conecta clientes e profissionais da costura, com montagem de pedidos, acompanhamento do serviço, agenda e visão financeira.",
};

const screens = [
  {
    "src": "/assets/Fixwear/app-atual/01-inicio-cliente.png",
    "title": "Início do cliente",
    "caption": "Serviços de ajuste e profissionais próximos reunidos na entrada do aplicativo."
  },
  {
    "src": "/assets/Fixwear/app-atual/04-montagem-peca.png",
    "title": "Montagem da peça",
    "caption": "Seleção de peça, material e serviços para compor o pedido."
  },
  {
    "src": "/assets/Fixwear/app-atual/07-acompanhamento-pedido.png",
    "title": "Acompanhamento do pedido",
    "caption": "Etapas do serviço, profissional responsável e informações da peça."
  },
  {
    "src": "/assets/Fixwear/app-atual/08-painel-costureiro.png",
    "title": "Pedidos do profissional",
    "caption": "Pedidos organizados por situação, com ações para iniciar o serviço ou marcá-lo como pronto."
  },
  {
    "src": "/assets/Fixwear/app-atual/09-agenda-costureiro.png",
    "title": "Agenda do profissional",
    "caption": "Compromissos distribuídos por data e horário para acompanhar a rotina de atendimento."
  },
  {
    "src": "/assets/Fixwear/app-atual/10-financeiro-costureiro.png",
    "title": "Financeiro do profissional",
    "caption": "Saldo disponível, valores a receber e área de resgates em uma visão própria."
  }
];

export default function FixwearPage() {
  return (
    <>
      <Header />
      <main id="conteudo" className="case-page fixwear-case">
        <section className="shell">
          <Link href="/projetos" className="back-link">
            <ArrowLeft size={16} /> Voltar aos projetos
          </Link>
          <div className="case-intro">
            <p className="eyebrow">Projeto em destaque · Full Stack</p>
            <h1>FixWear</h1>
            <p>
              Pedir, executar e acompanhar
              <br />serviços de costura em uma plataforma.
            </p>
            <div className="tags">
              <span>Produto digital</span>
              <span>Jornada do cliente</span>
              <span>Operação do profissional</span>
            </div>
          </div>
          <div className="case-cover">
            <Screen
              src="/assets/Fixwear/atual-home.webp"
              alt="Página pública da FixWear apresentando ajustes, consertos e customização de roupas"
              priority
            />
          </div>
          <div className="case-context">
            <h2>Da peça escolhida<br />ao serviço acompanhado.</h2>
            <div>
              <p>
                A FixWear conecta quem precisa ajustar, consertar ou customizar
                uma roupa a profissionais da costura. O cliente encontra
                profissionais próximos, monta o pedido e acompanha as etapas do
                serviço. O profissional recebe os pedidos e organiza a execução,
                a agenda e as informações financeiras.
              </p>
              <p>
                Minha atuação reúne interface e lógica da aplicação, do
                preenchimento do pedido às telas de operação do profissional.
              </p>
              <a className="text-link" href="https://fixwear.com.br" target="_blank" rel="noopener noreferrer">
                Visitar site público <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <section className="case-text-section">
            <h2>O problema</h2>
            <p>
              Um pedido de costura precisa reunir tipo de peça, material,
              ajustes desejados e observações. Além de registrar essas escolhas,
              a jornada precisa dar visibilidade ao andamento do serviço e
              oferecer ao profissional uma forma de organizar o trabalho recebido.
            </p>
          </section>
          <section className="case-text-section">
            <h2>A solução no produto</h2>
            <p>
              A aplicação separa as jornadas de cliente e profissional. A montagem
              do pedido organiza as escolhas por peça; o acompanhamento apresenta
              as etapas de aceite, execução, retirada e conclusão. No painel do
              profissional, pedidos, agenda e financeiro têm áreas próprias.
            </p>
          </section>
          <section className="fixwear-screens" aria-labelledby="fixwear-screens-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Interfaces do aplicativo</p>
                <h2 id="fixwear-screens-title">Cliente e profissional.<br />Fluxos que se conectam.</h2>
              </div>
              <p>Seis telas principais: da solicitação do serviço à organização da operação.</p>
            </div>
            <div className="fixwear-app-gallery">
              {screens.map((screen) => (
                <figure key={screen.src}>
                  <PhonePreview src={screen.src} alt={`${screen.title} da FixWear, com dados fictícios`} />
                  <figcaption>
                    <h3>{screen.title}</h3>
                    <p>{screen.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
          <div className="case-note">
            <span className="status-dot" />
            <p>Capturas atuais do aplicativo em uma apresentação local com nomes,
              pedidos, endereços e valores fictícios. Os números das telas são
              exemplos de interface e não representam resultados do projeto.</p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
