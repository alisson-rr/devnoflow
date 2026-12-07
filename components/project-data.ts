import type { Locale } from "@/lib/portfolio-copy";

type ProjectCopy = {
  summary: string;
};

type ProjectHighlight = {
  slug: string;
  name: string;
  href?: string;
  website?: string;
  copy: Record<Locale, ProjectCopy>;
};

export type ProjectScreen = { src: string; width: number; height: number; alt: Record<Locale, string> };

export const fixwearScreens: ProjectScreen[] = [
  {
    src: "/assets/Fixwear/app-atual/04-montagem-peca.png",
    width: 430,
    height: 932,
    alt: {
      pt: "Tela da FixWear para escolher a peça, o tecido e o serviço de costura",
      en: "FixWear order screen for choosing the garment, fabric, and tailoring service",
      es: "Pantalla de FixWear para elegir la prenda, el tejido y el servicio de costura",
    },
  },
  {
    src: "/assets/Fixwear/app-atual/08-painel-costureiro.png",
    width: 430,
    height: 932,
    alt: {
      pt: "Painel da FixWear com pedidos de exemplo na fila da costureira",
      en: "FixWear dashboard showing sample orders in the tailor’s queue",
      es: "Panel de FixWear con pedidos de ejemplo en la cola del profesional",
    },
  },
];

export const avanceScreens: ProjectScreen[] = [
  {
    src: "/assets/AvanceKids/mobile-triagem-comunicacao-v2.webp",
    width: 390,
    height: 844,
    alt: {
      pt: "Tela da triagem de comunicação do Avance Kids com uma resposta de exemplo",
      en: "Avance Kids communication screening screen with a sample answer",
      es: "Pantalla de evaluación de la comunicación de Avance Kids con una respuesta de ejemplo",
    },
  },
  {
    src: "/assets/AvanceKids/mobile-plano-apresentacao-v2.webp",
    width: 390,
    height: 844,
    alt: {
      pt: "Tela do plano do Avance Kids com atividades fictícias e progresso inicial",
      en: "Avance Kids learning plan screen with sample activities and initial progress",
      es: "Pantalla del plan de Avance Kids con actividades de ejemplo y progreso inicial",
    },
  },
];

export const projectHighlights: ProjectHighlight[] = [
  {
    slug: "avance-kids",
    name: "Avance Kids",
    href: "/projetos/avance-kids",
    website: "https://avancekids.com",
    copy: {
      pt: {
        summary: "triagem inteligente e plano de ensino por idade funcional, para famílias de crianças neurodivergentes.",
      },
      en: {
        summary: "smart screening and a learning plan based on functional age, for families of neurodivergent children.",
      },
      es: {
        summary: "detección inicial inteligente y plan de enseñanza según la edad funcional, para familias de niños neurodivergentes.",
      },
    },
  },
  {
    slug: "licitai",
    name: "LicitAI",
    href: "/projetos/licitai",
    copy: {
      pt: {
        summary: "painel de gestão de usuários, planos e assinantes, com assistentes de IA para área jurídica e licitações (Lei 14.133).",
      },
      en: {
        summary: "dashboard for managing users, plans, and subscribers, with AI assistants for legal work and public procurement (Brazilian Law 14.133).",
      },
      es: {
        summary: "panel de gestión de usuarios, planes y suscriptores, con asistentes de IA para el área jurídica y las licitaciones (Ley brasileña 14.133).",
      },
    },
  },
  {
    slug: "riosvist",
    name: "RiosVist",
    href: "/projetos/vistorias-imobiliarias",
    copy: {
      pt: {
        summary: "gestão completa de vistorias imobiliárias, com divergências, fotos, relatórios e controle de equipe.",
      },
      en: {
        summary: "end-to-end property inspection management, including discrepancies, photos, reports, and team management.",
      },
      es: {
        summary: "gestión integral de inspecciones inmobiliarias, con discrepancias, fotos, informes y gestión del equipo.",
      },
    },
  },
  // FALTA PRINT REAL — Alisson vai enviar
  {
    slug: "flowup",
    name: "FlowUp",
    href: "/projetos/flowup",
    copy: {
      pt: {
        summary: "CRM próprio com formulários por etapas, funil e atendimento no WhatsApp.",
      },
      en: {
        summary: "My own CRM with multi-step forms, a sales pipeline, and WhatsApp support.",
      },
      es: {
        summary: "CRM propio con formularios por etapas, embudo y atención por WhatsApp.",
      },
    },
  },
  // FALTA PRINT REAL — Alisson vai enviar
  {
    slug: "agenda-magnetica",
    name: "Agenda Magnética",
    href: "/projetos/agenda-magnetica",
    copy: {
      pt: {
        summary: "IA de atendimento no WhatsApp que agenda, remarca e cancela, com memória do cliente, sem bot de menu.",
      },
      en: {
        summary: "an AI assistant on WhatsApp that books, reschedules, and cancels appointments, remembering customer context in free-form conversations.",
      },
      es: {
        summary: "asistente de IA por WhatsApp que agenda, reprograma y cancela citas, con memoria del cliente y sin un bot de menú.",
      },
    },
  },
  // FALTA PRINT REAL — Alisson vai enviar
  {
    slug: "nexo-erp",
    name: "Nexo ERP",
    copy: {
      pt: {
        summary: "vendas, estoque, emissão fiscal e financeiro no mesmo sistema.",
      },
      en: {
        summary: "sales, inventory, tax document issuance, and finance in one system.",
      },
      es: {
        summary: "ventas, inventario, facturación fiscal y finanzas en un mismo sistema.",
      },
    },
  },
  {
    slug: "fixwear",
    name: "FixWear",
    href: "/projetos/fixwear",
    copy: {
      pt: {
        summary: "marketplace de costura, do pedido ao painel da costureira.",
      },
      en: {
        summary: "a tailoring marketplace, from placing an order to the tailor’s dashboard.",
      },
      es: {
        summary: "marketplace de costura, desde el pedido hasta el panel del profesional.",
      },
    },
  },
  // FALTA PRINT REAL — Alisson vai enviar
  {
    slug: "embrapa",
    name: "Embrapa",
    href: "/projetos/embrapa",
    copy: {
      pt: {
        summary: "formulários por etapas e indicadores socioambientais.",
      },
      en: {
        summary: "multi-step forms and social and environmental indicators.",
      },
      es: {
        summary: "formularios por etapas e indicadores socioambientales.",
      },
    },
  },
  {
    slug: "abrint",
    name: "Abrint",
    copy: {
      pt: {
        summary: "plataforma, aplicativo e backoffice do Abrint Global Congress, para 270 expositores, 30 mil visitantes e mais de 80h de conteúdo.",
      },
      en: {
        summary: "platform, app, and back office for Abrint Global Congress, covering 270 exhibitors, 30,000 visitors, and more than 80 hours of content.",
      },
      es: {
        summary: "plataforma, aplicación y back office del Abrint Global Congress, para 270 expositores, 30 mil visitantes y más de 80 horas de contenido.",
      },
    },
  },
];

export const portfolioProof = {
  linkedInUrl: "https://www.linkedin.com/in/dev-alissonrosa/details/recommendations/",
  recommendations: [
    {
      name: "Everton Oliveira",
      summary: {
        pt: "Destaca o trabalho de frontend, o conhecimento em LLMs e a atenção à qualidade e a melhorias.",
        en: "Highlights Alisson’s frontend work, knowledge of LLMs, and attention to quality and improvement.",
        es: "Destaca el trabajo de frontend, el conocimiento de los LLM y la atención a la calidad y a las mejoras.",
      },
    },
    {
      name: "Patricia Ribeiro Reinert",
      summary: {
        pt: "Ressalta o comprometimento, a comunicação e a facilidade de colaborar com a equipe.",
        en: "Highlights Alisson’s commitment, communication, and ability to work with colleagues.",
        es: "Resalta su compromiso, su comunicación y su facilidad para colaborar con el equipo.",
      },
    },
    {
      name: "Charles Muzykant Pereira",
      summary: {
        pt: "Descreve a experiência de trabalhar com Alisson em projetos complexos e destaca seu conhecimento de programação.",
        en: "Describes working with Alisson on complex projects and highlights his programming knowledge.",
        es: "Describe su experiencia trabajando con Alisson en proyectos complejos y destaca sus conocimientos de programación.",
      },
    },
    {
      name: "Alex Sander Meneses Santos",
      summary: {
        pt: "Destaca como Alisson transforma regras de negócio em automações no n8n, levando em conta o contexto da operação.",
        en: "Highlights how Alisson turns business rules into n8n automations with the operation’s context in mind.",
        es: "Destaca cómo Alisson convierte reglas de negocio en automatizaciones con n8n, teniendo en cuenta el contexto operativo.",
      },
    },
  ],
  workanaReviews: [
    { name: "Leonardo Canalli", rating: 5 },
    { name: "Patrick Felipe Catricala", rating: 5 },
  ],
};
