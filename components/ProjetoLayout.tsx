import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { copy, type Locale } from "@/lib/portfolio-copy";
import { sitePath } from "@/lib/site";
import { Artwork, Contact, Footer, Header, PresentationNote, Screen } from "./Portfolio";
import { resultPlaceholder } from "./project-data";

export interface ProjetoLayoutProps {
  title: string;
  subtitle: string;
  intro: string[];
  problema: { text: string; items: string[]; closing?: string };
  construido: { text: string; items: string[] };
  decisoes: string[];
  resultado: string[];
  image?: { src: string; alt: string; presentation?: boolean; artwork?: boolean };
  projectSlug?: string;
  locale?: Locale;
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
  projectSlug,
  locale = "pt",
}: ProjetoLayoutProps) {
  const labels = copy[locale];
  return (
    <>
      <Header locale={locale} page={projectSlug ? { project: projectSlug } : "projects"} />
      <main id="conteudo" tabIndex={-1}>
        <article className="shell legacy-case">
          <Link href={sitePath(locale, "projects")} className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> {labels.projects.back}
          </Link>
          <header className="case-intro">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>
          {image && (
            <div className={`case-cover${image.artwork ? " case-cover-artwork" : ""}`}>
              {image.artwork ? (
                <Artwork src={image.src} alt={image.alt} priority />
              ) : (
                <Screen src={image.src} alt={image.alt} priority locale={locale} />
              )}
              {image.presentation && <PresentationNote locale={locale} />}
            </div>
          )}
          <div className="case-prose">
            {intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <section className="case-text-section">
            <h2>{labels.case.context}</h2>
            <p>{problema.text}</p>
            <ul>
              {problema.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {problema.closing && <p>{problema.closing}</p>}
          </section>
          <section className="case-text-section">
            <h2>{labels.case.solution}</h2>
            <p>{construido.text}</p>
            <ul>
              {construido.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
          <section className="case-text-section">
            <h2>{labels.case.contribution}</h2>
            <ul>
              {decisoes.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
          <section className="case-text-section">
            <h2>{labels.case.result}</h2>
            {resultado.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="result-placeholder">{resultPlaceholder[locale]}</p>
          </section>
        </article>
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
