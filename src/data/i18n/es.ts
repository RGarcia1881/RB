import type { Translations } from "../../types/portfolio";

export const es: Translations = {
  nav: {
    home: "INICIO",
    about: "SOBRE MÍ",
    services: "SERVICIOS",
    resume: "TRAYECTORIA",
    work: "PROYECTOS",
    contact: "CONTACTO",
  },
  themeToggle: {
    toDark: "Cambiar a modo oscuro",
    toLight: "Cambiar a modo claro",
  },
  languageSwitch: "ENGLISH",
  hero: {
    greeting: "HOLA, SOY",
    profession: "INGENIERO EN SISTEMAS COMPUTACIONALES",
    primaryCta: "VER PROYECTOS",
    secondaryCta: "CONTACTO",
    scrollDown: "Desplázate",
  },
  about: {
    eyebrow: "SOBRE MÍ",
    experienceTitle: "5 AÑOS DE EXPERIENCIA CREANDO SOLUCIONES",
    description:
      "Ingeniero en Sistemas Computacionales con más de 5 años de experiencia diseñando, desarrollando y optimizando soluciones tecnológicas. He trabajado en diversos proyectos como aplicaciones móviles y web, sistemas embebidos y arquitecturas en la nube.",
    coreTech: "TECNOLOGÍAS PRINCIPALES",
    familiarTech: "TECNOLOGÍAS FAMILIARES",
  },
  services: {
    eyebrow: "SERVICIOS",
    title: "LO QUE HAGO",
    items: [
      {
        id: "web-design",
        icon: "bx-palette",
        title: "Diseño Web",
        description:
          "Diseño de sitios atractivos y modernos con navegación intuitiva y enfoque en experiencia de usuario.",
      },
      {
        id: "frontend",
        icon: "bx-code-alt",
        title: "Frontend",
        description:
          "Interfaces modernas, accesibles y responsivas construidas con React, TypeScript y Tailwind CSS.",
      },
      {
        id: "backend",
        icon: "bx-data",
        title: "Backend",
        description:
          "APIs escalables y servidores con Node.js, Django o arquitecturas serverless en la nube.",
      },
      {
        id: "mobile",
        icon: "bx-mobile-alt",
        title: "Aplicaciones Móviles",
        description:
          "Apps multiplataforma de alto rendimiento desarrolladas con React Native y Flutter.",
      },
      {
        id: "project-planning",
        icon: "bx-calendar-check",
        title: "Gestión de Proyectos",
        description:
          "Planificación de sprints, estimaciones técnicas y coordinación efectiva de equipos de desarrollo.",
      },
      {
        id: "training",
        icon: "bx-chalkboard",
        title: "Capacitación",
        description:
          "Talleres personalizados y mentoría práctica en stacks y herramientas de desarrollo modernas.",
      },
    ],
  },
  resume: {
    eyebrow: "TRAYECTORIA",
    title: "EXPERIENCIA ACADÉMICA",
    awardsTitle: "PREMIOS Y RECONOCIMIENTOS",
    education: [
      {
        institution: "INSTITUTO POLITÉCNICO NACIONAL",
        detail: "ESCUELA SUPERIOR DE CÓMPUTO (ESCOM)",
        title: "Ingeniero en Sistemas Computacionales",
        period: "AGO 2020 - DIC 2025",
      },
      {
        institution: "INSTITUTO POLITÉCNICO NACIONAL",
        detail: "C.E.C.Y.T. NO. 9: JUAN DE DIOS BÁTIZ",
        title: "Técnico en Programación",
        period: "AGO 2016 - AGO 2020",
      },
    ],
    awards: [
      {
        title: "1ER LUGAR – MEJOR PROYECTO DE E-COMMERCE | EXPO BÁTIZ 2018",
        description:
          "Premio por desarrollar una plataforma de comercio electrónico innovadora con pasarelas de pago integradas e interfaz responsiva.",
      },
      {
        title: "2DO LUGAR – MEJOR PROYECTO TECNOLÓGICO | EXPO BÁTIZ 2019",
        description:
          "Reconocimiento por crear una aplicación web de seguridad familiar con monitoreo en tiempo real y alertas de emergencia.",
      },
    ],
  },
  work: {
    eyebrow: "PROYECTOS",
    title: "HECHOS CON PASIÓN",
    viewOnGithub: "Ver en GitHub",
    categories: {
      All: "Todos",
      "UI/UX": "UI/UX",
      Analytics: "Análisis",
      "Machine Learning": "Machine Learning",
    },
    projects: {
      studyeasy: {
        description:
          "Plataforma educativa diseñada para optimizar hábitos de estudio con una interfaz clara y centrada en el estudiante.",
      },
      banklytics: {
        description:
          "Sistema distribuido de análisis financiero para procesar, monitorear y visualizar métricas bancarias en tiempo real.",
      },
      "water-status": {
        description:
          "Modelo basado en redes neuronales para clasificar y evaluar la calidad del agua a partir de parámetros fisicoquímicos.",
      },
    },
  },
  contact: {
    eyebrow: "CONTACTO",
    title: "HABLEMOS",
    placeholders: {
      name: "Nombre",
      email: "Correo electrónico",
      message: "Mensaje",
    },
    send: "ENVIAR MENSAJE",
    sending: "ENVIANDO...",
    successMessage: "¡Mensaje enviado con éxito! Te responderé pronto.",
    errorMessage:
      "Hubo un error al enviar el mensaje. Inténtalo nuevamente o escríbeme por correo.",
    downloadCv: "Descargar CV (ES)",
    location: "Ciudad de México, MX",
  },
  footer: {
    socialHeading: "DALE UN VISTAZO A MI MUNDO",
    rights: "Todos los derechos reservados.",
    builtWith: "Hecho con React, TypeScript y Tailwind CSS.",
    backToTop: "Volver arriba",
  },
};
