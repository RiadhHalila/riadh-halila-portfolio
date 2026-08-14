import type { Lang } from "@/i18n/LanguageContext";

export interface SkillGroup {
  domain: string;
  code: string; // short ledger-style code shown next to the group
  skills: string[];
}

const skillGroupsEn: SkillGroup[] = [
  {
    domain: "Business & Finance",
    code: "FIN",
    skills: [
      "Accounting",
      "Financial operations",
      "Accounting control",
      "Financial analysis",
      "Business processes",
    ],
  },
  {
    domain: "Human Resources",
    code: "HR",
    skills: ["HR operations", "Administration", "Recruitment / HR processes"],
  },
  {
    domain: "Data & BI",
    code: "BI",
    skills: [
      "Power BI",
      "Data analysis",
      "Data visualization",
      "Business intelligence",
    ],
  },
  {
    domain: "AI & Machine Learning",
    code: "AI",
    skills: [
      "Generative AI",
      "Machine learning",
      "Deep learning",
      "Computer vision",
      "NLP",
      "RAG",
    ],
  },
  {
    domain: "Automation",
    code: "AUTO",
    skills: ["n8n", "AI workflows", "Process automation", "LLM integration"],
  },
  {
    domain: "Development",
    code: "DEV",
    skills: [
      "Python",
      "React",
      "JavaScript / TypeScript",
      "Firebase",
      "Streamlit",
      "FastAPI",
      "Angular",
      "Node.js",
      "Web development",
    ],
  },
];

const skillGroupsFr: SkillGroup[] = [
  {
    domain: "Business & Finance",
    code: "FIN",
    skills: [
      "Comptabilité",
      "Opérations financières",
      "Contrôle comptable",
      "Analyse financière",
      "Processus métier",
    ],
  },
  {
    domain: "Ressources Humaines",
    code: "RH",
    skills: ["Opérations RH", "Administration", "Recrutement / processus RH"],
  },
  {
    domain: "Data & BI",
    code: "BI",
    skills: [
      "Power BI",
      "Analyse de données",
      "Visualisation de données",
      "Business intelligence",
    ],
  },
  {
    domain: "IA & Machine Learning",
    code: "IA",
    skills: [
      "IA générative",
      "Machine learning",
      "Deep learning",
      "Vision par ordinateur",
      "NLP",
      "RAG",
    ],
  },
  {
    domain: "Automatisation",
    code: "AUTO",
    skills: ["n8n", "Workflows IA", "Automatisation des processus", "Intégration LLM"],
  },
  {
    domain: "Développement",
    code: "DEV",
    skills: [
      "Python",
      "React",
      "JavaScript / TypeScript",
      "Firebase",
      "Streamlit",
      "FastAPI",
      "Angular",
      "Node.js",
      "Développement web",
    ],
  },
];

export const skillGroupsByLang = { en: skillGroupsEn, fr: skillGroupsFr } as const;
export const getSkillGroups = (lang: Lang) => skillGroupsByLang[lang];
export const skillGroups = skillGroupsEn;
