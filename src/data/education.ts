export interface EducationEntry {
  degree: string
  field: string
  institution: string
  period: string
  note?: string
}

export const education: EducationEntry[] = [
  {
    degree: 'National Engineering Degree',
    field: 'Software Engineering',
    institution: 'École Supérieure d\u2019Ingénieurs et des Études Technologiques (ESIET-UAS)',
    period: 'Expected 2027 (in progress)',
  },
  {
    degree: "Bachelor's Degree",
    field: 'Information and Communication Technologies — IoT Networks',
    institution: 'Université Virtuelle de Tunis',
    period: '2024',
    note: 'WES Canada Equivalency: Bachelor\u2019s degree in Information and Communication Technologies',
  },
  {
    degree: "Bachelor's Degree",
    field: 'Business Administration',
    institution: 'Institut Supérieur des Études Technologiques de Charguia',
    period: '2021',
  },
  {
    degree: 'Diploma of College Studies (DEC)',
    field: 'Accounting and Finance',
    institution: 'Centre Sectoriel de Formation aux Métiers du Tertiaire de Gammarth',
    period: '2015',
  },
]
