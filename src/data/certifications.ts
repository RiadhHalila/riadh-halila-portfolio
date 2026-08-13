export interface Certification {
  title: string
  issuer: string
  date: string
  url?: string
  image?: string // path under /public/certifications, shown as a credential thumbnail
}

// Add new certifications by appending to this array.
export const certifications: Certification[] = [
  {
    title: 'OCI 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    date: 'October 2025',
    image: '/certifications/oci-generative-ai-professional.jpg',
  },
  {
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'October 2025',
    image: '/certifications/oci-ai-foundations-associate.jpg',
  },
  {
    title: 'Building LLM Applications with Prompt Engineering',
    issuer: 'NVIDIA',
    date: 'July 2026',
    image: '/certifications/nvidia-llm-prompt-engineering.jpg',
  },
  {
    title: 'Generative AI with Diffusion Models',
    issuer: 'NVIDIA',
    date: 'December 2025',
    image: '/certifications/nvidia-diffusion-models.jpg',
  },
  {
    title: 'Applications of AI for Predictive Maintenance',
    issuer: 'NVIDIA',
    date: 'December 2025',
    image: '/certifications/nvidia-predictive-maintenance.jpg',
  },
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    date: 'October 2025',
    image: '/certifications/nvidia-fundamentals-deep-learning.jpg',
  },
]
