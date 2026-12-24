export type Language = "es" | "en";

export type Theme = "light" | "dark";

export type SectionId =
  | "home"
  | "about"
  | "services"
  | "resume"
  | "work"
  | "contact";

export type ProjectCategory = "All" | "UI/UX" | "Analytics" | "Machine Learning";

export interface CoreSkill {
  label: string;
  percent: number;
}

export interface FamiliarTech {
  name: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  detail: string;
  title: string;
  period: string;
}

export interface AwardItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  image: string;
  category: Exclude<ProjectCategory, "All">;
  link: string;
  tags: string[];
}

export interface ProjectCopy {
  description: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface Translations {
  nav: Record<SectionId, string>;
  themeToggle: {
    toDark: string;
    toLight: string;
  };
  languageSwitch: string;
  hero: {
    greeting: string;
    profession: string;
    primaryCta: string;
    secondaryCta: string;
    scrollDown: string;
  };
  about: {
    eyebrow: string;
    experienceTitle: string;
    description: string;
    coreTech: string;
    familiarTech: string;
  };
  services: {
    eyebrow: string;
    title: string;
    items: ServiceItem[];
  };
  resume: {
    eyebrow: string;
    title: string;
    awardsTitle: string;
    education: EducationItem[];
    awards: AwardItem[];
  };
  work: {
    eyebrow: string;
    title: string;
    viewOnGithub: string;
    categories: Record<ProjectCategory, string>;
    projects: Record<string, ProjectCopy>;
  };
  contact: {
    eyebrow: string;
    title: string;
    placeholders: {
      name: string;
      email: string;
      message: string;
    };
    send: string;
    sending: string;
    successMessage: string;
    errorMessage: string;
    downloadCv: string;
    location: string;
  };
  footer: {
    socialHeading: string;
    rights: string;
    builtWith: string;
    backToTop: string;
  };
}
