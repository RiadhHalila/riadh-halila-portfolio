// Central place to edit personal information.
// Anything wrapped in "__PLACEHOLDER__" style strings must be replaced
// before deployment — see README.md "Replacing placeholders".

export const profile = {
  name: "Riadh Halila",
  role: "Business, Data & AI Automation Professional",
  location: "Ottawa, Ontario, Canada",
  tagline: "Business meets Data, AI & Automation.",
  subTagline:
    "Seven years controlling financial and accounting operations at a central bank, now building the data, AI and automation systems that make those same operations faster and more reliable.",
  heroKicker: "Operations-native. AI & Automation-built.",
  email: "riadh_halila@yahoo.com",
  linkedin: "https://linkedin.com/in/riadh-halila-610081ba",
  github: "https://github.com/RiadhHalila",
  githubUsername: "RiadhHalila", // used for the live GitHub repos integration
  resumeUrl: "/resume-riadh-halila.pdf", // drop your PDF resume in /public with this filename
  photo: "/profile-photo.jpg", // drop your headshot in /public with this filename (see README)
  languages: [
    "Arabic",
    "French (professional, TCF Canada C1)",
    "English (professional)",
  ],
} as const;

export const about = {
  eyebrow: "About",
  heading:
    "A career built on understanding how a business actually runs, then automating it.",
  paragraphs: [
    "Over a decade across financial-control and HR operations, four of them managing people processes and seven inside the Central Bank of Tunisia, gave me a close, working understanding of how a business actually runs: where data moves, where it breaks, and where it costs people time.",
    "That vantage point now shapes technical work in Data Analytics, Business Intelligence, Generative AI and intelligent automation, applied to the operations I know best and increasingly to broader business problems.",
    "The goal isn't to leave operations for technology, but to combine the two: someone who can sit with a business or HR process, see exactly where automation and AI create value, and build the solution end to end.",
  ],
  progression: [
    { label: "Finance", detail: "Accounting & Financial Operations Control" },
    { label: "Business", detail: "Process control, verification, reporting" },
    { label: "HR", detail: "Administrative & people operations" },
    { label: "Data & BI", detail: "Power BI, data analysis, dashboards" },
    { label: "AI", detail: "Generative AI, deep learning, computer vision" },
    {
      label: "Automation",
      detail: "n8n, LLM workflows, intelligent pipelines",
    },
  ],
};

export const stats = [
  { value: "7", label: "Years in financial operations control" },
  { value: "4", label: "Years of HR & administrative experience" },
  { value: "3", label: "Academic backgrounds : Finance, Business, IT" },
];
