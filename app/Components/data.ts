import {
  LinkItem,
  NewsItem,
  ProgramItem,
  ServiceItem,
} from "./types";

export const news: NewsItem[] = [
  {
    id: 1,
    category: {
      es: "Nacional",
      en: "National",
    },
    location: {
      es: "Bogotá, D.C.",
      en: "Bogotá, D.C.",
    },
    date: {
      es: "11 Agosto, 2026",
      en: "August 11, 2026",
    },
    title: {
      es: "Bienestar Familiar activa estrategia de búsqueda y protección de niñas, niños y adolescentes tras el sismo",
      en: "Family Welfare activates a search and protection strategy for children and adolescents after the earthquake",
    },
    description: {
      es: "El ICBF fortalece las acciones de protección y acompañamiento a las familias afectadas.",
      en: "ICBF strengthens protection and support actions for affected families.",
    },
    image: "/assets/news-main.png",
  },
  {
    id: 2,
    category: {
      es: "Nacional",
      en: "National",
    },
    location: {
      es: "Bogotá, D.C.",
      en: "Bogotá, D.C.",
    },
    date: {
      es: "11 Agosto, 2026",
      en: "August 11, 2026",
    },
    title: {
      es: "Bienestar Familiar lamenta la pérdida de vidas ocasionada por el sismo",
      en: "Family Welfare regrets the loss of lives caused by the earthquake",
    },
    description: {
      es: "La institución acompaña a las familias y comunidades afectadas.",
      en: "The institution supports affected families and communities.",
    },
    image: "/assets/news-secondary.png",
  },
  {
    id: 3,
    category: {
      es: "Regional",
      en: "Regional",
    },
    location: {
      es: "Meta, Villavicencio",
      en: "Meta, Villavicencio",
    },
    date: {
      es: "14 Agosto, 2026",
      en: "August 14, 2026",
    },
    title: {
      es: "Comunicado a la opinión pública",
      en: "Statement to the public",
    },
    description: {
      es: "Información institucional para la ciudadanía.",
      en: "Institutional information for citizens.",
    },
    image: "/assets/regional-meta.png",
  },
  {
    id: 4,
    category: {
      es: "Regional",
      en: "Regional",
    },
    location: {
      es: "Mitú, Vaupés",
      en: "Mitú, Vaupés",
    },
    date: {
      es: "11 Agosto, 2026",
      en: "August 11, 2026",
    },
    title: {
      es: "En Vaupés se cierra estrategia Niñeces hablan de paz y del trabajo infantil",
      en: "Vaupés closes the Childhoods Speak About Peace and Child Labor strategy",
    },
    description: {
      es: "Una estrategia orientada a la protección integral de la niñez.",
      en: "A strategy focused on the comprehensive protection of children.",
    },
    image: "/assets/regional-vaupes.png",
  },
  {
    id: 5,
    category: {
      es: "Regional",
      en: "Regional",
    },
    location: {
      es: "Magdalena, Santa Marta",
      en: "Magdalena, Santa Marta",
    },
    date: {
      es: "6 Agosto, 2026",
      en: "August 6, 2026",
    },
    title: {
      es: "En Magdalena, 359 personas se graduaron en prevención de violencias",
      en: "In Magdalena, 359 people graduated in violence prevention",
    },
    description: {
      es: "Formación comunitaria para la prevención de diferentes formas de violencia.",
      en: "Community training focused on preventing different forms of violence.",
    },
    image: "/assets/regional-magdalena.png",
  },
  {
    id: 6,
    category: {
      es: "Regional",
      en: "Regional",
    },
    location: {
      es: "Bogotá, D.C.",
      en: "Bogotá, D.C.",
    },
    date: {
      es: "6 Agosto, 2026",
      en: "August 6, 2026",
    },
    title: {
      es: "Bienestar Familiar lanza guía para avanzar en la desinstitucionalización",
      en: "Family Welfare launches a guide to advance deinstitutionalization",
    },
    description: {
      es: "Una herramienta para fortalecer el cuidado familiar y comunitario.",
      en: "A tool to strengthen family and community care.",
    },
    image: "/assets/regional-bogota.png",
  },
];

export const services: ServiceItem[] = [
  {
    id: 1,
    title: {
      es: "Chat ICBF",
      en: "ICBF Chat",
    },
    description: {
      es: "Atención en línea para resolver dudas y solicitudes.",
      en: "Online support for questions and requests.",
    },
    icon: "💬",
  },
  {
    id: 2,
    title: {
      es: "Videollamada",
      en: "Video Call",
    },
    description: {
      es: "Atención personalizada mediante videollamada.",
      en: "Personalized support through video calls.",
    },
    icon: "◉",
  },
  {
    id: 3,
    title: {
      es: "Llamada en línea",
      en: "Online Call",
    },
    description: {
      es: "Comunícate con el ICBF de manera virtual.",
      en: "Contact ICBF through an online call.",
    },
    icon: "☎",
  },
  {
    id: 4,
    title: {
      es: "Solicitudes PQRS",
      en: "Requests and Complaints",
    },
    description: {
      es: "Petición, queja, reclamo, sugerencia o solicitud.",
      en: "Requests, complaints, claims and suggestions.",
    },
    icon: "▤",
  },
  {
    id: 5,
    title: {
      es: "Ventanilla de Trámites y Servicios",
      en: "Procedures and Services",
    },
    description: {
      es: "Consulta trámites y servicios disponibles.",
      en: "Explore available procedures and services.",
    },
    icon: "✓",
  },
];

export const programs: ProgramItem[] = [
  {
    id: 1,
    title: {
      es: "Dirección de Primera Infancia",
      en: "Early Childhood Directorate",
    },
    image: "/assets/program-infancia.png",
  },
  {
    id: 2,
    title: {
      es: "Dirección de Infancias y Adolescencias",
      en: "Childhood and Adolescence Directorate",
    },
    image: "/assets/program-adolescencia.png",
  },
  {
    id: 3,
    title: {
      es: "Dirección de Protección Especial",
      en: "Special Protection Directorate",
    },
    image: "/assets/program-especial.png",
  },
  {
    id: 4,
    title: {
      es: "Dirección de Nutrición",
      en: "Nutrition Directorate",
    },
    image: "/assets/program-nutricion.png",
  },
  {
    id: 5,
    title: {
      es: "Dirección de Familias y Comunidades",
      en: "Families and Communities Directorate",
    },
    image: "/assets/program-familias.png",
  },
  {
    id: 6,
    title: {
      es: "Sistema Nacional de Bienestar Familiar",
      en: "National Family Welfare System",
    },
    image: "/assets/program-bienestar.png",
  },
];

export const usefulLinks: LinkItem[] = [
  {
    id: 1,
    title: {
      es: "Transparencia y Acceso a la Información Pública",
      en: "Transparency and Access to Public Information",
    },
    description: {
      es: "Consulta información pública institucional.",
      en: "Access institutional public information.",
    },
    icon: "✓",
  },
  {
    id: 2,
    title: {
      es: "Participa",
      en: "Participation",
    },
    description: {
      es: "Espacios de participación ciudadana.",
      en: "Citizen participation spaces.",
    },
    icon: "👍",
  },
  {
    id: 3,
    title: {
      es: "Rendición de Cuentas",
      en: "Accountability",
    },
    description: {
      es: "Consulta información sobre rendición de cuentas.",
      en: "Access accountability information.",
    },
    icon: "→",
  },
  {
    id: 4,
    title: {
      es: "Sistema Integrado de Gestión",
      en: "Integrated Management System",
    },
    description: {
      es: "Información del sistema de gestión institucional.",
      en: "Institutional management system information.",
    },
    icon: "◉",
  },
  {
    id: 5,
    title: {
      es: "Innovación ICBF",
      en: "ICBF Innovation",
    },
    description: {
      es: "Conoce iniciativas de innovación.",
      en: "Discover innovation initiatives.",
    },
    icon: "✎",
  },
];