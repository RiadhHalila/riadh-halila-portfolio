import type { Lang } from '@/i18n/LanguageContext'

export interface EducationEntry {
  degree: string
  field: string
  institution: string
  period: string
  /** Canadian equivalency, as determined by a WES course-by-course credential evaluation. */
  equivalency?: string
}

const educationEn: EducationEntry[] = [
  {
    degree: 'National Engineering Degree',
    field: 'Software Engineering',
    institution: 'École Supérieure d’Ingénieurs et des Études Technologiques (ESIET-UAS)',
    period: 'Expected 2027 (in progress)',
    equivalency: 'Two years of undergraduate study',
  },
  {
    degree: "Bachelor's Degree",
    field: 'Information and Communication Technologies — IoT Networks',
    institution: 'Université Virtuelle de Tunis',
    period: '2024',
    equivalency: 'Bachelor’s degree in Information and Communication Technologies',
  },
  {
    degree: "Bachelor's Degree",
    field: 'Business Administration',
    institution: 'Institut Supérieur des Études Technologiques de Charguia',
    period: '2021',
    equivalency: "Bachelor's degree (four years)",
  },
  {
    degree: 'Diploma of College Studies (DEC)',
    field: 'Accounting and Finance',
    institution: 'Centre Sectoriel de Formation aux Métiers du Tertiaire de Gammarth',
    period: '2015',
    equivalency: 'Diploma (two years)',
  },
]

const educationFr: EducationEntry[] = [
  {
    degree: "Diplôme National d'Ingénieur",
    field: 'Génie Logiciel',
    institution: 'École Supérieure d’Ingénieurs et des Études Technologiques (ESIET-UAS)',
    period: 'Prévu en 2027 (en cours)',
    equivalency: 'Deux ans d’études de premier cycle',
  },
  {
    degree: 'Licence',
    field: 'Technologies de l’Information et de la Communication — Réseaux IoT',
    institution: 'Université Virtuelle de Tunis',
    period: '2024',
    equivalency: 'Baccalauréat en technologies de l’information et de la communication',
  },
  {
    degree: 'Licence',
    field: 'Administration des Affaires',
    institution: 'Institut Supérieur des Études Technologiques de Charguia',
    period: '2021',
    equivalency: 'Baccalauréat (quatre ans)',
  },
  {
    degree: "Diplôme d'Études Collégiales (DEC)",
    field: 'Comptabilité et Finance',
    institution: 'Centre Sectoriel de Formation aux Métiers du Tertiaire de Gammarth',
    period: '2015',
    equivalency: 'Diploma (deux ans)',
  },
]

export const educationByLang = { en: educationEn, fr: educationFr } as const
export const getEducation = (lang: Lang) => educationByLang[lang]
export const education = educationEn
