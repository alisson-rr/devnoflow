import type { Locale } from "@/lib/portfolio-copy";

type ProjectCopy = {
  category: string;
  summary: string;
  alt?: string;
};

type ProjectHighlight = {
  slug: string;
  name: string;
  href?: string;
  website?: string;
  image?: { src: string; width: number; height: number };
  copy: Record<Locale, ProjectCopy>;
};

export const resultPlaceholder = {
  pt: "[ADICIONAR RESULTADO]",
  en: "[ADD MEASURED RESULT]",
  es: "[AÑADIR RESULTADO MEDIDO]",
} satisfies Record<Locale, string>;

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
        category: "Aplicativo e painel administrativo",
        summary: "App baseado em princípios da Terapia ABA que reúne triagem inteligente, checklist adaptativo em cinco áreas (Comunicação, Social, Cognitiva, Motora e Funcional) e plano de ensino por idade funcional. Uma conta pode acompanhar várias crianças.",
        alt: "Página de apresentação do Avance Kids em um navegador desktop",
      },
      en: {
        category: "Mobile app and admin dashboard",
        summary: "Built around Applied Behavior Analysis (ABA) principles, the app combines smart screening, an adaptive checklist across five areas (communication, social, cognitive, motor, and functional skills), and a learning plan based on functional age. One account can track multiple children.",
        alt: "Avance Kids product website in a desktop browser",
      },
      es: {
        category: "Aplicación móvil y panel administrativo",
        summary: "App basada en los principios del análisis aplicado de la conducta (ABA), con evaluación inicial inteligente, una lista de verificación adaptativa en cinco áreas (comunicación, social, cognitiva, motora y funcional) y un plan de enseñanza según la edad funcional. Una cuenta permite acompañar a varios niños.",
        alt: "Sitio de presentación de Avance Kids en un navegador de escritorio",
      },
    },
  },
  {
    slug: "licitai",
    name: "LicitAI",
    href: "/projetos/licitai",
    image: {
      src: "/assets/portfolio/licitai-apresentacao-v2.webp",
      width: 1455,
      height: 1081,
    },
    copy: {
      pt: {
        category: "Painel administrativo",
        summary: "A equipe pode consultar assinantes, pagamentos e indicadores de recebimentos da plataforma em uma única área administrativa.",
        alt: "Painel da LicitAI com indicadores e assinantes fictícios",
      },
      en: {
        category: "Admin dashboard",
        summary: "The team can check subscribers, payments, and revenue indicators in one admin area.",
        alt: "LicitAI admin dashboard with sample metrics and subscribers",
      },
      es: {
        category: "Panel administrativo",
        summary: "El equipo puede consultar suscriptores, pagos e indicadores de ingresos en una sola área administrativa.",
        alt: "Panel de LicitAI con indicadores y suscriptores de ejemplo",
      },
    },
  },
  {
    slug: "riosvist",
    name: "RiosVist",
    href: "/projetos/vistorias-imobiliarias",
    image: {
      src: "/assets/portfolio/riosvist-apresentacao-v2.webp",
      width: 1590,
      height: 989,
    },
    copy: {
      pt: {
        category: "Gestão de vistorias imobiliárias",
        summary: "Quem faz a vistoria pode registrar condições e divergências por ambiente e item, deixando os dados organizados para o laudo.",
        alt: "RiosVist com o registro de divergências fictícias de uma vistoria",
      },
      en: {
        category: "Property inspection management",
        summary: "Inspectors can log conditions and discrepancies by room and item, keeping the records organized for the inspection report.",
        alt: "RiosVist with sample discrepancies from a property inspection",
      },
      es: {
        category: "Gestión de inspecciones inmobiliarias",
        summary: "El inspector puede registrar el estado y las discrepancias por espacio y elemento, con los datos organizados para el informe.",
        alt: "RiosVist con discrepancias de ejemplo en una inspección inmobiliaria",
      },
    },
  },
  {
    slug: "flowup",
    name: "FlowUp",
    href: "/projetos/flowup",
    image: {
      src: "/assets/portfolio/flowup-workflow-apresentacao-v2.webp",
      width: 1480,
      height: 1063,
    },
    copy: {
      pt: {
        category: "SaaS e automação comercial",
        summary: "A equipe configura formulários por etapas e define o que acontece depois de cada resposta, da atualização do funil ao contato pelo WhatsApp.",
        alt: "Editor de automações do FlowUp com condições e ações de exemplo",
      },
      en: {
        category: "SaaS and sales automation",
        summary: "Teams can build multi-step forms and decide what each answer triggers, from updating a pipeline stage to following up on WhatsApp.",
        alt: "FlowUp workflow editor with sample conditions and actions",
      },
      es: {
        category: "SaaS y automatización comercial",
        summary: "El equipo puede crear formularios por etapas y definir qué sucede después de cada respuesta, desde actualizar el embudo hasta contactar por WhatsApp.",
        alt: "Editor de automatizaciones de FlowUp con condiciones y acciones de ejemplo",
      },
    },
  },
  {
    slug: "agenda-magnetica",
    name: "Agenda Magnética",
    href: "/projetos/agenda-magnetica",
    image: {
      src: "/assets/portfolio/agenda-magnetica-apresentacao-v2.webp",
      width: 1634,
      height: 963,
    },
    copy: {
      pt: {
        category: "Gestão de atendimento",
        summary: "A agenda, os cadastros e o financeiro ficam conectados para a equipe acompanhar os atendimentos e a rotina da clínica.",
        alt: "Agenda Magnética com calendário semanal e informações de gestão",
      },
      en: {
        category: "Appointment management",
        summary: "Scheduling, records, and finances stay connected so clinic staff can follow appointments and manage their daily work.",
        alt: "Agenda Magnética with a weekly calendar and management information",
      },
      es: {
        category: "Gestión de citas",
        summary: "La agenda, los registros y las finanzas quedan conectados para que el equipo pueda seguir las citas y gestionar la operación de la clínica.",
        alt: "Agenda Magnética con calendario semanal e información de gestión",
      },
    },
  },
  {
    slug: "nexo-erp",
    name: "Nexo ERP",
    copy: {
      pt: {
        category: "ERP e gestão comercial",
        summary: "Vendas, estoque, emissão fiscal e financeiro ficam no mesmo sistema. Na área administrativa, a equipe pode acompanhar os recebimentos vinculados às vendas.",
      },
      en: {
        category: "ERP and retail operations",
        summary: "Sales, inventory, tax documents, and finances are handled in one system. The back office can track payments linked to sales.",
      },
      es: {
        category: "ERP y gestión comercial",
        summary: "Las ventas, el inventario, la facturación fiscal y las finanzas se gestionan en el mismo sistema. El equipo administrativo puede seguir los cobros asociados a las ventas.",
      },
    },
  },
  {
    slug: "fixwear",
    name: "FixWear",
    href: "/projetos/fixwear",
    copy: {
      pt: {
        category: "Marketplace de costura",
        summary: "Clientes montam, pagam e acompanham o pedido. Profissionais organizam os serviços, a agenda e os recebimentos no mesmo aplicativo.",
      },
      en: {
        category: "Tailoring services marketplace",
        summary: "Customers can build, pay for, and track an order. Tailors manage their jobs, schedules, and incoming payments in the same app.",
      },
      es: {
        category: "Marketplace de servicios de costura",
        summary: "Los clientes pueden armar, pagar y seguir su pedido. Los profesionales gestionan los trabajos, la agenda y los cobros en la misma aplicación.",
      },
    },
  },
  {
    slug: "embrapa",
    name: "Embrapa",
    href: "/projetos/embrapa",
    image: {
      src: "/assets/portfolio/embrapa-apresentacao-v2.webp",
      width: 1533,
      height: 1026,
    },
    copy: {
      pt: {
        category: "Coleta de dados e indicadores",
        summary: "Formulários por etapas estruturam a coleta e mantêm os dados organizados para consulta de indicadores socioambientais.",
        alt: "Formulário de indicadores socioambientais com dados fictícios",
      },
      en: {
        category: "Data collection and reporting",
        summary: "Multi-step forms structure data collection and keep the records organized for reviewing social and environmental indicators.",
        alt: "Social and environmental indicators form with sample data",
      },
      es: {
        category: "Recopilación de datos e indicadores",
        summary: "Los formularios por etapas estructuran la recopilación y mantienen los datos listos para consultar los indicadores socioambientales.",
        alt: "Formulario de indicadores socioambientales con datos ficticios",
      },
    },
  },
  {
    slug: "abrint",
    name: "Abrint",
    copy: {
      pt: { category: "Projeto", summary: "[ADICIONAR ESCOPO DO PROJETO]" },
      en: { category: "Project", summary: "[ADD PROJECT SCOPE]" },
      es: { category: "Proyecto", summary: "[AÑADIR ALCANCE DEL PROYECTO]" },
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
