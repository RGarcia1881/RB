import { IMAGES } from "../assets/images";
import type {
  CoreSkill,
  FamiliarTech,
  ProjectCategory,
  ProjectItem,
} from "../types/portfolio";

export const CORE_SKILLS: CoreSkill[] = [
  { label: "HTML5", percent: 95 },
  { label: "JS / TS", percent: 85 },
  { label: "CSS", percent: 80 },
  { label: "C", percent: 80 },
  { label: "PYTHON", percent: 95 },
  { label: "SQL", percent: 85 },
  { label: "REACT / RN", percent: 80 },
  { label: "AWS", percent: 80 },
];

export const FAMILIAR_TECHNOLOGIES: FamiliarTech[] = [
  { name: "Django", icon: "bxl-django" },
  { name: "Arduino", icon: "bxl-arduino" },
  { name: "Embedded Systems", icon: "bx-chip" },
  { name: "iOS / Apple", icon: "bxl-apple" },
  { name: "Android", icon: "bxl-android" },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "UI/UX",
  "Analytics",
  "Machine Learning",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "studyeasy",
    title: "StudyEasy",
    image: IMAGES.projects.studyeasy,
    category: "UI/UX",
    link: "https://github.com/RGarcia1881/StudyEasy.git",
    tags: ["UI/UX", "Web App", "Education"],
  },
  {
    id: "banklytics",
    title: "Banklytics",
    image: IMAGES.projects.banklytics,
    category: "Analytics",
    link: "https://github.com/dfrancohdez/proyecto-distribuidos.git",
    tags: ["Distributed Systems", "Data Analytics", "Dashboard"],
  },
  {
    id: "water-status",
    title: "Water Status",
    image: IMAGES.projects.waterStatus,
    category: "Machine Learning",
    link: "https://github.com/RGarcia1881/NeuronalNet.git",
    tags: ["Neural Networks", "Python", "Classification"],
  },
];
