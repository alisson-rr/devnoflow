import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { copy, type Locale } from "@/lib/portfolio-copy";
import { sitePath } from "@/lib/site";
import { Contact, Footer, Header, PhonePreview, Screen } from "./Portfolio";
import { resultPlaceholder } from "./project-data";

const galleryImages = [
  "01-inicio-cliente.png",
  "04-montagem-peca.png",
  "07-acompanhamento-pedido.png",
  "08-painel-costureiro.png",
  "09-agenda-costureiro.png",
  "10-financeiro-costureiro.png",
];

const content = {
  pt: {
    eyebrow: "Projeto em destaque · Full Stack",
    intro: ["Pedir, executar e acompanhar", "serviços de costura em uma plataforma."],
    tags: ["Produto digital", "Jornada do cliente", "Operação do profissional"],
    coverAlt: "Página pública da FixWear apresentando ajustes, consertos e customização de roupas",
    contextTitle: ["Da peça escolhida", "ao serviço acompanhado."],
    context: [
      "A FixWear conecta quem precisa ajustar, consertar ou customizar uma roupa a profissionais da costura. O cliente encontra profissionais próximos, monta o pedido e acompanha as etapas do serviço. O profissional recebe os pedidos e organiza a execução, a agenda e as informações financeiras.",
      "Minha atuação reúne interface e lógica da aplicação, do preenchimento do pedido às telas de operação do profissional.",
    ],
    website: "Visitar site público",
    problem: {
      title: "O problema",
      text: "Um pedido de costura precisa reunir tipo de peça, material, ajustes desejados e observações. Além de registrar essas escolhas, a jornada precisa dar visibilidade ao andamento do serviço e oferecer ao profissional uma forma de organizar o trabalho recebido.",
    },
    solution: {
      title: "A solução no produto",
      text: "A aplicação separa as jornadas de cliente e profissional. A montagem do pedido organiza as escolhas por peça. O acompanhamento apresenta as etapas de aceite, execução, retirada e conclusão. No painel do profissional, pedidos, agenda e financeiro têm áreas próprias.",
    },
    galleryEyebrow: "Interfaces do aplicativo",
    galleryTitle: ["Cliente e profissional.", "Fluxos que se conectam."],
    galleryDescription: "Seis telas principais, da solicitação do serviço à organização da operação.",
    gallery: [
      { title: "Início do cliente", caption: "Serviços de ajuste e profissionais próximos reunidos na entrada do aplicativo." },
      { title: "Montagem da peça", caption: "Seleção de peça, material e serviços para compor o pedido." },
      { title: "Acompanhamento do pedido", caption: "Etapas do serviço, profissional responsável e informações da peça." },
      { title: "Pedidos do profissional", caption: "Pedidos organizados por situação, com ações para iniciar o serviço ou marcá-lo como pronto." },
      { title: "Agenda do profissional", caption: "Compromissos distribuídos por data e horário para acompanhar a rotina de atendimento." },
      { title: "Financeiro do profissional", caption: "Saldo disponível, valores a receber e área de resgates em uma visão própria." },
    ],
    sampleData: "da FixWear, com dados fictícios",
    note: "Capturas atuais do aplicativo em uma apresentação local com nomes, pedidos, endereços e valores fictícios. Os números das telas servem como exemplos de interface.",
  },
  en: {
    eyebrow: "Featured project · Full Stack",
    intro: ["Request, carry out, and track", "tailoring services on one platform."],
    tags: ["Digital product", "Customer journey", "Tailor operations"],
    coverAlt: "FixWear public website featuring clothing alterations, repairs, and customization",
    contextTitle: ["From choosing a garment", "to tracking the service."],
    context: [
      "FixWear connects people who need clothing altered, repaired, or customized with tailoring professionals. Customers find nearby providers, create an order, and follow each service stage. Tailors receive orders and organize their work, schedule, and finances.",
      "I work on the application interface and logic, from creating orders to the tools tailors use to manage their work.",
    ],
    website: "Visit the public website",
    problem: {
      title: "The problem",
      text: "A tailoring order needs to capture the garment type, material, requested alterations, and additional instructions. Customers also need to see how their order is progressing, and tailors need a way to organize incoming work.",
    },
    solution: {
      title: "How the product solves it",
      text: "The app has separate flows for customers and tailors. Orders group choices by garment. Tracking covers acceptance, work in progress, pickup, and completion. Tailors manage orders, schedules, and finances in dedicated areas.",
    },
    galleryEyebrow: "App screens",
    galleryTitle: ["Customer and tailor.", "Two connected workflows."],
    galleryDescription: "Six key screens, from requesting a service to managing the work.",
    gallery: [
      { title: "Customer home", caption: "Alteration services and nearby tailors on the app's home screen." },
      { title: "Garment details", caption: "Select the garment, material, and services to add to the order." },
      { title: "Order tracking", caption: "Service stages, garment details, and the tailor assigned to the order." },
      { title: "Tailor orders", caption: "Orders grouped by status, with actions to start the work or mark it ready." },
      { title: "Tailor schedule", caption: "Appointments arranged by date and time to help tailors plan their day." },
      { title: "Tailor finances", caption: "Available balance, pending payments, and withdrawals in a dedicated view." },
    ],
    sampleData: "in FixWear, with fictional data",
    note: "Current app screens from a local demo with fictional names, orders, addresses, and amounts. The numbers illustrate what the screens display.",
  },
  es: {
    eyebrow: "Proyecto destacado · Full Stack",
    intro: ["Solicitar, realizar y seguir", "servicios de costura en una plataforma."],
    tags: ["Producto digital", "Experiencia del cliente", "Gestión del trabajo de costura"],
    coverAlt: "Sitio público de FixWear con servicios de ajustes, arreglos y personalización de ropa",
    contextTitle: ["Desde la elección de la prenda", "hasta el seguimiento del servicio."],
    context: [
      "FixWear conecta a quienes necesitan ajustar, reparar o personalizar una prenda con profesionales de la costura. El cliente encuentra profesionales cercanos, arma el pedido y sigue las etapas del servicio. El profesional recibe los pedidos y organiza su ejecución, agenda e información financiera.",
      "Trabajo en la interfaz y la lógica de la aplicación, desde la creación del pedido hasta las pantallas que el profesional usa para gestionar su trabajo.",
    ],
    website: "Visitar el sitio público",
    problem: {
      title: "El problema",
      text: "Un pedido de costura debe reunir el tipo de prenda, el material, los ajustes deseados y las observaciones. El cliente también necesita conocer el avance del servicio y el profesional necesita organizar el trabajo que recibe.",
    },
    solution: {
      title: "La solución en el producto",
      text: "La aplicación ofrece recorridos separados para el cliente y el profesional. El pedido organiza las opciones por prenda. El seguimiento muestra la aceptación, la ejecución, la recogida y la finalización. El panel profesional tiene secciones propias para pedidos, agenda y finanzas.",
    },
    galleryEyebrow: "Pantallas de la aplicación",
    galleryTitle: ["Cliente y profesional.", "Dos recorridos que se conectan."],
    galleryDescription: "Seis pantallas principales, desde la solicitud del servicio hasta la gestión del trabajo.",
    gallery: [
      { title: "Inicio del cliente", caption: "Servicios de ajustes y profesionales cercanos en la pantalla de inicio de la aplicación." },
      { title: "Detalles de la prenda", caption: "Selección de prenda, material y servicios para armar el pedido." },
      { title: "Seguimiento del pedido", caption: "Etapas del servicio, profesional asignado y datos de la prenda." },
      { title: "Pedidos del profesional", caption: "Pedidos agrupados por estado, con acciones para iniciar el servicio o marcarlo como listo." },
      { title: "Agenda del profesional", caption: "Citas organizadas por fecha y hora para gestionar la jornada de trabajo." },
      { title: "Finanzas del profesional", caption: "Saldo disponible, cobros pendientes y retiros en una sección propia." },
    ],
    sampleData: "en FixWear, con datos ficticios",
    note: "Capturas actuales de la aplicación en una demostración local con nombres, pedidos, direcciones e importes ficticios. Las cifras ilustran lo que aparece en pantalla.",
  },
};

export default function FixwearCase({ locale = "pt" }: { locale?: Locale }) {
  const labels = content[locale];

  return (
    <>
      <Header locale={locale} page={{ project: "fixwear" }} />
      <main id="conteudo" className="case-page fixwear-case" tabIndex={-1}>
        <section className="shell">
          <Link href={sitePath(locale, "projects")} className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> {copy[locale].projects.back}
          </Link>
          <div className="case-intro">
            <p className="eyebrow">{labels.eyebrow}</p>
            <h1>FixWear</h1>
            <p>{labels.intro[0]}<br />{labels.intro[1]}</p>
            <div className="tags">
              {labels.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
          <div className="case-cover">
            <Screen src="/assets/Fixwear/atual-home.webp" alt={labels.coverAlt} priority />
          </div>
          <div className="case-context">
            <h2>{labels.contextTitle[0]}<br />{labels.contextTitle[1]}</h2>
            <div>
              {labels.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="result-placeholder">{resultPlaceholder[locale]}</p>
              <a className="text-link" href="https://fixwear.com.br" target="_blank" rel="noopener noreferrer">
                {labels.website} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <section className="case-text-section">
            <h2>{labels.problem.title}</h2>
            <p>{labels.problem.text}</p>
          </section>
          <section className="case-text-section">
            <h2>{labels.solution.title}</h2>
            <p>{labels.solution.text}</p>
          </section>
          <section className="fixwear-screens" aria-labelledby="fixwear-screens-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{labels.galleryEyebrow}</p>
                <h2 id="fixwear-screens-title">{labels.galleryTitle[0]}<br />{labels.galleryTitle[1]}</h2>
              </div>
              <p>{labels.galleryDescription}</p>
            </div>
            <div className="fixwear-app-gallery">
              {galleryImages.map((src, index) => {
                const screen = labels.gallery[index];
                return (
                  <figure key={src}>
                    <PhonePreview src={`/assets/Fixwear/app-atual/${src}`} alt={`${screen.title} ${labels.sampleData}`} />
                    <figcaption>
                      <h3>{screen.title}</h3>
                      <p>{screen.caption}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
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
