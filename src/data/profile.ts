// Central place to edit personal information.
// Anything wrapped in "__PLACEHOLDER__" style strings must be replaced
// before deployment — see README.md "Replacing placeholders".

import type { Lang } from "@/i18n/LanguageContext";

const profileBase = {
  name: "Riadh Halila",
  location: "Ottawa, Ontario, Canada",
  email: "riadh_halila@yahoo.com",
  linkedin: "https://linkedin.com/in/riadh-halila-610081ba",
  github: "https://github.com/RiadhHalila",
  githubUsername: "RiadhHalila", // used for the live GitHub repos integration
  photo: "/profile-photo.jpg", // drop your headshot in /public with this filename (see README)
} as const;

const profileEn = {
  ...profileBase,
  role: "Business, Data & AI Automation Professional",
  tagline: "Business meets Data, AI & Automation.",
  subTagline:
    "Seven years controlling financial and accounting operations at a central bank, now building the data, AI and automation systems that make those same operations faster and more reliable.",
  heroKicker: "Operations-native. AI & Automation-built.",
  // drop your English PDF resume in /public with this filename
  resumeUrl: "/resume-riadh-halila-en.pdf",
  languages: [
    "Arabic",
    "French (professional, TCF Canada C1)",
    "English (professional)",
  ],
};

const profileFr = {
  ...profileBase,
  // drop your French PDF resume in /public with this filename
  resumeUrl: "/resume-riadh-halila-fr.pdf",
  role: "Professionnel en Business, Data & Automatisation IA",
  tagline: "Le métier rencontre la Data, l'IA & l'Automatisation.",
  subTagline:
    "Sept ans à contrôler les opérations financières et comptables d'une banque centrale, aujourd'hui à construire les systèmes de données, d'IA et d'automatisation qui rendent ces mêmes opérations plus rapides et plus fiables.",
  heroKicker: "Ancré dans le métier. Construit par l'IA & l'automatisation.",
  languages: [
    "Arabe",
    "Français (professionnel, TCF Canada C1)",
    "Anglais (professionnel)",
  ],
};

export const profileByLang = { en: profileEn, fr: profileFr } as const;
export const getProfile = (lang: Lang) => profileByLang[lang];

// Backward-compatible default export (English)
export const profile = profileEn;

const aboutEn = {
  eyebrow: "About",
  heading:
    "A career built on understanding how a business actually runs, then automating it.",
  paragraphs: [
    "Over a decade across financial-control and HR operations, four of them managing people processes and seven inside the Central Bank of Tunisia, gave me a close, working understanding of how a business actually runs: where data moves, where it breaks, and where it costs people time.",
    "That vantage point now shapes technical work in Data Analytics, Business Intelligence, Generative AI and intelligent automation, applied to the operations I know best and increasingly to broader business problems.",
    "The goal isn't to leave operations for technology, but to combine the two: someone who can sit with a business or HR process, see exactly where automation and AI create value, and build the solution end to end.",
  ],
  progression: [
    { key: "finance", label: "Finance", detail: "Accounting & Financial Operations Control" },
    { key: "business", label: "Business", detail: "Process control, verification, reporting" },
    { key: "hr", label: "HR", detail: "Administrative & people operations" },
    { key: "data", label: "Data & BI", detail: "Power BI, data analysis, dashboards" },
    { key: "ai", label: "AI", detail: "Generative AI, deep learning, computer vision" },
    {
      key: "automation",
      label: "Automation",
      detail: "n8n, LLM workflows, intelligent pipelines",
    },
  ],
};

const aboutFr = {
  eyebrow: "À propos",
  heading:
    "Un parcours construit sur la compréhension du fonctionnement réel d'une entreprise, avant de l'automatiser.",
  paragraphs: [
    "Plus de dix ans dans le contrôle financier et les opérations RH, dont quatre à gérer des processus de gestion du personnel et sept au sein de la Banque Centrale de Tunisie, m'ont donné une compréhension concrète du fonctionnement réel d'une entreprise : où circulent les données, où elles se bloquent, et où elles font perdre du temps.",
    "Ce point de vue façonne aujourd'hui un travail technique en analyse de données, en Business Intelligence, en IA générative et en automatisation intelligente, appliqué aux opérations que je connais le mieux et de plus en plus à des problématiques métier plus larges.",
    "L'objectif n'est pas de quitter le métier pour la technologie, mais de combiner les deux : être capable de s'asseoir avec un processus métier ou RH, d'identifier précisément où l'automatisation et l'IA créent de la valeur, et de construire la solution de bout en bout.",
  ],
  progression: [
    { key: "finance", label: "Finance", detail: "Comptabilité & contrôle des opérations financières" },
    { key: "business", label: "Business", detail: "Contrôle de processus, vérification, reporting" },
    { key: "hr", label: "RH", detail: "Opérations administratives & gestion du personnel" },
    { key: "data", label: "Data & BI", detail: "Power BI, analyse de données, tableaux de bord" },
    { key: "ai", label: "IA", detail: "IA générative, deep learning, vision par ordinateur" },
    {
      key: "automation",
      label: "Automatisation",
      detail: "n8n, workflows LLM, pipelines intelligents",
    },
  ],
};

export const aboutByLang = { en: aboutEn, fr: aboutFr } as const;
export const getAbout = (lang: Lang) => aboutByLang[lang];
export const about = aboutEn;

const statsEn = [
  { value: "7", label: "Years in financial operations control" },
  { value: "4", label: "Years of HR & administrative experience" },
  { value: "3", label: "Academic backgrounds : Finance, Business, IT" },
];

const statsFr = [
  { value: "7", label: "Ans de contrôle des opérations financières" },
  { value: "4", label: "Ans d'expérience RH & administrative" },
  { value: "3", label: "Parcours académiques : Finance, Gestion, Informatique" },
];

export const statsByLang = { en: statsEn, fr: statsFr } as const;
export const getStats = (lang: Lang) => statsByLang[lang];
export const stats = statsEn;
