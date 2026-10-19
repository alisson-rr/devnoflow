import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  GitBranch,
  PlugZap,
} from "lucide-react";

export const contactUrl = "https://wa.me/5551994408307";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link href="/" className="wordmark" aria-label="Alisson Rosa, início">
          alisson<span>rosa</span>
          <i />
        </Link>
        <nav aria-label="Navegação principal">
          <Link href="/projetos">Todos os projetos</Link>
          <Link href="/#parcerias">Como trabalho</Link>
          <a
            className="nav-contact"
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <span>© {new Date().getFullYear()} Alisson Rosa</span>
        <span>Desenvolvimento independente. Colaboração de perto.</span>
        <a
          href="https://github.com/alisson-rr"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}

export function Contact() {
  return (
    <section className="contact-section" id="contato">
      <div className="shell contact-inner">
        <div>
          <p className="eyebrow">Próximo projeto</p>
          <h2>
            Uma boa entrega começa
            <br />
            com uma conversa.
          </h2>
          <p>
            Me conte o contexto, o que precisa sair do papel e onde posso somar.
          </p>
        </div>
        <a
          className="button button-dark"
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conversar com Alisson <ArrowUpRight size={19} />
        </a>
      </div>
    </section>
  );
}

export function Screen({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="screen">
      <div className="screen-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>Visão do projeto</span>
      </div>
      <div className="screen-image">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={720}
          sizes="(max-width: 760px) 92vw, 60vw"
          priority={priority}
        />
      </div>
    </div>
  );
}

export function Artwork({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="artwork">
      <Image
        src={src}
        alt={alt}
        width={1536}
        height={1024}
        sizes="(max-width: 760px) 92vw, 80vw"
        priority={priority}
      />
    </div>
  );
}

export const selectedProjects = [
  {
    name: "FlowUp",
    slug: "flowup",
    type: "Produto digital e automações",
    description:
      "Formulários, gatilhos e ações em uma interface visual para organizar fluxos de relacionamento.",
    image: "/assets/covers/flowup.svg",
    alt: "Composição do FlowUp com editor de formulários e workflow, usando dados fictícios",
    tags: ["Formulários", "Automações"],
    href: "/projetos/flowup",
  },
  {
    name: "Agenda Magnética",
    slug: "agenda-magnetica",
    type: "Gestão de clínicas",
    description:
      "Agenda, profissionais e rotinas de atendimento conectados em uma plataforma de gestão.",
    image: "/assets/covers/agenda-magnetica.svg",
    alt: "Composição da Agenda Magnética com agenda semanal e painel de gestão",
    tags: ["Plataforma", "Operação"],
    href: "/projetos/agenda-magnetica",
  },
  {
    name: "LicitAI",
    slug: "licitai",
    type: "Plataforma e administração",
    description:
      "Um painel de gestão para acompanhar usuários, planos e informações da plataforma.",
    image: "/assets/covers/licitai.svg",
    alt: "Composição do LicitAI com painel administrativo e assinantes fictícios",
    tags: ["Sistema web", "Backoffice"],
    href: "/projetos/licitai",
  },
  {
    name: "Embrapa",
    slug: "embrapa",
    type: "Formulários e indicadores",
    description:
      "Coleta de informações em etapas e visualização de indicadores socioambientais.",
    image: "/assets/covers/embrapa.svg",
    alt: "Composição do formulário socioambiental com dados fictícios",
    tags: ["Aplicação web", "Dados"],
    href: "/projetos/embrapa",
  },
  {
    name: "RiosVist",
    slug: "riosvist",
    type: "Operação imobiliária",
    description:
      "Organização de vistorias, registros e acompanhamento de divergências em uma interface de gestão.",
    image: "/assets/covers/riosvist.svg",
    alt: "Composição do RiosVist com registro de divergências fictícias",
    tags: ["Sistema de gestão", "Fluxos"],
    href: "/projetos/vistorias-imobiliarias",
  },
];

const secondaryProjects = [
  {
    name: "ICÔNICO!",
    slug: "iconico",
    type: "Editor e comércio digital",
    description:
      "Configuração visual de quadros, com opções de formato, tamanho, margem e acabamento.",
    image: "/assets/covers/iconico.svg",
    alt: "Composição do editor ICÔNICO com uma arte abstrata de exemplo",
    tags: ["Configurador", "E-commerce"],
    href: "/projetos/iconico",
  },
  {
    name: "Artbe",
    slug: "artbe",
    type: "Comércio digital",
    description:
      "Uma experiência de loja com catálogo de produtos e navegação de compra.",
    image: "/assets/covers/artbe.png",
    alt: "Composição existente da Artbe com loja desktop e celular",
    tags: ["E-commerce", "Interface"],
    href: "/projetos/artbe",
  },
];

export function PresentationNote() {
  return (
    <p className="disclosure">
      Algumas imagens usam dados fictícios e ajustes de apresentação, preservando
      a interface e as funcionalidades dos projetos.
    </p>
  );
}

export function ProjectCards({
  includeSecondary = false,
}: {
  includeSecondary?: boolean;
}) {
  const projects = includeSecondary
    ? [...selectedProjects, ...secondaryProjects]
    : selectedProjects;
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className="project-card" id={project.slug} key={project.slug}>
          <Link
            href={project.href}
            className={`project-image project-image-${project.slug}`}
          >
            <Image
              src={project.image}
              alt={project.alt}
              width={1600}
              height={1000}
              sizes="(max-width: 760px) 92vw, 33vw"
            />
            <span className="image-arrow" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </Link>
          <div className="project-meta">
            <span>{project.type}</span>
            <span>{String(index + 3).padStart(2, "0")}</span>
          </div>
          <h3>
            <Link href={project.href}>{project.name}</Link>
          </h3>
          <p>{project.description}</p>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

export function PhonePreview({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="phone-preview">
      <Image
        src={src}
        alt={alt}
        width={390}
        height={844}
        sizes="(max-width: 760px) 39vw, 230px"
        priority={priority}
      />
    </div>
  );
}

export function FixwearFeature() {
  return (
    <article className="fixwear-feature">
      <div className="feature-copy">
        <div className="feature-label">
          <span className="status-dot" />
          Em destaque <span>01 / FixWear</span>
        </div>
        <p className="eyebrow">Plataforma de serviços de costura</p>
        <h3>
          FixWear.
          <br />
          Do pedido à operação.
        </h3>
        <p>
          Um projeto que conecta a experiência de quem solicita um serviço aos
          fluxos de quem cuida da operação.
        </p>
        <div className="tags tags-dark">
          <span>Full Stack</span>
          <span>Produto digital</span>
          <span>Integrações</span>
        </div>
        <Link href="/projetos/fixwear" className="text-link">
          Conhecer a FixWear <ArrowUpRight size={19} />
        </Link>
      </div>
      <Link
        href="/projetos/fixwear"
        className="feature-visual"
        aria-label="Ver o projeto FixWear"
      >
        <Screen
          src="/assets/Fixwear/atual-home.webp"
          alt="Página inicial da FixWear, captura desktop preservada"
        />
      </Link>
    </article>
  );
}

export function AvanceFeature() {
  return (
    <article className="fixwear-feature avance-feature">
      <div className="feature-copy">
        <div className="feature-label">
          <span className="status-dot" />
          Em destaque <span>02 / Avance Kids</span>
        </div>
        <p className="eyebrow">Aplicativo, backoffice e site</p>
        <h3>
          Avance Kids.
          <br />
          Um produto em várias frentes.
        </h3>
        <p>
          Desenvolvimento mobile e web para organizar triagens, planos e
          atividades infantis, acompanhado de um painel administrativo e site de
          apresentação.
        </p>
        <div className="tags tags-dark">
          <span>React Native</span>
          <span>Full Stack</span>
          <span>Backoffice</span>
        </div>
        <Link href="/projetos/avance-kids" className="text-link">
          Conhecer o Avance Kids <ArrowUpRight size={19} />
        </Link>
      </div>
      <Link
        href="/projetos/avance-kids"
        className="avance-visual avance-art"
        aria-label="Ver o projeto Avance Kids"
      >
        <Artwork
          src="/assets/AvanceKids/capa-artistica-v1.png"
          alt="Avance Kids em quatro celulares: perguntas iniciais, triagem, plano e perfis fictícios"
        />
      </Link>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <div className="featured-projects">
      <FixwearFeature />
      <AvanceFeature />
    </div>
  );
}

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Desenvolvimento Full Stack",
    text: "Construo interfaces, regras de negócio e a camada de dados para transformar uma ideia em aplicação.",
  },
  {
    icon: PlugZap,
    number: "02",
    title: "Integrações e automações",
    text: "Conecto APIs, webhooks e fluxos de trabalho para aproximar ferramentas e organizar processos.",
  },
  {
    icon: GitBranch,
    number: "03",
    title: "Parceria técnica com agências",
    text: "Entro na frente de desenvolvimento para tirar o projeto do papel, alinhando escopo, prioridades e entrega.",
  },
];

export default function Portfolio() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <section className="hero-section shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> Alisson Rosa · Desenvolvedor
              independente
            </p>
            <h1>
              Ideias ganham forma.
              <br />
              <span>Negócios ganham</span>
              <br />
              um sistema.
            </h1>
            <p className="hero-description">
              Desenvolvo aplicações Full Stack, integrações e automações.
              Trabalho diretamente com negócios e como parceiro técnico de
              agências.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projetos">
                Explorar projetos <ArrowDown size={18} />
              </a>
              <a
                className="text-link"
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar comigo <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="hero-footnote">
              <span>Da interface à lógica de negócio.</span>
              <span>Uma conversa direta comigo.</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-top">
              <span>PROJETO EM FOCO</span>
              <span>FIXWEAR ↗</span>
            </div>
            <div className="hero-screen">
              <Screen
                src="/assets/Fixwear/atual-home.webp"
                alt="Prévia da página inicial atual da FixWear, plataforma de serviços de costura"
                priority
              />
            </div>
            <div className="hero-visual-bottom">
              <span>
                Experiência de produto
                <br />
                <strong>conectada à operação.</strong>
              </span>
              <Link href="/projetos/fixwear" aria-label="Conhecer FixWear">
                <ArrowUpRight size={26} />
              </Link>
            </div>
          </div>
        </section>
        <div className="specialties">
          <div className="shell">
            <span>Desenvolvimento de ponta a ponta</span>
            <i />
            <span>APIs e automações</span>
            <i />
            <span>Parcerias com agências</span>
          </div>
        </div>
        <section className="work-section shell" id="projetos">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Trabalho selecionado</p>
              <h2>
                Projetos reais.
                <br />
                <span>Contextos diferentes.</span>
              </h2>
            </div>
            <p>
              Uma seleção do meu trabalho com produtos digitais, sistemas de
              gestão e experiências mobile e web.
            </p>
          </div>
          <FeaturedProjects />
          <ProjectCards />
          <PresentationNote />
          <div className="more-projects">
            <span>Outras experiências, tecnologias e contextos.</span>
            <Link href="/projetos" className="text-link">
              Todos os projetos <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <section className="services-section" id="servicos">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Onde posso somar</p>
                <h2>
                  Seu projeto precisa
                  <br />
                  de uma base técnica.
                </h2>
              </div>
              <p>
                Escolho as ferramentas de acordo com o problema e construo com
                clareza sobre o que precisa ser entregue.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article key={service.number}>
                  <div className="service-top">
                    <service.icon size={25} strokeWidth={1.5} />
                    <span>{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
            <div className="tech-line">
              <span>Ferramentas no meu trabalho</span>
              <p>
                React · Next.js · TypeScript · Node.js · PostgreSQL · Supabase ·
                n8n · Bubble
              </p>
            </div>
          </div>
        </section>
        <section className="partnership-section shell" id="parcerias">
          <div>
            <p className="eyebrow">Colaboração de perto</p>
            <h2>
              Você fala com quem
              <br />
              <span>constrói o projeto.</span>
            </h2>
            <p className="partnership-intro">
              Sou desenvolvedor independente. Se você tem uma agência, posso
              assumir a frente técnica de um projeto e colaborar com seu
              processo criativo e estratégico.
            </p>
            <a
              className="text-link"
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conversar sobre uma parceria <ArrowUpRight size={18} />
            </a>
          </div>
          <ol className="process-list">
            <li>
              <span>01</span>
              <div>
                <h3>Entendo o contexto</h3>
                <p>
                  Alinho o problema, os usuários e o que já existe antes de
                  definir a solução.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Defino o caminho</h3>
                <p>
                  Organizo escopo, prioridades e etapas para deixar a entrega
                  concreta.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Construo e acompanho</h3>
                <p>
                  Desenvolvo, valido os fluxos e mantenho uma comunicação direta
                  durante o projeto.
                </p>
              </div>
            </li>
          </ol>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
