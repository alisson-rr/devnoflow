import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Contact,
  FeaturedProjects,
  Footer,
  Header,
  ProjectCards,
  PresentationNote,
} from "./Portfolio";

const categories: {
  label: string;
  projects: {
    name: string;
    text: string;
    href: string | null;
    type: string;
    image?: string;
    imageAlt?: string;
    imageKind?: string;
  }[];
}[] = [
  {
    label: "Plataformas e sistemas",
    projects: [
      {
        name: "Plataforma de gestão esportiva para federações",
        text: "Organização de federações, entidades, atletas, provas, rankings e rotinas de eventos esportivos.",
        href: "/projetos/gestao-esportiva",
        type: "Gestão esportiva",
      },
      {
        name: "Plataforma de gestão esportiva (projeto interno)",
        text: "Experiência em uma plataforma interna de gestão esportiva, apresentada pelo contexto de trabalho, sem telas públicas.",
        href: null,
        type: "Projeto interno",
      },
      {
        name: "Sistema de check-in para evento beneficente",
        text: "Aplicação para credenciamento e registro de entrada de participantes em um evento presencial.",
        href: null,
        type: "Credenciamento e check-in",
      },
      {
        name: "Aplicação com lógica de rede social",
        text: "Trabalho em parceria com uma empresa em uma aplicação com recursos de interação entre usuários.",
        href: null,
        type: "Aplicação web",
      },
      {
        name: "MEDBRA | App de telemedicina para plano de saúde (EUA)",
        text: "Aplicação do paciente com cadastro, acesso, seleção de plano, consultas agendadas, perfil e histórico de pagamentos.",
        href: "/projetos/medbra",
        type: "Telemedicina",
        image: "/assets/covers/medbra-art.png",
        imageAlt:
          "Arte de apresentação da Medbrá com telas mobile em perspectiva sobre fundo azul-escuro",
        imageKind: "medbra",
      },
      {
        name: "Finscale | Portal interno",
        text: "Portal de informações e rotinas da equipe, com indicadores, gestão de colaboradores, notícias e lembretes.",
        href: null,
        type: "Portal interno",
      },
      {
        name: "GreenPay – MVP",
        text: "MVP de microcrédito P2P com fluxos para investidores e tomadores, parcelas via PIX, análise de risco e painel financeiro.",
        href: null,
        type: "Produto financeiro",
      },
      {
        name: "BancadaPro",
        text: "Aplicação de apoio a refrigeristas, com assinaturas, cadastro de equipamentos, consulta de erros e fluxos técnicos.",
        href: null,
        type: "Serviços técnicos",
      },
      {
        name: "Flashcard",
        text: "MicroSaaS para geração de flashcards com IA e integração com uma API de geração de questões.",
        href: null,
        type: "Educação e IA",
      },
      {
        name: "SimuLab",
        text: "Aplicação web com painéis de análise de dados, planos e acesso de usuários.",
        href: null,
        type: "Visualização de dados",
      },
      {
        name: "ByJobs",
        text: "Integração com a API do Asaas para emissão de NFS-e, cobranças, faturas e acompanhamento de transações PIX e TED.",
        href: null,
        type: "Integração financeira",
      },
      {
        name: "Estacio",
        text: "Sistema para organização e compartilhamento de informações acadêmicas entre alunos e instituição.",
        href: null,
        type: "Gestão acadêmica",
      },
      {
        name: "E-mec",
        text: "Projeto institucional para organização e compartilhamento de informações acadêmicas.",
        href: null,
        type: "Gestão acadêmica",
      },
      {
        name: "Iuris Petições",
        text: "Gestão de petições, usuários e processos, com controle de acessos e pagamentos.",
        href: null,
        type: "Operação jurídica",
      },
    ],
  },
  {
    label: "Automações e integrações",
    projects: [
      {
        name: "Automação de atendimento e agendamento via WhatsApp",
        text: "Fluxos de qualificação, organização das informações da conversa, encaminhamento e agendamento.",
        href: "/projetos/automacao-whatsapp",
        type: "Atendimento e agendamento",
      },
      {
        name: "Automações e integrações entre sistemas",
        text: "Conexões entre sistemas por APIs e webhooks, com fluxos automatizados para troca de informações e rotinas operacionais.",
        href: null,
        type: "APIs e fluxos de trabalho",
      },
    ],
  },
  {
    label: "Landing pages",
    projects: [
      {
        name: "Southsea Investments | Landing Page de Captação",
        text: "Página de apresentação do conceito de Sistema de Crédito Inteligente, com informações da proposta e caminhos para contato.",
        href: null,
        type: "Apresentação e contato",
        image: "/assets/portfolio/southsea.webp",
        imageAlt: "Página real de apresentação da Southsea Investments",
        imageKind: "southsea",
      },
      {
        name: "Revolução da Advocacia | Landing page",
        text: "Página de apresentação com estrutura responsiva, organização de conteúdo e trabalho de SEO.",
        href: null,
        type: "Página de apresentação",
      },
      {
        name: "Armada | Landing page",
        text: "Página de lançamento com apresentação da proposta e estrutura de conteúdo para navegação e busca.",
        href: null,
        type: "Página de lançamento",
      },
    ],
  },
  {
    label: "Aplicativos mobile",
    projects: [
      {
        name: "Oralesion",
        text: "Experiência com a estrutura de menus e conteúdos de um aplicativo mobile.",
        href: null,
        type: "Aplicativo mobile",
      },
    ],
  },
  {
    label: "Projetos internos e confidenciais",
    projects: [
      {
        name: "Plataformas internas e projetos confidenciais",
        text: "Minha atuação também inclui sistemas internos e produtos de empresas com divulgação limitada. Apresento apenas o contexto que posso compartilhar.",
        href: null,
        type: "Sistemas internos",
      },
    ],
  },
];

export default function ProjetosPageContent() {
  return (
    <>
      <Header />
      <main className="projects-page" id="conteudo">
        <section className="shell">
          <div className="page-intro">
            <p className="eyebrow">Todos os projetos</p>
            <h1>Todos os projetos</h1>
            <p>
              Meu repertório reúne produtos, sistemas e experiências em
              diferentes contextos. Minha experiência inclui projetos próprios,
              trabalhos em parceria e participações em projetos de empresas.
            </p>
          </div>
          <FeaturedProjects />
          <ProjectCards includeSecondary />
          <PresentationNote />
          {categories.map((category) => (
            <section key={category.label}>
              <div className="experience-heading">
                <p className="eyebrow">Catálogo de experiências</p>
                <h2>{category.label}</h2>
              </div>
              <div className="experience-list">
                {category.projects.map((item) => {
                  const content = (
                    <>
                      <span>{item.type}</span>
                      <div className="catalog-body">
                        {item.image && (
                          <div
                            className="catalog-thumb"
                            data-kind={item.imageKind}
                          >
                            <Image
                              src={item.image}
                              alt={item.imageAlt || item.name}
                              width={400}
                              height={260}
                              sizes="(max-width:760px) 80vw, 160px"
                            />
                          </div>
                        )}
                        <h3>{item.name}</h3>
                        <p>{item.text}</p>
                      </div>
                      {item.href && <ArrowUpRight size={22} />}
                    </>
                  );
                  return item.href ? (
                    <Link href={item.href} key={item.name}>
                      {content}
                    </Link>
                  ) : (
                    <article key={item.name}>{content}</article>
                  );
                })}
              </div>
            </section>
          ))}
          <p className="disclosure">
            O catálogo registra experiências em diferentes etapas e contextos; a
            presença de um projeto aqui não indica que esteja em operação hoje.
            Apresento apenas os recortes que posso compartilhar, sem dados
            pessoais ou informações confidenciais de clientes.
          </p>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
