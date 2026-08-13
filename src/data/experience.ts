export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  domain: "Finance" | "HR" | "Technology" | "Education";
  points: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "bct-head-of-service",
    period: "April 2019 — July 2026",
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
    period: "January 2015 — March 2019",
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
    period: "January 2015 — July 2024",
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
    period: "January 2013 — December 2014",
    title: "Teleoperator, Francophone Customer Relations",
    organization: "Gold Phone Call Center",
    location: "Tunisia",
    domain: "HR",
    points: [
      "Delivered consistent service quality on high-volume commercial calls, building client-relations skills later applied across HR and finance roles.",
    ],
  },
];
