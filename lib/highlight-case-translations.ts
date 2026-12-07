import type { ProjetoLayoutProps } from "@/components/ProjetoLayout";

function cover(slug: string, alt: string) {
  return {
    src: `/assets/covers/${slug}.svg`,
    alt,
    artwork: true,
    presentation: true,
  };
}

export const highlightCaseTranslations = {
  "agenda-magnetica": {
    en: {
      title: "Agenda Magnética",
      subtitle: "Clinic management and automation platform",
      image: cover("agenda-magnetica", "Agenda Magnética’s weekly calendar and management dashboard"),
      intro: [
        "Agenda Magnética helps clinics manage appointment schedules, ongoing care, and finances in their daily operations.",
        "I focused on connecting the schedules with client records and finances, taking into account the tasks of the staff who manage appointments every day.",
      ],
      problema: {
        text: "The project addresses several day-to-day tasks.",
        items: [
          "Managing schedules for different practitioners",
          "Recording payments received and outstanding balances",
          "Tracking appointments",
          "Giving reception staff access to the information they need",
        ],
        closing: "These tasks depend on shared information about clients, services, and appointment times.",
      },
      construido: {
        text: "The web application brings these tools together.",
        items: [
          "Management of clients, practitioners, and services",
          "Visual calendar by day, week, and time slot",
          "Tracking for payments received and outstanding balances",
          "Operational dashboards for daily oversight",
          "Shared records and operational information",
        ],
      },
      decisoes: [
        "Keep workflows straightforward for staff who use the platform daily",
        "Make the information needed for appointments easy to find",
        "Define the business rules before designing the interface",
        "Connect scheduling, records, and financial tracking",
      ],
      resultado: [
        "The delivered web platform brings scheduling, records, finances, and operational dashboards together.",
        "The case shows my work on clinic workflows and the business rules behind them.",
      ],
    },
    es: {
      title: "Agenda Magnética",
      subtitle: "Plataforma de gestión y automatización para clínicas",
      image: cover("agenda-magnetica", "Agenda semanal y panel de gestión de Agenda Magnética"),
      intro: [
        "Agenda Magnética ayuda a las clínicas a organizar sus citas, la atención recurrente y el control financiero del día a día.",
        "Me centré en conectar la agenda con los registros y las finanzas, teniendo en cuenta las tareas de quienes gestionan la atención a diario.",
      ],
      problema: {
        text: "El proyecto aborda varias tareas cotidianas.",
        items: [
          "Gestión de las agendas de distintos profesionales",
          "Registro de ingresos y saldos pendientes",
          "Seguimiento de las citas",
          "Consulta de información por parte del personal de recepción",
        ],
        closing: "Estas tareas dependen de compartir la información de clientes, servicios y horarios.",
      },
      construido: {
        text: "La aplicación web reúne estas herramientas.",
        items: [
          "Gestión de clientes, profesionales y servicios",
          "Calendario visual por día, semana y franja horaria",
          "Control financiero de ingresos y saldos pendientes",
          "Paneles operativos para el seguimiento diario",
          "Registros e información operativa en la misma plataforma",
        ],
      },
      decisoes: [
        "Mantener un flujo sencillo para quienes operan el sistema a diario",
        "Facilitar la consulta de la información que requiere la atención",
        "Definir las reglas de negocio antes de diseñar la interfaz",
        "Conectar la agenda, los registros y el control financiero",
      ],
      resultado: [
        "La plataforma web integra la agenda, los registros, las finanzas y los paneles operativos.",
        "El caso muestra mi trabajo en los flujos de atención y las reglas de negocio de las clínicas.",
      ],
    },
  },
  embrapa: {
    en: {
      title: "Embrapa",
      subtitle: "Multi-step forms and social and environmental indicators",
      image: cover("embrapa", "Social and environmental indicators form filled in with sample data"),
      intro: [
        "I worked on an application that collects structured information and displays social and environmental indicators.",
        "The image shows the data collection form filled in with sample data to protect respondents’ information.",
      ],
      problema: {
        text: "The questionnaire brings together several kinds of information.",
        items: [
          "Property identification and characteristics",
          "Environmental, social, and economic information",
          "A step-by-step structure for completing the form",
        ],
      },
      construido: {
        text: "The application combines guided data collection with access to the results.",
        items: [
          "A form divided into steps",
          "Fields grouped by topic",
          "Dashboards for viewing the collected indicators",
        ],
      },
      decisoes: [
        "Break long questionnaires into clearly named steps",
        "Maintain a clear hierarchy of fields and sections",
        "Carry the context of collection into the way the data is reviewed",
      ],
      resultado: [
        "The web application brings data collection and visualization together through forms and dashboards that share the same data.",
      ],
    },
    es: {
      title: "Embrapa",
      subtitle: "Formularios por etapas e indicadores socioambientales",
      image: cover("embrapa", "Formulario de indicadores socioambientales con datos ficticios"),
      intro: [
        "Trabajé en una aplicación para recopilar información estructurada y presentar indicadores socioambientales.",
        "La imagen muestra el formulario de recopilación con datos ficticios para preservar la información de quienes responden.",
      ],
      problema: {
        text: "El cuestionario reúne información de distintas dimensiones.",
        items: [
          "Identificación y características de la propiedad",
          "Información ambiental, social y económica",
          "Una estructura por etapas para completar el formulario",
        ],
      },
      construido: {
        text: "La aplicación combina la recopilación guiada con la consulta de los resultados.",
        items: [
          "Formulario dividido en etapas",
          "Campos agrupados por tema",
          "Paneles para consultar los indicadores recopilados",
        ],
      },
      decisoes: [
        "Dividir los cuestionarios largos en etapas fáciles de identificar",
        "Mantener una jerarquía clara entre campos y secciones",
        "Conservar el contexto de la recopilación al consultar los datos",
      ],
      resultado: [
        "La aplicación web reúne formularios y paneles que comparten los mismos datos, desde la recopilación hasta la visualización.",
      ],
    },
  },
  flowup: {
    en: {
      title: "FlowUp",
      subtitle: "Multi-step forms and contact follow-up workflows",
      image: cover("flowup", "FlowUp form and workflow editors with sample data"),
      intro: [
        "FlowUp connects form creation with rules for following up with contacts. It has separate areas for content and workflow settings.",
        "I focused on editing form steps and configuring the actions associated with each response.",
      ],
      problema: {
        text: "Setting up a form involves deciding how it should collect and act on information.",
        items: [
          "Question order and answer types",
          "Required fields and supporting content",
          "Conditions that trigger follow-up",
          "Actions tied to submitted answers",
        ],
      },
      construido: {
        text: "The two editors provide these features.",
        items: [
          "Visual editor for organizing questions into steps",
          "Answer type, required field, and media settings",
          "Desktop and mobile previews in the editor",
          "Workflow trigger and action settings",
          "Actions for WhatsApp, tags, pipeline stages, and webhooks",
        ],
      },
      decisoes: [
        "Give content editing and workflow configuration separate areas",
        "Place the form preview next to the step settings",
        "Organize actions by the selected trigger",
      ],
      resultado: [
        "Teams can structure their questions and configure how to follow up with contacts based on the responses they receive.",
      ],
    },
    es: {
      title: "FlowUp",
      subtitle: "Formularios por etapas y flujos de seguimiento de contactos",
      image: cover("flowup", "Editores de formularios y flujos de FlowUp con datos de ejemplo"),
      intro: [
        "FlowUp conecta la creación de formularios con las reglas de seguimiento de contactos. Tiene áreas separadas para el contenido y la configuración del flujo.",
        "Me centré en la edición de las etapas del formulario y en la configuración de las acciones asociadas a cada respuesta.",
      ],
      problema: {
        text: "Configurar un formulario implica decidir cómo recopila información y qué ocurre con las respuestas.",
        items: [
          "Orden de las preguntas y tipos de respuesta",
          "Campos obligatorios y contenido de apoyo",
          "Condiciones que activan el seguimiento",
          "Acciones asociadas a las respuestas recibidas",
        ],
      },
      construido: {
        text: "Los dos editores ofrecen estas funciones.",
        items: [
          "Editor visual para organizar las preguntas por etapas",
          "Configuración de tipo de respuesta, campos obligatorios y archivos multimedia",
          "Vistas previas de escritorio y móvil en el editor",
          "Configuración de disparadores y acciones del flujo",
          "Acciones para WhatsApp, etiquetas, etapas del embudo y webhooks",
        ],
      },
      decisoes: [
        "Separar la edición del contenido y la configuración del flujo",
        "Colocar la vista previa del formulario junto a los ajustes de la etapa",
        "Organizar las acciones según el disparador seleccionado",
      ],
      resultado: [
        "El equipo puede estructurar las preguntas y configurar el seguimiento de contactos a partir de las respuestas recibidas.",
      ],
    },
  },
  licitai: {
    en: {
      title: "LicitAI",
      subtitle: "Admin interface for subscribers and payments",
      image: cover("licitai", "LicitAI administration dashboard with sample subscribers"),
      intro: [
        "This part of LicitAI covers the admin area, with an overview of key metrics and access to subscriber and payment tasks.",
        "I worked on the layout of the dashboard and navigation between these areas.",
      ],
      problema: {
        text: "Managing a subscription product involves recurring tasks.",
        items: [
          "Looking up subscribers",
          "Tracking payments",
          "Reviewing operational metrics",
        ],
      },
      construido: {
        text: "The admin interface gives the team these tools.",
        items: [
          "Dashboard cards for payments received, customers, and subscribers",
          "Navigation to the subscriber and payment areas",
          "Views for monthly signups and customers",
          "Sidebar links to administrative tasks and support",
        ],
      },
      decisoes: [
        "Separate the overview from the management screens",
        "Group key metrics at the top of the dashboard",
        "Use the sidebar for links to administrative tasks",
      ],
      resultado: [
        "The project brings together the admin dashboard structure and direct paths to the subscriber and payment areas.",
      ],
    },
    es: {
      title: "LicitAI",
      subtitle: "Interfaz administrativa para suscriptores y pagos",
      image: cover("licitai", "Panel administrativo de LicitAI con suscriptores ficticios"),
      intro: [
        "Este apartado de LicitAI muestra el área administrativa, con una vista inicial de indicadores y acceso a las tareas de suscriptores y pagos.",
        "Trabajé en la organización del panel y en la navegación entre estas áreas.",
      ],
      problema: {
        text: "La gestión de un producto por suscripción implica tareas recurrentes.",
        items: [
          "Consulta de suscriptores",
          "Seguimiento de pagos",
          "Revisión de indicadores operativos",
        ],
      },
      construido: {
        text: "La interfaz administrativa ofrece al equipo estas herramientas.",
        items: [
          "Panel inicial con tarjetas de cobros, clientes y suscriptores",
          "Navegación a las áreas de suscriptores y pagos",
          "Vistas de registros del mes y clientes",
          "Menú lateral con acceso a las tareas administrativas y al soporte",
        ],
      },
      decisoes: [
        "Separar la vista general de las áreas de gestión",
        "Agrupar los indicadores al inicio del panel",
        "Usar el menú lateral para acceder a las tareas administrativas",
      ],
      resultado: [
        "El proyecto reúne la estructura del panel administrativo y las rutas de acceso a las áreas de suscriptores y pagos.",
      ],
    },
  },
  riosvist: {
    en: {
      title: "RiosVist",
      subtitle: "Organizing, standardizing, and managing property inspection reports",
      image: cover("riosvist", "RiosVist inspection records with sample discrepancies"),
      intro: [
        "RiosVist records property inspections and organizes information by area and inspected item.",
        "I focused on structuring data collected in the field so it could support the preparation of reports.",
      ],
      problema: {
        text: "The project addresses the information that inspectors need to record.",
        items: [
          "Identifying property areas",
          "Describing inspected items",
          "Standardizing the information collected",
          "Organizing records for reports",
        ],
        closing: "Each record is linked to the relevant area and item.",
      },
      construido: {
        text: "The platform supports inspectors through several steps.",
        items: [
          "Registering and organizing property areas",
          "Tracking inspected items",
          "Capturing information in structured records",
          "Standardizing data collected in the field",
          "Using inspection records to prepare reports",
        ],
      },
      decisoes: [
        "Make the application easy to use while collecting information in the field",
        "Provide a consistent structure that can adapt to different inspections",
        "Organize records clearly for future use",
        "Connect inspection records to report preparation",
      ],
      resultado: [
        "The platform combines property areas, items, and inspection information in structured records that support reporting.",
        "The case shows my work on data and workflow design for property inspections.",
      ],
    },
    es: {
      title: "RiosVist",
      subtitle: "Organización, estandarización y gestión de informes de inspección",
      image: cover("riosvist", "Registros de inspección de RiosVist con discrepancias ficticias"),
      intro: [
        "RiosVist registra inspecciones de inmuebles y organiza la información por espacio y elemento inspeccionado.",
        "Me centré en estructurar los datos recogidos en campo para facilitar la preparación de los informes.",
      ],
      problema: {
        text: "El proyecto aborda la información que el inspector necesita registrar.",
        items: [
          "Identificación de los espacios",
          "Descripción de los elementos inspeccionados",
          "Estandarización de la información recogida",
          "Organización de los registros para los informes",
        ],
        closing: "La estructura vincula cada registro con el espacio y el elemento correspondientes.",
      },
      construido: {
        text: "La plataforma acompaña al inspector en varias etapas.",
        items: [
          "Registro y organización de espacios",
          "Seguimiento de los elementos inspeccionados",
          "Registro estructurado de la información",
          "Estandarización de los datos recogidos en campo",
          "Preparación de informes a partir de los registros",
        ],
      },
      decisoes: [
        "Facilitar el uso durante la recopilación de datos en campo",
        "Proporcionar una estructura uniforme que se adapte a distintas inspecciones",
        "Organizar la información para su uso posterior",
        "Vincular los registros de inspección con la preparación de informes",
      ],
      resultado: [
        "La plataforma reúne espacios, elementos e información de la inspección en registros estructurados que sirven de base para los informes.",
        "El caso muestra mi trabajo en la organización de datos y flujos para inspecciones inmobiliarias.",
      ],
    },
  },
} satisfies Record<string, Record<"en" | "es", ProjetoLayoutProps>>;
