import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  Contact,
  Footer,
  Header,
  PhonePreview,
  Artwork,
} from "@/components/Portfolio";

export const metadata: Metadata = {
  title: "Avance Kids — Aplicativo e plataforma",
  description:
    "Aplicativo, backoffice e site para organizar triagens, planos e atividades infantis.",
};

export default function AvanceKidsPage() {
  return (
    <>
      <Header />
      <main id="conteudo" className="case-page">
        <section className="shell">
          <Link href="/projetos" className="back-link">
            <ArrowLeft size={16} /> Todos os projetos
          </Link>
          <div className="case-intro">
            <p className="eyebrow">Projeto em destaque · Mobile e Full Stack</p>
            <h1>Avance Kids</h1>
            <p>
              Um aplicativo, um painel administrativo
              <br />e um site conectados pelo mesmo produto.
            </p>
            <div className="tags">
              <span>React Native / Expo</span>
              <span>React</span>
              <span>Supabase</span>
            </div>
          </div>
          <div className="case-cover case-cover-artwork">
            <Artwork
              src="/assets/AvanceKids/capa-artistica-v1.png"
              alt="Avance Kids em quatro celulares com telas do aplicativo e dados fictícios"
              priority
            />
          </div>
          <div className="case-context">
            <h2>
              Da experiência mobile
              <br />à gestão do conteúdo.
            </h2>
            <div>
              <p>
                Minha atuação no Avance Kids envolve as frentes mobile e web do
                produto. O aplicativo organiza triagens, planos e histórico de
                atividades infantis; o backoffice acompanha o conteúdo usado
                nessas jornadas.
              </p>
              <p>
                O site apresenta o produto e conecta essa comunicação ao acesso
                ao aplicativo. O trabalho reúne interface, regras de navegação,
                dados e conteúdo em diferentes pontos da experiência.
              </p>
              <a
                href="https://avancekids.com"
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visitar o site oficial <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="avance-case-gallery">
            <figure>
              <PhonePreview
                src="/assets/AvanceKids/mobile-criancas-foto-v2.webp"
                alt="Lista de crianças do Avance Kids com João, Clara e retrato inteiramente fictícios"
              />
              <figcaption>Crianças · perfis organizados para a família.</figcaption>
            </figure>
            <figure>
              <PhonePreview
                src="/assets/AvanceKids/mobile-cadastro-crianca-v2.webp"
                alt="Cadastro de criança do Avance Kids preenchido com João, data fictícia e foto sintética"
              />
              <figcaption>Cadastro · informações iniciais da criança.</figcaption>
            </figure>
            <figure>
              <PhonePreview
                src="/assets/AvanceKids/mobile-perguntas-iniciais-v2.webp"
                alt="Pergunta inicial do Avance Kids com resposta de exemplo selecionada"
              />
              <figcaption>Perguntas iniciais · contexto para a jornada.</figcaption>
            </figure>
            <figure>
              <PhonePreview
                src="/assets/AvanceKids/mobile-triagem-comunicacao-v2.webp"
                alt="Triagem de comunicação do Avance Kids com resposta fictícia e navegação entre questões"
              />
              <figcaption>Triagem · perguntas organizadas por habilidade.</figcaption>
            </figure>
            <figure>
              <PhonePreview
                src="/assets/AvanceKids/mobile-plano-apresentacao-v2.webp"
                alt="Plano de atividades do Avance Kids em celular, com atribuições fictícias e progresso inicial"
              />
              <figcaption>Plano de atividades · organização e acompanhamento.</figcaption>
            </figure>
          </div>
          <div className="case-note">
            <span className="status-dot" />
            <p>
              Interfaces do aplicativo em uma apresentação local com dados e
              respostas fictícios, retrato sintético e ajustes de enquadramento.
            </p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
