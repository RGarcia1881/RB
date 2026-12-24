import { IMAGES } from "../assets/images";
import type { Language, SectionId, SocialLink } from "../types/portfolio";

export const SITE_CONFIG = {
  author: "Raúl Bautista",
  brandName: "RAÚL BAUTISTA",
  formspreeEndpoint: "https://formspree.io/f/xqabpqpe",
  contact: {
    phoneDisplay: "56 - 3035 - 0916",
    whatsappHref: "https://wa.me/525630350916",
    email: "rgb101001@gmail.com",
    emailHref: "mailto:rgb101001@gmail.com",
  },
  cvFiles: {
    es: "/cv/RBautistaCVEsp.pdf",
    en: "/cv/RBautistaCVEng.pdf",
  } satisfies Record<Language, string>,
  logos: {
    light: IMAGES.logoLight,
    dark: IMAGES.logoDark,
  },
  sectionIds: [
    "home",
    "about",
    "services",
    "resume",
    "work",
    "contact",
  ] satisfies SectionId[],
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/homin_us_nocturna/",
      icon: "bxl-instagram",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/raúl-bautista-858b20264/",
      icon: "bxl-linkedin-square",
    },
    {
      name: "GitHub",
      href: "https://github.com/RGarcia1881",
      icon: "bxl-github",
    },
  ] satisfies SocialLink[],
} as const;
