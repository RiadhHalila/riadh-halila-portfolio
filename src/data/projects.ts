export type ProjectCategory =
  | "AI & Machine Learning"
  | "Data & BI"
  | "Automation"
  | "Finance"
  | "Web Development";

export interface WorkflowStep {
  label: string;
}

export interface ProjectResult {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  categories: ProjectCategory[];
  featured: boolean;
  technologies: string[];
  problem: string;
  objective: string;
  solution: string;
  contribution: string;
  results: ProjectResult[];
  workflow?: WorkflowStep[];
  repoUrl: string | null; // set to a real GitHub URL when available
  demoUrl: string | null; // set to a real live-demo URL when available
  image: string | null; // path under /public/projects/<slug>/, or null to use the generated placeholder card
  gallery?: string[]; // additional screenshot paths under /public/projects/<slug>/, shown in the detail modal
  githubStars: number | null;
}

// IMPORTANT: repository/demo URLs and screenshots are left as placeholders
// (null) until real links are supplied. See README.md → "Adding projects".
export const projects: Project[] = [
  {
    slug: "bank-reconciliation-automation",
    title: "Bank Reconciliation Automation",
    tagline:
      "An n8n + local LLM pipeline that automates bank reconciliation end to end.",
    categories: ["Automation", "Finance", "AI & Machine Learning"],
    featured: true,
    technologies: [
      "n8n",
      "Qwen (Ollama)",
      "JavaScript",
      "Notion API",
      "Workflow Automation",
    ],
    problem:
      "Bank reconciliation is a recurring, manual accounting task: statements arrive as PDFs, figures follow local formatting conventions, and matching entries against the ledger is repetitive and error-prone work.",
    objective:
      "Automate the reconciliation process end to end, from raw PDF bank statement to matched, reviewable output, using a local, free automation stack rather than manual line-by-line checking.",
    solution:
      "An n8n workflow ingests PDF bank statements, extracts figures with a locally-run Qwen model via Ollama, and normalizes Tunisian/French number formatting (space as thousands separator, comma as decimal) and accounting sign conventions before running the matching logic. Matched and unmatched entries are written out for review.",
    contribution:
      "Designed the end-to-end workflow architecture, wrote the JavaScript matching logic, handled the accounting-specific formatting and debit/credit conventions, and iterated on the pipeline through a full technical audit and correction pass.",
    results: [
      { label: "Stack cost", value: "Fully local & free (n8n + Ollama)" },
      { label: "Manual matching", value: "Automated" },
    ],
    workflow: [
      { label: "Bank statement (PDF)" },
      { label: "n8n ingestion" },
      { label: "Qwen (Ollama) extraction" },
      { label: "Formatting & sign normalization" },
      { label: "Reconciliation matching logic" },
      { label: "Reviewable output" },
    ],
    repoUrl: "https://github.com/RiadhHalila/rapprochement-Bancaire-n8n",
    demoUrl: null,
    image: null,
    githubStars: null,
  },
  {
    slug: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    tagline:
      "A Power BI project turning customer behaviour data into a churn early-warning system.",
    categories: ["Data & BI"],
    featured: true,
    technologies: [
      "Power BI",
      "DAX",
      "Data Visualization",
      "Business Intelligence",
    ],
    problem:
      "Raw customer data rarely tells a business which customers are at risk of leaving, or why the signal is buried across usage, billing and engagement fields.",
    objective:
      "Build an interactive Business Intelligence dashboard that surfaces churn indicators and customer-behaviour KPIs in a way decision-makers can act on directly.",
    solution:
      "A Power BI dashboard combining KPI cards, cohort and trend visuals, and drill-down filtering to move from a high-level churn rate down to the specific segments and behaviours driving it.",
    contribution:
      "Data modeling, DAX measures, dashboard design and the analytical narrative connecting KPIs to business decisions.",
    results: [{ label: "Output", value: "Interactive executive dashboard" }],
    repoUrl: "https://github.com/RiadhHalila/Customer-Churn-Analysis",
    demoUrl: null,
    image: "/projects/churn.jpg",
    githubStars: null,
  },
  {
    slug: "medical-bi-dashboard",
    title: "Medical BI Dashboard",
    tagline:
      "A healthcare KPI dashboard built for at-a-glance, data-driven monitoring.",
    categories: ["Data & BI"],
    featured: false,
    technologies: ["Power BI", "Business Intelligence", "Data Visualization"],
    problem:
      "Healthcare KPIs are often reviewed manually or across disconnected reports, slowing down decision support.",
    objective:
      "Consolidate key healthcare metrics into a single interactive dashboard for faster monitoring.",
    solution:
      "A Power BI dashboard with KPI monitoring and interactive visualization built for clear, fast reading.",
    contribution: "Dashboard design, KPI selection and data visualization.",
    results: [
      { label: "Output", value: "Interactive healthcare KPI dashboard" },
    ],
    repoUrl: "https://github.com/RiadhHalila/Dashboard-Power-BI-Medical",
    demoUrl: null,
    image: null,
    githubStars: null,
  },
  {
    slug: "glioma-detection",
    title: "Glioma Detection — Medical Image Segmentation",
    tagline:
      "A deep learning segmentation model for brain tumor imaging, reaching a 0.90 Dice score.",
    categories: ["AI & Machine Learning"],
    featured: true,
    technologies: [
      "Python",
      "Deep Learning",
      "Computer Vision",
      "BRATS Dataset",
      "Image Segmentation",
    ],
    problem:
      "Manual segmentation of glioma regions in MRI scans is time-consuming and requires specialist review a well-studied academic testbed for medical computer vision.",
    objective:
      "Train and evaluate a deep learning segmentation model on the BRATS dataset as an applied AI / computer-vision project.",
    solution:
      "A segmentation pipeline trained on the BRATS dataset, evaluated using the Dice coefficient as the primary performance metric.",
    contribution: "Model development, training pipeline and evaluation.",
    results: [{ label: "Dice score", value: "≈ 0.90" }],
    repoUrl: "https://github.com/RiadhHalila/GliomaVision-DDIM",
    demoUrl: null,
    image: null,
    githubStars: null,
  },
  {
    slug: "ai-art-gallery",
    title: "AI Art Gallery",
    tagline:
      "A React + Firebase gallery built to showcase AI-generated artwork.",
    categories: ["Web Development", "AI & Machine Learning"],
    featured: false,
    technologies: ["React", "Firebase", "Generative AI"],
    problem:
      "AI-generated artwork needs a clean, fast interface to be browsed and shared meaningfully.",
    objective:
      "Build a full-stack gallery application to display and manage AI-generated artwork.",
    solution:
      "A React front end backed by Firebase, focused on clean UI/UX for browsing generated artwork.",
    contribution:
      "Full-stack development, front-end UI, Firebase integration and data structure.",
    results: [{ label: "Output", value: "Full-stack React/Firebase web app" }],
    repoUrl: "https://github.com/RiadhHalila/AI-Art-Gallery",
    demoUrl: null,
    image: null,
    githubStars: null,
  },
  {
    slug: "realvisxl-v4-ai-photography-studio",
    title: "AI Photography Studio: LLM-Powered Photorealism",
    tagline:
      "An LLM-driven pipeline pairing LLaMA 3 prompt engineering with SDXL for photorealistic image generation.",
    categories: ["AI & Machine Learning"],
    featured: false,
    technologies: [
      "Python",
      "PyTorch",
      "LLaMA 3 (Groq API)",
      "Stable Diffusion XL",
      "Gradio",
    ],
    problem:
      "Turning simple user ideas into professional-grade photorealistic images requires detailed technical prompting and a rendering pipeline most users don't have the expertise to build themselves.",
    objective:
      "Build an AI image generation pipeline that automatically expands basic prompts into technically detailed ones and renders them with high photorealistic fidelity.",
    solution:
      "A prompt expansion agent using LLaMA 3 via Groq transforms basic descriptions into technically dense prompts covering lighting, lens specs and skin textures, which are then rendered by RealVisXL v4.0 (SDXL) with VAE slicing and tiling for high-res generation on mid-range hardware, all wrapped in a Gradio interface.",
    contribution:
      "Full pipeline development, LLM prompt engineering agent, SDXL image generation integration, hardware optimization and Gradio interface.",
    results: [
      { label: "Output", value: "Python/Gradio AI image generation pipeline" },
    ],
    repoUrl: "https://github.com/RiadhHalila/RealvisXL_V4_Project",
    demoUrl: null,
    image: null,
    githubStars: null,
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI & Machine Learning",
  "Data & BI",
  "Automation",
  "Finance",
  "Web Development",
];
