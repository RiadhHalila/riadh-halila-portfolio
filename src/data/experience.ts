import type { Lang } from "@/i18n/LanguageContext";

export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  domain: "Finance" | "HR" | "Technology" | "Education";
  points: string[];
}

const experienceEn: ExperienceEntry[] = [
  {
    id: "bct-head-of-service",
    period: "April 2019 to July 2026",
    title: "Head of Accounting Operations Control Service",
    organization: "Central Bank of Tunisia (BCT)",
    location: "Tunis, Tunisia",
    domain: "Finance",
    points: [
      "Piloted a document management platform (GED/SAE) end-to-end from a 11 branch archiving calendar to a live system now used across departments.",
      "Automated bank reconciliation and built an internal RAG assistant for accounting guidance, cutting manual work on two core processes.",
      "Led the department's CSR strategy as designated correspondent and drove DevOps adoption through cross-department training.",
      "Managed fiduciary consolidation and monthly salary transfers to major state institutions, with 100% audit compliance on Tunis Branch operations.",
    ],
  },
  {
    id: "italcar-hr-coordinator",
    period: "January 2015 to March 2019",
    title: "Human Resources Coordinator",
    organization: "ITALCAR-SA",
    location: "Tunisia",
    domain: "HR",
    points: [
      "Drove the HR component of ISO 9001:2015 certification, mapping processes and authoring documentation in QualiproXL.",
      "Managed full HR operations (contracts, onboarding, payroll...) for 120+ employees with 100% compliance.",
      "Ran full-cycle recruitment and designed annual training plans, strengthening workforce capability year over year.",
    ],
  },
  {
    id: "private-math-tutor",
    period: "January 2015 to July 2024",
    title: "Private Mathematics Tutor",
    organization: "Independent / Part-Time",
    location: "Tunisia",
    domain: "Education",
    points: [
      "Built and sustained an independent tutoring practice, retaining students through measurable grade improvement, alongside a full-time career.",
    ],
  },
  {
    id: "gold-phone-teleoperator",
    period: "January 2013 to December 2014",
    title: "Teleoperator, Francophone Customer Relations",
    organization: "Gold Phone Call Center",
    location: "Tunisia",
    domain: "HR",
    points: [
      "Delivered consistent service quality on high-volume commercial calls, building client-relations skills later applied across HR and finance roles.",
    ],
  },
];

const experienceFr: ExperienceEntry[] = [
  {
    id: "bct-head-of-service",
    period: "Avril 2019 à Juillet 2026",
    title: "Chef du service de contrôle des opérations comptables",
    organization: "Banque Centrale de Tunisie (BCT)",
    location: "Tunis, Tunisie",
    domain: "Finance",
    points: [
      "Pilotage de bout en bout d'une plateforme de gestion documentaire (GED/SAE), d'un calendrier d'archivage sur 11 succursales jusqu'à un système opérationnel utilisé par plusieurs services.",
      "Automatisation du rapprochement bancaire et création d'un assistant RAG interne pour l'accompagnement comptable, réduisant le travail manuel sur deux processus clés.",
      "Pilotage de la stratégie RSE du service en tant que correspondant désigné, et promotion de l'adoption du DevOps via des formations transversales.",
      "Gestion de la consolidation fiduciaire et des virements de salaires mensuels vers les grandes institutions publiques, avec 100 % de conformité aux audits sur les opérations de la succursale de Tunis.",
    ],
  },
  {
    id: "italcar-hr-coordinator",
    period: "Janvier 2015 à Mars 2019",
    title: "Coordinateur Ressources Humaines",
    organization: "ITALCAR-SA",
    location: "Tunisie",
    domain: "HR",
    points: [
      "Pilotage du volet RH de la certification ISO 9001:2015, cartographie des processus et rédaction de la documentation dans QualiproXL.",
      "Gestion complète des opérations RH (contrats, intégration, paie...) pour plus de 120 employés avec 100 % de conformité.",
      "Conduite du recrutement de bout en bout et conception des plans de formation annuels, renforçant les compétences des équipes d'année en année.",
    ],
  },
  {
    id: "private-math-tutor",
    period: "Janvier 2015 à Juillet 2024",
    title: "Enseignant particulier de mathématiques",
    organization: "Indépendant / Temps partiel",
    location: "Tunisie",
    domain: "Education",
    points: [
      "Mise en place et développement d'une activité de soutien scolaire indépendante, fidélisant les élèves grâce à une progression mesurable, en parallèle d'une carrière à temps plein.",
    ],
  },
  {
    id: "gold-phone-teleoperator",
    period: "Janvier 2013 à Décembre 2014",
    title: "Téléopérateur, relation client francophone",
    organization: "Gold Phone Call Center",
    location: "Tunisie",
    domain: "HR",
    points: [
      "Maintien d'une qualité de service constante sur des appels commerciaux à fort volume, développant des compétences relationnelles ensuite appliquées aux fonctions RH et finance.",
    ],
  },
];

export const experienceByLang = { en: experienceEn, fr: experienceFr } as const;
export const getExperience = (lang: Lang) => experienceByLang[lang];
export const experience = experienceEn;
