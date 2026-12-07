import type { Locale } from "./portfolio-copy";

type CatalogProjectCopy = {
  name: string;
  text: string;
  type: string;
  imageAlt?: string;
};

type CatalogCopy = {
  intro: string;
  disclosure: string;
  categoryLabels: Record<string, string | undefined>;
  projects: Record<string, CatalogProjectCopy | undefined>;
};

export const catalogCopy: Record<Locale, CatalogCopy> = {
  pt: {
    intro: "Conheça meus produtos, sistemas e trabalhos em parceria com outras empresas.",
    disclosure: "O catálogo reúne projetos próprios, trabalhos em parceria e participações em diferentes etapas. Compartilho os recortes públicos da minha atuação.",
    categoryLabels: {},
    projects: {},
  },
  en: {
    intro: "Explore my products, systems, and work with partner companies.",
    disclosure: "The portfolio includes my own products, partnerships, and contributions at different stages. It covers the parts of the work I can share publicly.",
    categoryLabels: {
      "Plataformas e sistemas": "Platforms and systems",
      "Automações e integrações": "Automation and integrations",
      "Landing pages": "Landing pages",
      "Aplicativos mobile": "Mobile apps",
      "Projetos internos e confidenciais": "Internal and confidential projects",
    },
    projects: {
      "Plataforma de gestão esportiva para federações": {
        name: "Sports management platform for federations",
        text: "A platform for managing federations, organizations, athletes, competitions, rankings, and event operations.",
        type: "Sports management",
      },
      "Plataforma de gestão esportiva (projeto interno)": {
        name: "Sports management platform (internal project)",
        text: "Work on an internal sports management platform, described through its project context.",
        type: "Internal project",
      },
      "Sistema de check-in para evento beneficente": {
        name: "Check-in system for a charity event",
        text: "An application for registering attendees and checking them in at an in-person event.",
        type: "Registration and check-in",
      },
      "Aplicação com lógica de rede social": {
        name: "Application with social networking features",
        text: "Work with a partner company on an application that lets users interact with each other.",
        type: "Web application",
      },
      "MEDBRA | App de telemedicina para plano de saúde (EUA)": {
        name: "MEDBRA | Telemedicine app for a US health plan",
        text: "A patient app for signing up, choosing a plan, viewing scheduled appointments and payment history, and managing a profile.",
        type: "Telemedicine",
        imageAlt: "Medbrá artwork showing mobile app screens on a dark blue background",
      },
      "Finscale | Portal interno": {
        name: "Finscale | Internal portal",
        text: "A team portal for metrics, employee management, news, and reminders.",
        type: "Internal portal",
      },
      "GreenPay – MVP": {
        name: "GreenPay – MVP",
        text: "A peer-to-peer microcredit MVP with investor and borrower workflows, installments via Pix, risk analysis, and a financial dashboard.",
        type: "Financial product",
      },
      BancadaPro: {
        name: "BancadaPro",
        text: "An app for refrigeration technicians with subscriptions, equipment records, error-code lookups, and technical workflows.",
        type: "Technical services",
      },
      Flashcard: {
        name: "Flashcard",
        text: "A micro-SaaS that creates flashcards with AI and integrates with an API for generating questions.",
        type: "Education and AI",
      },
      SimuLab: {
        name: "SimuLab",
        text: "A web app with data analysis dashboards, plans, and user access.",
        type: "Data visualization",
      },
      ByJobs: {
        name: "ByJobs",
        text: "Integration with Asaas for issuing Brazilian electronic service invoices, managing charges and invoices, and tracking Pix and TED transfers.",
        type: "Financial integration",
      },
      Estacio: {
        name: "Estacio",
        text: "A system for organizing academic information and sharing it between students and the institution.",
        type: "Academic management",
      },
      "E-mec": {
        name: "E-mec",
        text: "An institutional project for organizing and sharing academic information.",
        type: "Academic management",
      },
      "Iuris Petições": {
        name: "Iuris Petições",
        text: "Management of legal petitions, users, and cases, with access and payment controls.",
        type: "Legal operations",
      },
      "Automação de atendimento e agendamento via WhatsApp": {
        name: "WhatsApp support and scheduling automation",
        text: "Workflows for qualifying inquiries, organizing conversation details, handing off requests, and scheduling appointments.",
        type: "Support and scheduling",
      },
      "Automações e integrações entre sistemas": {
        name: "Automation and integrations between systems",
        text: "API and webhook integrations that automate data exchange and operating tasks between systems.",
        type: "APIs and workflows",
      },
      "Southsea Investments | Landing Page de Captação": {
        name: "Southsea Investments | Lead generation landing page",
        text: "A page introducing the Smart Credit System concept and showing interested visitors how to get in touch.",
        type: "Product introduction and contact",
        imageAlt: "Southsea Investments landing page",
      },
      "Revolução da Advocacia | Landing page": {
        name: "Revolução da Advocacia | Landing page",
        text: "A responsive landing page with structured content and work on search optimization.",
        type: "Landing page",
      },
      "Armada | Landing page": {
        name: "Armada | Landing page",
        text: "A launch page that explains the offering and organizes content for navigation and search.",
        type: "Launch page",
      },
      Oralesion: {
        name: "Oralesion",
        text: "Work on the menus and content structure of a mobile app.",
        type: "Mobile app",
      },
      "Plataformas internas e projetos confidenciais": {
        name: "Internal platforms and confidential projects",
        text: "My work also includes internal systems and products with limited disclosure. I share the project context where I can.",
        type: "Internal systems",
      },
      "ICÔNICO!": {
        name: "ICÔNICO!",
        text: "A visual tool for configuring framed artwork, with format, size, mat, and finish options.",
        type: "Product editor and e-commerce",
        imageAlt: "ICÔNICO editor preview with a sample abstract artwork",
      },
      Artbe: {
        name: "Artbe",
        text: "An online storefront where customers can browse the catalog and shop by product.",
        type: "E-commerce",
        imageAlt: "Artbe storefront shown on desktop and mobile",
      },
    },
  },
  es: {
    intro: "Conoce mis productos, sistemas y trabajos en colaboración con otras empresas.",
    disclosure: "El catálogo incluye productos propios, colaboraciones y participaciones en distintas etapas. Comparto las partes del trabajo que se pueden mostrar públicamente.",
    categoryLabels: {
      "Plataformas e sistemas": "Plataformas y sistemas",
      "Automações e integrações": "Automatizaciones e integraciones",
      "Landing pages": "Páginas de destino",
      "Aplicativos mobile": "Aplicaciones móviles",
      "Projetos internos e confidenciais": "Proyectos internos y confidenciales",
    },
    projects: {
      "Plataforma de gestão esportiva para federações": {
        name: "Plataforma de gestión deportiva para federaciones",
        text: "Una plataforma para gestionar federaciones, entidades, deportistas, competiciones, clasificaciones y operaciones de eventos.",
        type: "Gestión deportiva",
      },
      "Plataforma de gestão esportiva (projeto interno)": {
        name: "Plataforma de gestión deportiva (proyecto interno)",
        text: "Trabajo en una plataforma interna de gestión deportiva, presentado a partir del contexto del proyecto.",
        type: "Proyecto interno",
      },
      "Sistema de check-in para evento beneficente": {
        name: "Sistema de acreditación para un evento benéfico",
        text: "Aplicación para acreditar a los participantes y registrar su llegada a un evento presencial.",
        type: "Acreditación y registro de asistencia",
      },
      "Aplicação com lógica de rede social": {
        name: "Aplicación con funciones de red social",
        text: "Colaboración con otra empresa en una aplicación que permite la interacción entre usuarios.",
        type: "Aplicación web",
      },
      "MEDBRA | App de telemedicina para plano de saúde (EUA)": {
        name: "MEDBRA | App de telemedicina para un plan de salud de EE. UU.",
        text: "App para pacientes con registro, acceso, selección de plan, consulta de citas programadas, perfil e historial de pagos.",
        type: "Telemedicina",
        imageAlt: "Montaje de Medbrá con pantallas de la aplicación móvil sobre un fondo azul oscuro",
      },
      "Finscale | Portal interno": {
        name: "Finscale | Portal interno",
        text: "Portal para el equipo con indicadores, gestión de personal, noticias y recordatorios.",
        type: "Portal interno",
      },
      "GreenPay – MVP": {
        name: "GreenPay – MVP",
        text: "MVP de microcrédito entre particulares con flujos para inversores y prestatarios, cuotas vía Pix, análisis de riesgo y un panel financiero.",
        type: "Producto financiero",
      },
      BancadaPro: {
        name: "BancadaPro",
        text: "Aplicación para técnicos de refrigeración con suscripciones, registro de equipos, consulta de errores y flujos de trabajo técnicos.",
        type: "Servicios técnicos",
      },
      Flashcard: {
        name: "Flashcard",
        text: "Micro-SaaS para crear tarjetas de estudio con IA e integrarse con una API de generación de preguntas.",
        type: "Educación e IA",
      },
      SimuLab: {
        name: "SimuLab",
        text: "Aplicación web con paneles de análisis de datos, planes y acceso de usuarios.",
        type: "Visualización de datos",
      },
      ByJobs: {
        name: "ByJobs",
        text: "Integración con Asaas para emitir facturas electrónicas de servicios brasileñas, gestionar cobros y facturas, y seguir transferencias Pix y TED.",
        type: "Integración financiera",
      },
      Estacio: {
        name: "Estacio",
        text: "Sistema para organizar información académica y compartirla entre el alumnado y la institución.",
        type: "Gestión académica",
      },
      "E-mec": {
        name: "E-mec",
        text: "Proyecto institucional para organizar y compartir información académica.",
        type: "Gestión académica",
      },
      "Iuris Petições": {
        name: "Iuris Petições",
        text: "Gestión de peticiones, usuarios y expedientes legales, con control de accesos y pagos.",
        type: "Operación jurídica",
      },
      "Automação de atendimento e agendamento via WhatsApp": {
        name: "Automatización de atención y citas por WhatsApp",
        text: "Flujos para identificar necesidades, organizar la información de las conversaciones, derivar solicitudes y programar citas.",
        type: "Atención y gestión de citas",
      },
      "Automações e integrações entre sistemas": {
        name: "Automatizaciones e integraciones entre sistemas",
        text: "Conexiones por API y webhooks que automatizan el intercambio de datos y las tareas operativas entre sistemas.",
        type: "API y flujos de trabajo",
      },
      "Southsea Investments | Landing Page de Captação": {
        name: "Southsea Investments | Página de captación",
        text: "Página que presenta el concepto de Sistema de Crédito Inteligente y ofrece vías de contacto a las personas interesadas.",
        type: "Presentación y contacto",
        imageAlt: "Página de presentación de Southsea Investments",
      },
      "Revolução da Advocacia | Landing page": {
        name: "Revolução da Advocacia | Página de presentación",
        text: "Página de presentación adaptable, con una estructura de contenidos y trabajo de posicionamiento en buscadores.",
        type: "Página de presentación",
      },
      "Armada | Landing page": {
        name: "Armada | Página de lanzamiento",
        text: "Página de lanzamiento que explica la propuesta y organiza el contenido para la navegación y la búsqueda.",
        type: "Página de lanzamiento",
      },
      Oralesion: {
        name: "Oralesion",
        text: "Trabajo en la estructura de menús y contenidos de una aplicación móvil.",
        type: "Aplicación móvil",
      },
      "Plataformas internas e projetos confidenciais": {
        name: "Plataformas internas y proyectos confidenciales",
        text: "También colaboro en sistemas internos y productos de divulgación limitada. Comparto el contexto del trabajo disponible para el público.",
        type: "Sistemas internos",
      },
      "ICÔNICO!": {
        name: "ICÔNICO!",
        text: "Herramienta visual para configurar cuadros con opciones de formato, tamaño, margen y acabado.",
        type: "Editor de productos y comercio electrónico",
        imageAlt: "Vista previa del editor de ICÔNICO con una obra abstracta de ejemplo",
      },
      Artbe: {
        name: "Artbe",
        text: "Una tienda en línea para consultar el catálogo y comprar productos.",
        type: "Comercio electrónico",
        imageAlt: "Tienda Artbe en versión de escritorio y móvil",
      },
    },
  },
};
