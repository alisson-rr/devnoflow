'use client';

import Image from 'next/image';
import FadeIn from './FadeIn';

type Block = {
  label: string;
  heading: string;
  text: string;
  image?: string;
};

type Project = {
  number: string;
  title: string;
  subtitle: string;
  logo: string;
  roundedLogo?: boolean;
  confidential?: boolean;
  blocks: Block[];
};

const projects: Project[] = [
  {
    number: '01',
    title: 'Embrapa — Sistema de Diagnóstico Socioambiental e Dashboard Corporativo',
    subtitle: 'Formulário inteligente multipassos e painel de análise de dados para o setor agropecuário.',
    logo: '/assets/Embrapa/Logo.png',
    blocks: [
      {
        label: 'O Desafio',
        heading: 'Dados complexos, interface simples',
        text: 'Coletar dados complexos de propriedades rurais envolve questionários extensos que misturam informações econômicas, sociais e ambientais. O grande desafio era criar uma interface que reduzisse a taxa de abandono no preenchimento e consolidasse esses dados em um painel gerencial útil.',
        image: '/assets/Embrapa/embrapa1.png',
      },
      {
        label: 'A Solução',
        heading: 'Stepper dinâmico e dashboard analítico',
        text: 'Desenvolvimento de um sistema web dividido em duas frentes. Na ponta do usuário, um formulário dinâmico dividido em etapas, com salvamento automático de progresso e validações em tempo real. Na ponta administrativa, um dashboard analítico que transforma respostas brutas em índices de sustentabilidade e relatórios geográficos.',
        image: '/assets/Embrapa/embrapa2.png',
      },
      {
        label: 'O Impacto',
        heading: 'Inteligência de dados automatizada',
        text: 'A estrutura em etapas garantiu uma experiência de preenchimento fluida para o produtor rural, enquanto o painel administrativo automatizou a geração de métricas críticas — eliminando a necessidade de tabulação manual e acelerando a geração de relatórios consolidados.',
        image: '/assets/Embrapa/embrapa3.png',
      },
    ],
  },
  {
    number: '02',
    title: 'Confederação Brasileira de Hipismo — Plataforma de Gestão Esportiva',
    subtitle: 'Engenharia de software aplicada a regras de negócio complexas.',
    logo: '/assets/CBH/logo.jpg',
    roundedLogo: true,
    confidential: true,
    blocks: [
      {
        label: 'O Desafio',
        heading: 'Gestão de competições em alta pressão',
        text: 'Coordenar competições de federações esportivas envolve gerenciar múltiplos perfis de acesso (atletas, juízes e organizadores), validação de documentos, rankings dinâmicos e controle de inscrições sob forte pressão operacional.',
      },
      {
        label: 'A Solução',
        heading: 'Arquitetura robusta para alta concorrência',
        text: 'Construção de uma plataforma robusta com arquitetura backend preparada para regras de negócio rígidas e alta concorrência de usuários ativos. Múltiplos perfis de acesso com permissões granulares e fluxos de validação auditáveis.',
      },
      {
        label: 'O Impacto',
        heading: 'Auditoria manual substituída por tempo real',
        text: 'Automatização ponta a ponta dos processos de inscrição, auditoria de atletas e atualizações de tabelas de forma contínua. Um trabalho focado em lógica estruturada que substituiu auditorias manuais demoradas por processamento em tempo real, gerando segurança jurídica e escalabilidade para grandes eventos oficiais.',
      },
    ],
  },
  {
    number: '03',
    title: 'FlowUp — Plataforma Omnichannel para Criadores Digitais',
    subtitle: 'Ecossistema CRM Kanban e automação de jornadas de clientes.',
    logo: '/assets/FlowUp/flowup-logo.png',
    blocks: [
      {
        label: 'O Desafio',
        heading: 'Ferramentas espalhadas, leads perdidos',
        text: 'Infoprodutores e criadores de conteúdo lidam com ferramentas espalhadas para gerenciar vendas, mensagens no WhatsApp, automações no Instagram e funis de engajamento, gerando dados desconexos e perda de leads.',
        image: '/assets/FlowUp/flowUp1.png',
      },
      {
        label: 'A Solução',
        heading: 'CRM Kanban com automações integradas',
        text: 'Desenvolvimento de uma infraestrutura de comunicação unificada que centraliza canais de atendimento em uma única plataforma. O sistema combina automações de mensagens instantâneas e quizzes de qualificação a um pipeline de CRM Kanban dinâmico, atualizado em tempo real por webhooks de faturamento.',
        image: '/assets/FlowUp/flowUp2.png',
      },
      {
        label: 'O Impacto',
        heading: 'Esteira totalmente automatizada',
        text: 'Uma ferramenta focada em clareza operacional de ponta a ponta. Ela automatiza o pós-venda, gerencia o relacionamento com leads de forma visual e recupera carrinhos abandonados instantaneamente, transformando processos de conversão complexos em uma esteira fluida para máxima escala.',
        image: '/assets/FlowUp/flowUp3.png',
      },
    ],
  },
  {
    number: '04',
    title: 'Automação de Atendimento via WhatsApp',
    subtitle: 'Filtro, qualificação comercial e esteira de vendas 24/7.',
    logo: '',
    blocks: [
      {
        label: 'O Desafio',
        heading: 'Leads esfriando, equipe sobrecarregada',
        text: 'Negócios que dependem de um grande volume de mensagens no WhatsApp sofrem com leads que esfriam por falta de resposta imediata ou com equipes comerciais sobrecarregadas atendendo contatos desqualificados.',
      },
      {
        label: 'A Solução',
        heading: 'Triagem inteligente com n8n e CRM',
        text: 'Desenvolvimento de uma esteira inteligente de comunicação automatizada com n8n, conectando APIs de mensageria diretamente a sistemas de CRM. O fluxo realiza triagem, agendamento e qualificação sem intervenção humana.',
      },
      {
        label: 'O Impacto',
        heading: 'Filtro ativo 24 horas por dia',
        text: 'Redução drástica do trabalho manual e eliminação de gargalos no primeiro contato. O sistema direciona apenas os leads prontos para fechar negócio para os atendentes, aumentando a taxa de conversão e dando total previsibilidade ao time comercial.',
      },
    ],
  },
  {
    number: '05',
    title: 'Plataforma Agenda Magnética',
    subtitle: 'Gestão e automação operacional de clínicas.',
    logo: '/assets/AgendaM/logo.png',
    blocks: [
      {
        label: 'O Desafio',
        heading: 'Clínicas no limite do manual',
        text: 'Clínicas com alta demanda sofrem com falhas de agendamento, faturamento descentralizado e processos manuais que consomem o tempo da equipe médica e da recepção.',
        image: '/assets/AgendaM/1.png',
      },
      {
        label: 'A Solução',
        heading: 'Operação centralizada em um painel',
        text: 'Desenvolvimento de um ecossistema completo focado em centralizar a operação em um único painel estável. O sistema integra agendas, prontuários, faturamento e automatiza o envio de lembretes aos pacientes.',
        image: '/assets/AgendaM/2.png',
      },
      {
        label: 'O Impacto',
        heading: 'Previsibilidade financeira e escala',
        text: 'Substituição total de planilhas e controles manuais por um fluxo digital unificado. A centralização eliminou erros de agendamento duplo, otimizou o tempo de atendimento na recepção e garantiu previsibilidade financeira para os gestores.',
        image: '/assets/AgendaM/3.png',
      },
    ],
  },
];

export default function Projetos() {
  return (
    <section id="projetos" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">

        <FadeIn>
          <p className="text-zinc-500 text-sm tracking-[0.2em] uppercase mb-4">
            Projetos selecionados
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mb-20">
            Alguns projetos representam bem o tipo de trabalho que desenvolvo e o
            nível de complexidade que costumo lidar.
          </p>
        </FadeIn>

        <div className="space-y-28">
          {projects.map((project, pi) => (
            <FadeIn key={pi} delay={0.05}>
              <div>
                {/* Project header */}
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-zinc-800/50">
                  <span className="text-zinc-700 text-sm font-mono">{project.number}</span>
                  {project.logo && (
                    <div
                      className={`relative shrink-0 ${
                        project.roundedLogo
                          ? 'h-12 w-12 rounded-full overflow-hidden border border-zinc-700/60'
                          : 'h-11 w-36'
                      }`}
                    >
                      <Image
                        src={project.logo}
                        alt={`Logo ${project.title}`}
                        fill
                        className={project.roundedLogo ? 'object-cover' : 'object-contain object-left'}
                        sizes={project.roundedLogo ? '48px' : '144px'}
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-zinc-100 text-lg md:text-xl font-light leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-zinc-500 text-sm mt-0.5">{project.subtitle}</p>
                  </div>
                  {project.confidential && (
                    <span className="shrink-0 text-zinc-700 text-xs font-mono border border-zinc-800 px-3 py-1 rounded-full tracking-widest uppercase">
                      Confidencial
                    </span>
                  )}
                </div>

                {/* Alternating blocks */}
                <div className="space-y-0">
                  {project.blocks.map((block, bi) => {
                    const isEven = bi % 2 === 0;
                    const hasImage = !!block.image;

                    return (
                      <FadeIn key={bi} delay={0.08 * (bi + 1)}>
                        {hasImage ? (
                          /* Layout with image: alternating text/image */
                          <div
                            className={`flex flex-col md:flex-row gap-10 md:gap-16 items-center py-10 ${bi < project.blocks.length - 1 ? 'border-b border-zinc-800/30' : ''}`}
                          >
                            {/* Text side */}
                            <div className={`flex-1 min-w-0 ${!isEven ? 'md:order-2' : ''}`}>
                              <span className="text-zinc-600 text-xs font-mono uppercase tracking-[0.2em] block mb-3">
                                {block.label}
                              </span>
                              <h4 className="text-zinc-200 text-xl md:text-2xl font-light mb-4 leading-snug">
                                {block.heading}
                              </h4>
                              <p className="text-zinc-400 leading-relaxed text-[15px]">
                                {block.text}
                              </p>
                            </div>

                            {/* Image side */}
                            <div className={`flex-1 min-w-0 w-full ${!isEven ? 'md:order-1' : ''}`}>
                              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-800/60 bg-zinc-900/60 shadow-2xl">
                                <Image
                                  src={block.image!}
                                  alt={`${project.title} — ${block.label}`}
                                  fill
                                  className="object-cover object-top"
                                  sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                {/* Subtle inner glow */}
                                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5 pointer-events-none" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* Layout without image: text-only block */
                          <div
                            className={`py-8 ${bi < project.blocks.length - 1 ? 'border-b border-zinc-800/30' : ''}`}
                          >
                            <span className="text-zinc-600 text-xs font-mono uppercase tracking-[0.2em] block mb-2">
                              {block.label}
                            </span>
                            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-16">
                              <h4 className="text-zinc-200 text-xl md:text-2xl font-light md:w-64 shrink-0 leading-snug">
                                {block.heading}
                              </h4>
                              <p className="text-zinc-400 leading-relaxed text-[15px] flex-1">
                                {block.text}
                              </p>
                            </div>
                          </div>
                        )}
                      </FadeIn>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-24 text-center">
            <a
              href="/projetos"
              className="inline-flex items-center gap-2 px-8 py-4 border border-zinc-800 text-zinc-400 text-sm font-medium tracking-wide rounded-full hover:border-zinc-600 hover:text-zinc-200 transition-all duration-300"
            >
              Outros projetos e experiências
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
