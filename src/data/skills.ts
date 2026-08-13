export interface SkillGroup {
  domain: string;
  code: string; // short ledger-style code shown next to the group
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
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
