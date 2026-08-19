import { Language } from "./types";

export const translations = {
  es: {
    navigation: {
      home: "Inicio",
      institute: "El Instituto",
      programs: "Programas y Estrategias",
      transparency: "Transparencia y Acceso a la Información Pública",
      services: "Atención y Servicios a la Ciudadanía",
      participate: "Participa",
      hiring: "Contratación",
      news: "Noticias",
    },

    search: {
      placeholder: "Buscar por palabra, trámite o servicio",
      button: "Buscar",
    },

    hero: {
      title: "La patria milagro ya comenzó",
      subtitle:
        "Trabajamos por el bienestar de las niñas, niños, adolescentes y familias de Colombia.",
      button: "Conoce más",
    },

    news: {
      title: "Últimas noticias",
      viewMore: "Ver más noticias",
      readMore: "Leer noticia",
      select: "Seleccionar noticia",
      previous: "Noticia anterior",
      next: "Siguiente noticia",
    },

    services: {
      title: "Atención en línea a la ciudadanía",
      chat: "Chat ICBF",
      video: "Videollamada",
      call: "Llamada en línea",
      requests: "Solicitudes PQRS",
      procedures: "Ventanilla de Trámites y Servicios",
      more: "Más servicios a la ciudadanía",
    },

    wellbeing: {
      title: "Actividades de Bienestar",
      warning:
        "¡Atención! Si has recibido llamadas, correos o mensajes por WhatsApp en nombre del Bienestar Familiar, podrías ser víctima de una estafa.",
      more: "Ver más actividades",
    },

    agenda: {
      title: "Agenda Institucional",
      more: "Más eventos",
    },

    programs: {
      title: "Programas y Estrategias",
      more: "Consultar más programas",
    },

    links: {
      title: "Enlaces de interés",
      more: "Consultar más enlaces",
    },

    contact: {
      title: "Líneas de Atención",
      line141: "Línea 141",
      line141Description:
        "Línea gratuita nacional para protección, emergencia y orientación. Disponible las 24 horas.",
      nationalLine: "Línea gratuita nacional ICBF",
      nationalDescription:
        "Disponible de lunes a viernes de 8:00 a.m. a 5:00 p.m.",
      phone: "PBX",
      phoneDescription:
        "Disponible de lunes a viernes de 8:00 a.m. a 5:00 p.m.",
    },

    institutional: {
      title: "Oferta Institucional",
      description:
        "Consulta información de trámites, programas y servicios de bienestar.",
      button: "Consultar oferta",
    },

    attention: {
      title: "Puntos de Atención",
      description:
        "Direcciones regionales y centros zonales para atención y orientación.",
      button: "Consultar datos de contacto",
    },

    footer: {
      institution:
        "Instituto Colombiano de Bienestar Familiar (ICBF)",
      address:
        "Dirección Sede de la Dirección General: Av. Carrera 68 # 64C - 75, Bogotá, Colombia.",
      contact: "Contacto",
      schedule:
        "Horario de atención: lunes a viernes de 8:00 a.m. a 5:00 p.m.",
      privacy: "Política de Privacidad",
      data: "Política de Tratamiento de Datos Personales",
      editorial: "Política Editorial y de Actualización de Contenidos Web",
      rights: "Todos los derechos reservados - Gobierno de Colombia",
    },
  },

  en: {
    navigation: {
      home: "Home",
      institute: "The Institute",
      programs: "Programs and Strategies",
      transparency: "Transparency and Access to Public Information",
      services: "Citizen Services and Support",
      participate: "Participation",
      hiring: "Procurement",
      news: "News",
    },

    search: {
      placeholder: "Search by keyword, procedure or service",
      button: "Search",
    },

    hero: {
      title: "The miracle of our country has already begun",
      subtitle:
        "We work for the well-being of children, adolescents and families throughout Colombia.",
      button: "Learn more",
    },

    news: {
      title: "Latest News",
      viewMore: "View more news",
      readMore: "Read news",
      select: "Select a news item",
      previous: "Previous news",
      next: "Next news",
    },

    services: {
      title: "Online Citizen Services",
      chat: "ICBF Chat",
      video: "Video Call",
      call: "Online Call",
      requests: "Requests and Complaints",
      procedures: "Procedures and Services",
      more: "More citizen services",
    },

    wellbeing: {
      title: "Well-being Activities",
      warning:
        "Attention! If you have received calls, emails or WhatsApp messages claiming to be from Family Welfare, you may be a victim of fraud.",
      more: "View more activities",
    },

    agenda: {
      title: "Institutional Agenda",
      more: "More events",
    },

    programs: {
      title: "Programs and Strategies",
      more: "View more programs",
    },

    links: {
      title: "Useful Links",
      more: "View more links",
    },

    contact: {
      title: "Contact Lines",
      line141: "Line 141",
      line141Description:
        "National toll-free line for protection, emergencies and guidance. Available 24 hours a day.",
      nationalLine: "ICBF National Toll-Free Line",
      nationalDescription:
        "Available Monday to Friday from 8:00 a.m. to 5:00 p.m.",
      phone: "Main Phone",
      phoneDescription:
        "Available Monday to Friday from 8:00 a.m. to 5:00 p.m.",
    },

    institutional: {
      title: "Institutional Services",
      description:
        "Find information about procedures, programs and welfare services.",
      button: "View services",
    },

    attention: {
      title: "Service Points",
      description:
        "Regional offices and local centers for support and guidance.",
      button: "View contact information",
    },

    footer: {
      institution:
        "Colombian Institute of Family Welfare (ICBF)",
      address:
        "General Directorate Headquarters: Av. Carrera 68 # 64C - 75, Bogotá, Colombia.",
      contact: "Contact",
      schedule:
        "Opening hours: Monday to Friday from 8:00 a.m. to 5:00 p.m.",
      privacy: "Privacy Policy",
      data: "Personal Data Processing Policy",
      editorial: "Editorial and Web Content Update Policy",
      rights: "All rights reserved - Government of Colombia",
    },
  },
};

export const getTranslations = (language: Language) => {
  return translations[language];
};