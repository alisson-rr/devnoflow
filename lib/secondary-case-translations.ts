import type { ProjetoLayoutProps } from "../components/ProjetoLayout";

export const secondaryCaseTranslations = {
  artbe: {
    en: {
      title: "Artbe",
      subtitle: "An online storefront for handmade products",
      image: {
        src: "/assets/covers/artbe.png",
        alt: "Artbe storefront on desktop and mobile",
        artwork: true,
      },
      intro: [
        "My work on Artbe centered on the shopping experience and how products are presented.",
        "The case shows the storefront, including its category navigation and featured products that help shoppers explore the catalog.",
      ],
      problema: {
        text: "The shop needed to organize its products and help shoppers understand what it offers.",
        items: [
          "Present the brand and what it offers",
          "Make it easy to browse categories",
          "Feature products and collections",
        ],
      },
      construido: {
        text: "The interface shown here covers three parts of the shopping experience.",
        items: ["Store homepage", "Handmade product categories", "Catalog discovery area"],
      },
      decisoes: [
        "Give product photography room on the page",
        "Keep categories visible in the navigation",
        "Make the relationship between the storefront and catalog easy to follow",
      ],
      resultado: [
        "The storefront brings the brand, categories, and products together in a shopping experience centered on the visual catalog.",
      ],
    },
    es: {
      title: "Artbe",
      subtitle: "Un escaparate digital para productos artesanales",
      image: {
        src: "/assets/covers/artbe.png",
        alt: "Tienda Artbe en versión de escritorio y móvil",
        artwork: true,
      },
      intro: [
        "Mi trabajo en Artbe se centró en la experiencia de compra y la presentación de los productos.",
        "El caso muestra el escaparate de la tienda, con navegación por categorías y productos destacados para explorar el catálogo.",
      ],
      problema: {
        text: "La tienda necesitaba organizar sus productos y mostrar a los clientes qué ofrecía.",
        items: [
          "Presentar la marca y su propuesta",
          "Facilitar la navegación por categorías",
          "Destacar productos y colecciones",
        ],
      },
      construido: {
        text: "La interfaz que se muestra incluye tres partes de la experiencia de compra.",
        items: ["Página principal de la tienda", "Categorías de productos artesanales", "Sección para explorar el catálogo"],
      },
      decisoes: [
        "Dar protagonismo a las imágenes de los productos",
        "Mantener las categorías visibles en la navegación",
        "Mantener una estructura sencilla entre la presentación de la tienda y el catálogo",
      ],
      resultado: [
        "El escaparate reúne la marca, las categorías y los productos en una experiencia de compra centrada en el catálogo visual.",
      ],
    },
  },
  "automacao-whatsapp": {
    en: {
      title: "WhatsApp support and scheduling automation",
      subtitle: "Inquiry qualification, handoffs, and follow-up",
      intro: [
        "This project organizes customer support on WhatsApp from the first message through appointment scheduling and follow-up.",
        "I focused on deciding which steps could run automatically, which details to record, and when to hand a conversation over to a person.",
      ],
      problema: {
        text: "The workflow covers situations that come up regularly in customer support.",
        items: [
          "People who stop responding in the initial conversation",
          "Questions to understand the request before making an appointment",
          "Handoffs to a support team member",
          "Recording details from the conversation",
          "Confirmations and follow-up after the interaction",
        ],
      },
      construido: {
        text: "The support workflow brings automation and human handoffs together.",
        items: [
          "Automatic qualification to identify what the person needs and when",
          "Routing rules for automated handling and handoffs to a person",
          "Messages for scheduling, confirming, and following up",
          "Organization of details collected during the conversation",
          "Connections to calendars, CRM, and databases according to the workflow’s scope",
        ],
      },
      decisoes: [
        "Use direct messages that fit the conversation",
        "Define the steps and when the workflow should continue",
        "Identify when to hand a conversation off to a team member",
        "Identify automated messages and decisions that require a person",
      ],
      resultado: [
        "The workflow brings inquiry qualification, handoffs, scheduling, and follow-up into one support process.",
        "My work covered defining that process and connecting conversations to the systems that support it.",
      ],
    },
    es: {
      title: "Automatización de atención y citas por WhatsApp",
      subtitle: "Identificación de necesidades, derivación y seguimiento de conversaciones",
      intro: [
        "Este proyecto organiza la atención por WhatsApp desde el primer mensaje hasta la programación de citas y el seguimiento.",
        "Mi trabajo se centró en definir qué pasos se podían automatizar, qué datos había que registrar y cuándo pasar una conversación a una persona del equipo.",
      ],
      problema: {
        text: "El flujo contempla situaciones habituales de la atención al cliente.",
        items: [
          "Contactos que no completan la conversación inicial",
          "Preguntas para entender la solicitud antes de programar una cita",
          "Derivación a una persona del equipo de atención",
          "Registro de la información de la conversación",
          "Confirmación y seguimiento después de la atención",
        ],
      },
      construido: {
        text: "El flujo de atención combina automatización y derivación al equipo.",
        items: [
          "Identificación automática de la necesidad del contacto y de cuándo necesita atención",
          "Reglas para continuar de forma automática o pasar la conversación a una persona",
          "Mensajes para programar citas, confirmarlas y hacer seguimiento",
          "Organización de los datos recogidos durante la atención",
          "Integración con calendario, CRM y bases de datos según el alcance del flujo",
        ],
      },
      decisoes: [
        "Usar mensajes directos y adecuados al contexto de la conversación",
        "Definir las etapas y las condiciones para continuar el flujo",
        "Indicar en qué puntos hay que derivar la conversación al equipo",
        "Identificar los mensajes automáticos y las decisiones que requieren intervención humana",
      ],
      resultado: [
        "El flujo reúne la identificación de necesidades, la derivación, la programación de citas y el seguimiento en un mismo proceso de atención.",
        "Mi trabajo abarcó la definición del proceso y la conexión de las conversaciones con los sistemas de apoyo.",
      ],
    },
  },
  "gestao-esportiva": {
    en: {
      title: "Sports management platform",
      subtitle: "Operations software for federations and official events",
      intro: [
        "The project serves sports federations that manage multiple organizations, athletes, competitions, and rankings within one institutional structure.",
        "I worked on how those records relate to one another, the rules governing competitions, and access permissions.",
      ],
      problema: {
        text: "The federation needed to coordinate information from several parts of its operations.",
        items: [
          "Organization and participant records",
          "Competition and results management",
          "Operations for official events",
          "Viewing information according to the user’s role",
        ],
      },
      construido: {
        text: "The platform supports the federation’s main operating tasks.",
        items: [
          "Registration and management of federations, equestrian clubs, and member organizations",
          "Athlete and participant management",
          "Organization of competitions and events",
          "Ranking calculation and display",
          "Multiple access levels based on user role",
        ],
      },
      decisoes: [
        "Model data for consistency and traceability",
        "Give operational tasks and viewing access distinct roles",
        "Accommodate different event formats",
        "Define business rules before designing the interface",
      ],
      resultado: [
        "The platform brings records, competitions, events, and rankings together with access based on a user’s role.",
        "The case shows my work on data modeling and business rules for a sports federation.",
      ],
    },
    es: {
      title: "Plataforma de gestión deportiva",
      subtitle: "Software operativo para federaciones y eventos oficiales",
      intro: [
        "El proyecto se desarrolló para federaciones deportivas que gestionan distintas entidades, deportistas, competiciones y clasificaciones dentro de una misma estructura institucional.",
        "Mi trabajo se centró en organizar las relaciones entre esos registros, las reglas de las competiciones y los permisos de acceso.",
      ],
      problema: {
        text: "La federación necesitaba coordinar la información de varias áreas de la operación.",
        items: [
          "Registros de entidades y participantes",
          "Control de competiciones y resultados",
          "Operación de eventos oficiales",
          "Consulta de información según el perfil de usuario",
        ],
      },
      construido: {
        text: "La plataforma admite las principales tareas operativas de la federación.",
        items: [
          "Registro y gestión de federaciones, clubes hípicos y entidades",
          "Control de deportistas y participantes",
          "Organización de competiciones y eventos",
          "Cálculo y visualización de clasificaciones",
          "Distintos niveles de acceso según el perfil de usuario",
        ],
      },
      decisoes: [
        "Modelar los datos para mantener su consistencia y trazabilidad",
        "Distinguir los permisos de operación de los de consulta",
        "Admitir distintos formatos de eventos",
        "Definir las reglas de negocio antes de diseñar la interfaz",
      ],
      resultado: [
        "La plataforma reúne registros, competiciones, eventos y clasificaciones con acceso según el perfil de usuario.",
        "El caso muestra mi trabajo con el modelado de datos y las reglas de negocio de una federación deportiva.",
      ],
    },
  },
  iconico: {
    en: {
      title: "ICÔNICO!",
      subtitle: "Visual configurator for custom framed artwork",
      image: {
        src: "/assets/covers/iconico.svg",
        alt: "ICÔNICO editor showing sample abstract artwork",
        artwork: true,
        presentation: true,
      },
      intro: [
        "ICÔNICO! lets shoppers customize framed artwork, preview the frame, and choose how the finished piece will look.",
        "I focused on arranging the product choices alongside the visual preview.",
      ],
      problema: {
        text: "Shoppers needed to see a set of related options while customizing a piece.",
        items: ["Frame format", "Frame color and mat border", "Size of the finished piece", "Mounting option"],
      },
      construido: {
        text: "The configurator brings the preview and product choices into one interface.",
        items: [
          "Central area for previewing the frame",
          "Portrait, landscape, and square formats",
          "Options for color, mat border, size, and mounting",
          "Navigation through artwork selection, framing, and review",
        ],
      },
      decisoes: [
        "Put the visual preview next to the product options",
        "Group options by frame characteristic",
        "Give artwork, framing, and review their own steps",
      ],
      resultado: [
        "The visual configurator shows how the available choices fit together in a custom framed piece.",
      ],
    },
    es: {
      title: "ICÔNICO!",
      subtitle: "Configurador visual de cuadros personalizados",
      image: {
        src: "/assets/covers/iconico.svg",
        alt: "Editor de ICÔNICO con una obra abstracta de ejemplo",
        artwork: true,
        presentation: true,
      },
      intro: [
        "ICÔNICO! permite personalizar cuadros con una vista previa del marco y opciones para definir cómo quedará la pieza.",
        "Mi trabajo se centró en organizar las opciones del producto junto a la vista previa.",
      ],
      problema: {
        text: "La personalización reúne varias opciones que conviene presentar en conjunto.",
        items: ["Formato del cuadro", "Color del marco y margen interior", "Tamaño de la pieza", "Tipo de fijación"],
      },
      construido: {
        text: "El configurador reúne la vista previa y las opciones del producto en una misma interfaz.",
        items: [
          "Zona central para previsualizar el marco",
          "Formatos vertical, horizontal y cuadrado",
          "Opciones de color, margen interior, tamaño y fijación",
          "Navegación entre las etapas de arte, marco y revisión",
        ],
      },
      decisoes: [
        "Colocar la vista previa junto a las opciones del producto",
        "Agrupar las opciones según las características del marco",
        "Dar a la selección de la obra, al marco y a la revisión sus propias etapas",
      ],
      resultado: [
        "El configurador visual muestra cómo se combinan las opciones disponibles en un cuadro personalizado.",
      ],
    },
  },
  medbra: {
    en: {
      title: "Medbrá",
      subtitle: "Patient app for accessing telemedicine",
      image: {
        src: "/assets/covers/medbra-art.png",
        alt: "Medbrá app screens shown at an angle on a dark blue background",
        artwork: true,
      },
      intro: [
        "This case shows part of Medbrá’s patient app, including the screens for getting started and managing an account.",
      ],
      problema: {
        text: "The app needed to support two parts of the patient journey.",
        items: ["Registering and accessing an account", "Choosing a plan and viewing scheduled appointments"],
      },
      construido: {
        text: "The case shows the following areas of the app.",
        items: ["Welcome, registration, and login screens", "Profile and payment history"],
      },
      decisoes: [
        "Organize account access and account options",
        "Provide navigation between appointments, the patient profile, and payment history",
      ],
      resultado: [
        "Patients can access their account, choose a plan, and keep track of appointments and account activity in the app.",
      ],
    },
    es: {
      title: "Medbrá",
      subtitle: "Aplicación para que los pacientes accedan a la telemedicina",
      image: {
        src: "/assets/covers/medbra-art.png",
        alt: "Pantallas de la aplicación de Medbrá en perspectiva sobre un fondo azul oscuro",
        artwork: true,
      },
      intro: [
        "El caso muestra parte de la aplicación de Medbrá para pacientes, incluidas las pantallas para empezar y gestionar la cuenta.",
      ],
      problema: {
        text: "La aplicación debía cubrir dos partes de la experiencia del paciente.",
        items: ["Registro y acceso a la cuenta", "Selección de plan y consulta de citas programadas"],
      },
      construido: {
        text: "El caso muestra las siguientes áreas de la aplicación.",
        items: ["Bienvenida, registro e inicio de sesión", "Perfil e historial de pagos"],
      },
      decisoes: [
        "Organizar las opciones de acceso y gestión de la cuenta",
        "Facilitar la navegación entre las citas, el perfil y el historial de pagos",
      ],
      resultado: [
        "Los pacientes pueden acceder a su cuenta, elegir un plan y consultar sus citas y los movimientos de su cuenta desde la aplicación.",
      ],
    },
  },
} satisfies Record<string, Record<"en" | "es", ProjetoLayoutProps>>;
