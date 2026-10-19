import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Artwork, Contact, Footer, Header, PresentationNote, Screen } from "./Portfolio";

interface ProjetoLayoutProps {
  title: string;
  subtitle: string;
  intro: string[];
  problema: { text: string; items: string[]; closing?: string };
  construido: { text: string; items: string[] };
  decisoes: string[];
  resultado: string[];
  image?: { src: string; alt: string; presentation?: boolean; artwork?: boolean };
}

export default function ProjetoLayout({
  title,
  subtitle,
  intro,
  problema,
  construido,
  decisoes,
  resultado,
  image,
}: ProjetoLayoutProps) {
  return (
    <>
      <Header />
      <main id="conteudo">
        <article className="shell legacy-case">
          <Link href="/projetos" className="back-link">
            <ArrowLeft size={16} /> Voltar aos projetos
          </Link>
          <header className="case-intro">
            <p className="eyebrow">Projeto e experiência</p>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>
          {image && (
            <div className={`case-cover${image.artwork ? " case-cover-artwork" : ""}`}>
              {image.artwork ? (
                <Artwork src={image.src} alt={image.alt} priority />
              ) : (
                <Screen src={image.src} alt={image.alt} priority />
              )}
              {image.presentation && <PresentationNote />}
            </div>
          )}
          <div className="case-prose">
            {intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <section className="case-text-section">
            <h2>Contexto</h2>
            <p>{problema.text}</p>
            <ul>
              {problema.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {problema.closing && <p>{problema.closing}</p>}
          </section>
          <section className="case-text-section">
            <h2>Recorte da solução</h2>
            <p>{construido.text}</p>
            <ul>
              {construido.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
          <section className="case-text-section">
            <h2>Foco do trabalho</h2>
            <ul>
              {decisoes.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
          <section className="case-text-section">
            <h2>O que o projeto reúne</h2>
            {resultado.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        </article>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
