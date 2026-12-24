import type { Translations } from "../../types/portfolio";

export const en: Translations = {
  nav: {
    home: "HOME",
    about: "ABOUT",
    services: "SERVICES",
    resume: "RESUME",
    work: "WORK",
    contact: "CONTACT",
  },
  themeToggle: {
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },
  languageSwitch: "ESPAÑOL",
  hero: {
    greeting: "HI, I'M",
    profession: "COMPUTER SYSTEMS ENGINEER",
    primaryCta: "VIEW WORK",
    secondaryCta: "CONTACT ME",
    scrollDown: "Scroll down",
  },
  about: {
    eyebrow: "ABOUT ME",
    experienceTitle: "5 YEARS OF EXPERIENCE CODING SOLUTIONS",
    description:
      "Computer Systems Engineer with 5+ years of experience designing, developing, and optimizing technology solutions. I have worked on diverse projects including mobile and web applications, embedded systems, and cloud architectures.",
    coreTech: "CORE TECHNOLOGIES",
    familiarTech: "FAMILIAR TECHNOLOGIES",
  },
  services: {
    eyebrow: "SERVICES",
    title: "WHAT I DO",
    items: [
      {
        id: "web-design",
        icon: "bx-palette",
        title: "Web Design",
        description:
          "Designing attractive websites with modern layouts, intuitive navigation, and strong UX focus.",
      },
      {
        id: "frontend",
        icon: "bx-code-alt",
        title: "Frontend",
        description:
          "Building modern, accessible, and responsive interfaces using React, TypeScript, and Tailwind CSS.",
      },
      {
        id: "backend",
        icon: "bx-data",
        title: "Backend",
        description:
          "Designing scalable APIs and server logic using Node.js, Django, or cloud serverless stacks.",
      },
      {
        id: "mobile",
        icon: "bx-mobile-alt",
        title: "Mobile App Development",
        description:
          "High-performance cross-platform mobile apps built with React Native and Flutter.",
      },
      {
        id: "project-planning",
        icon: "bx-calendar-check",
        title: "Project Planning",
        description:
          "Efficient sprint planning, technical estimation, and seamless engineering team coordination.",
      },
      {
        id: "training",
        icon: "bx-chalkboard",
        title: "Training Programs",
        description:
          "Personalized workshops and hands-on mentoring in modern tech stacks and engineering tools.",
      },
    ],
  },
  resume: {
    eyebrow: "RESUME",
    title: "ACADEMIC BACKGROUND",
    awardsTitle: "AWARDS & RECOGNITIONS",
    education: [
      {
        institution: "INSTITUTO POLITÉCNICO NACIONAL",
        detail: "ESCUELA SUPERIOR DE CÓMPUTO (ESCOM)",
        title: "Computer Systems Engineer",
        period: "AUG 2020 - DEC 2025",
      },
      {
        institution: "INSTITUTO POLITÉCNICO NACIONAL",
        detail: "C.E.C.Y.T. NO. 9: JUAN DE DIOS BÁTIZ",
        title: "Programming Technician",
        period: "AUG 2016 - AUG 2020",
      },
    ],
    awards: [
      {
        title: "1ST PLACE – BEST E-COMMERCE PROJECT | EXPO BÁTIZ 2018",
        description:
          "Awarded for developing an innovative e-commerce platform with integrated payment gateways and responsive UI.",
      },
      {
        title: "2ND PLACE – BEST TECHNOLOGICAL PROJECT | EXPO BÁTIZ 2019",
        description:
          "Recognized for creating a family security web app with real-time monitoring and emergency alert features.",
      },
    ],
  },
  work: {
    eyebrow: "PROJECTS",
    title: "CRAFTED WITH PASSION",
    viewOnGithub: "View on GitHub",
    categories: {
      All: "All",
      "UI/UX": "UI/UX",
      Analytics: "Analytics",
      "Machine Learning": "Machine Learning",
    },
    projects: {
      studyeasy: {
        description:
          "Educational platform crafted to streamline study habits with a clean, student-centered interface.",
      },
      banklytics: {
        description:
          "Distributed financial analytics system designed to process, monitor, and visualize banking metrics in real time.",
      },
      "water-status": {
        description:
          "Neural network model built to classify and evaluate water quality from physicochemical parameters.",
      },
    },
  },
  contact: {
    eyebrow: "CONTACT",
    title: "GET IN TOUCH",
    placeholders: {
      name: "Name",
      email: "Email",
      message: "Message",
    },
    send: "SEND MESSAGE",
    sending: "SENDING...",
    successMessage: "Message sent successfully! I'll get back to you soon.",
    errorMessage:
      "Something went wrong sending your message. Please try again or email me directly.",
    downloadCv: "Download CV (EN)",
    location: "Mexico City, MX",
  },
  footer: {
    socialHeading: "BEHIND THE SCENES",
    rights: "All rights reserved.",
    builtWith: "Built with React, TypeScript & Tailwind CSS.",
    backToTop: "Back to top",
  },
};
