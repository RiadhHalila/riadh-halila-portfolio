import type { Lang } from '@/i18n/LanguageContext'

export interface Certification {
  title: string
  issuer: string
  date: string
  url?: string
  image?: string // path under /public/certifications, shown as a credential thumbnail
}

// Add new certifications by appending to both language arrays below.
const certificationsEn: Certification[] = [
  {
    title: 'OCI 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    date: 'October 2025',
    image: '/images/certifications/oci-generative-ai-professional.jpg',
  },
  {
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'October 2025',
    image: '/images/certifications/oci-ai-foundations-associate.jpg',
  },
  {
    title: 'Building LLM Applications with Prompt Engineering',
    issuer: 'NVIDIA',
    date: 'July 2026',
    image: '/images/certifications/nvidia-llm-prompt-engineering.jpg',
  },
  {
    title: 'Generative AI with Diffusion Models',
    issuer: 'NVIDIA',
    date: 'December 2025',
    image: '/images/certifications/nvidia-diffusion-models.jpg',
  },
  {
    title: 'Applications of AI for Predictive Maintenance',
    issuer: 'NVIDIA',
    date: 'December 2025',
    image: '/images/certifications/nvidia-predictive-maintenance.jpg',
  },
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    date: 'October 2025',
    image: '/images/certifications/nvidia-fundamentals-deep-learning.jpg',
  },
]

const certificationsFr: Certification[] = [
  {
    title: 'OCI 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    date: 'Octobre 2025',
    image: '/images/certifications/oci-generative-ai-professional.jpg',
  },
  {
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Octobre 2025',
    image: '/images/certifications/oci-ai-foundations-associate.jpg',
  },
  {
    title: 'Building LLM Applications with Prompt Engineering',
    issuer: 'NVIDIA',
    date: 'Juillet 2026',
    image: '/images/certifications/nvidia-llm-prompt-engineering.jpg',
  },
  {
    title: 'Generative AI with Diffusion Models',
    issuer: 'NVIDIA',
    date: 'Décembre 2025',
    image: '/images/certifications/nvidia-diffusion-models.jpg',
  },
  {
    title: 'Applications of AI for Predictive Maintenance',
    issuer: 'NVIDIA',
    date: 'Décembre 2025',
    image: '/images/certifications/nvidia-predictive-maintenance.jpg',
  },
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    date: 'Octobre 2025',
    image: '/images/certifications/nvidia-fundamentals-deep-learning.jpg',
  },
]

export const certificationsByLang = { en: certificationsEn, fr: certificationsFr } as const
export const getCertifications = (lang: Lang) => certificationsByLang[lang]
export const certifications = certificationsEn
