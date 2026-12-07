import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { copy, type Locale } from "@/lib/portfolio-copy";
import { sitePath } from "@/lib/site";
import { Artwork, Contact, Footer, Header, PhonePreview } from "./Portfolio";
import { projectHighlights, resultPlaceholder } from "./project-data";

const project = projectHighlights.find(({ slug }) => slug === "avance-kids");
const galleryImages = [
  "mobile-criancas-foto-v2.webp",
  "mobile-cadastro-crianca-v2.webp",
  "mobile-perguntas-iniciais-v2.webp",
  "mobile-triagem-comunicacao-v2.webp",
  "mobile-plano-apresentacao-v2.webp",
];

const content = {
  pt: {
    eyebrow: "Projeto em destaque · Mobile e Full Stack",
    intro: ["Um aplicativo, um painel administrativo", "e um site conectados pelo mesmo produto."],
    coverAlt: "Avance Kids em quatro celulares com telas do aplicativo e dados fictícios",
    contextTitle: ["Da experiência mobile", "à gestão do conteúdo."],
    context: [
      "Minha atuação no Avance Kids envolve as frentes mobile e web do produto. O aplicativo organiza triagens, planos e histórico de atividades infantis. O backoffice acompanha o conteúdo usado nessas jornadas.",
      "O site apresenta o produto e conecta essa comunicação ao acesso ao aplicativo. O trabalho reúne interface, regras de navegação, dados e conteúdo em diferentes pontos da experiência.",
    ],
    website: "Visitar o site oficial",
    gallery: [
      { alt: "Lista de crianças do Avance Kids com João, Clara e retrato inteiramente fictícios", caption: "Crianças · perfis organizados para a família." },
      { alt: "Cadastro de criança do Avance Kids preenchido com João, data fictícia e foto sintética", caption: "Cadastro · informações iniciais da criança." },
      { alt: "Pergunta inicial do Avance Kids com resposta de exemplo selecionada", caption: "Perguntas iniciais · contexto para a jornada." },
      { alt: "Triagem de comunicação do Avance Kids com resposta fictícia e navegação entre questões", caption: "Triagem · perguntas organizadas por habilidade." },
      { alt: "Plano de atividades do Avance Kids em celular, com atribuições fictícias e progresso inicial", caption: "Plano de atividades · organização e acompanhamento." },
    ],
    note: "Interfaces do aplicativo em uma apresentação local com dados e respostas fictícios, retrato sintético e ajustes de enquadramento.",
  },
  en: {
    eyebrow: "Featured project · Mobile and Full Stack",
    intro: ["A mobile app, an admin dashboard,", "and a website for one product."],
    coverAlt: "Avance Kids shown on four phones with app screens and fictional data",
    contextTitle: ["From the mobile experience", "to content management."],
    context: [
      "I work on the mobile and web sides of Avance Kids. The app organizes screening, plans, and children's activity history. The admin dashboard manages the content those flows use.",
      "The website introduces the product and gives visitors a way to access the app. My work brings together interfaces, navigation rules, data, and content across those touchpoints.",
    ],
    website: "Visit the official website",
    gallery: [
      { alt: "Avance Kids list showing fictional children João and Clara and a synthetic portrait", caption: "Children · profiles organized for each family." },
      { alt: "Avance Kids child registration filled out with João, a fictional date, and a synthetic photo", caption: "Registration · the child's initial information." },
      { alt: "Avance Kids introductory question with a sample answer selected", caption: "Initial questions · context for the child's first steps in the app." },
      { alt: "Avance Kids communication screening with a fictional answer and controls to move between questions", caption: "Screening · questions grouped by skill." },
      { alt: "Avance Kids activity plan on a phone, with sample assignments and initial progress", caption: "Activity plan · assigned activities and progress tracking." },
    ],
    note: "App screens from a local demo with fictional data and answers, a synthetic portrait, and adjusted framing.",
  },
  es: {
    eyebrow: "Proyecto destacado · Móvil y Full Stack",
    intro: ["Una aplicación, un panel administrativo", "y un sitio web para el mismo producto."],
    coverAlt: "Avance Kids en cuatro teléfonos con pantallas de la aplicación y datos ficticios",
    contextTitle: ["De la experiencia móvil", "a la gestión de contenidos."],
    context: [
      "Trabajo en las áreas móvil y web de Avance Kids. La aplicación organiza las evaluaciones, los planes y el historial de actividades de los niños. El panel administrativo gestiona el contenido de esos recorridos.",
      "El sitio presenta el producto y permite acceder a la aplicación. Mi trabajo reúne interfaces, reglas de navegación, datos y contenidos en distintos puntos de la experiencia.",
    ],
    website: "Visitar el sitio oficial",
    gallery: [
      { alt: "Lista de Avance Kids con João y Clara, dos niños ficticios, y un retrato sintético", caption: "Niños · perfiles organizados para cada familia." },
      { alt: "Registro de un niño en Avance Kids con el nombre João, una fecha ficticia y una foto sintética", caption: "Registro · datos iniciales del niño." },
      { alt: "Pregunta inicial de Avance Kids con una respuesta de ejemplo seleccionada", caption: "Preguntas iniciales · contexto para empezar a usar la aplicación." },
      { alt: "Evaluación de la comunicación en Avance Kids con una respuesta ficticia y controles para pasar de una pregunta a otra", caption: "Evaluación · preguntas organizadas por habilidad." },
      { alt: "Plan de actividades de Avance Kids en un teléfono, con actividades ficticias y progreso inicial", caption: "Plan de actividades · organización y seguimiento." },
    ],
    note: "Pantallas de la aplicación en una demostración local con datos y respuestas ficticios, un retrato sintético y ajustes de encuadre.",
  },
};

export default function AvanceCase({ locale = "pt" }: { locale?: Locale }) {
  const labels = content[locale];

  return (
    <>
      <Header locale={locale} page={{ project: "avance-kids" }} />
      <main id="conteudo" className="case-page" tabIndex={-1}>
        <section className="shell">
          <Link href={sitePath(locale, "projects")} className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> {copy[locale].projects.all}
          </Link>
          <div className="case-intro">
            <p className="eyebrow">{labels.eyebrow}</p>
            <h1>Avance Kids</h1>
            <p>{labels.intro[0]}<br />{labels.intro[1]}</p>
            <div className="tags">
              <span>React Native / Expo</span>
              <span>React</span>
              <span>Supabase</span>
            </div>
          </div>
          <div className="case-cover case-cover-artwork">
            <Artwork src="/assets/AvanceKids/capa-artistica-v1.png" alt={labels.coverAlt} priority />
          </div>
          <div className="case-context">
            <h2>{labels.contextTitle[0]}<br />{labels.contextTitle[1]}</h2>
            <div>
              {labels.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p>{project?.copy[locale].summary}</p>
              <p className="result-placeholder">{resultPlaceholder[locale]}</p>
              <a href="https://avancekids.com" className="text-link" target="_blank" rel="noopener noreferrer">
                {labels.website} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="avance-case-gallery">
            {galleryImages.map((src, index) => (
              <figure key={src}>
                <PhonePreview src={`/assets/AvanceKids/${src}`} alt={labels.gallery[index].alt} />
                <figcaption>{labels.gallery[index].caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="case-note">
            <span className="status-dot" aria-hidden="true" />
            <p>{labels.note}</p>
          </div>
        </section>
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
