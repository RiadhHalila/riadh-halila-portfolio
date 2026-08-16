import type { Lang } from "@/i18n/LanguageContext";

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
  githubStars: number | null;
}

const projectsEn: Project[] = [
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
    githubStars: null,
  },
  {
    slug: "facture-ia",
    title: "Facture IA: Supplier Invoice Control & Validation",
    tagline:
      "An AI assistant that extracts, structures and audits supplier invoices, flagging duplicates, altered bank details and inconsistent amounts.",
    categories: ["AI & Machine Learning", "Automation", "Finance"],
    featured: true,
    technologies: [
      "Next.js",
      "Supabase",
      "NVIDIA NIM",
      "Nemotron-OCR v2",
      "GLM-5.2",
      "Anomaly Detection",
    ],
    problem:
      "Supplier invoice control is a financial-control blind spot: invoices arrive as scanned PDFs or images, key fields have to be re-typed by hand, and the checks that actually prevent fraud or payment errors, such as duplicate invoices, changed bank details, or amounts that don't match the PO, are easy to miss under volume.",
    objective:
      "Build an assistant that turns raw invoice documents into structured, verified data, and automatically surfaces the anomalies a financial controller would otherwise have to catch manually.",
    solution:
      "A Next.js app backed by Supabase ingests invoice documents, runs OCR extraction through NVIDIA NIM's Nemotron-OCR v2 to pull structured fields (supplier, amounts, bank details, invoice number, dates), then passes that data through GLM-5.2 for validation and anomaly detection: duplicate invoices, changed bank account details versus the supplier's known record, and amounts inconsistent with expected values.",
    contribution:
      "Full-stack development end to end: Next.js front end, Supabase data model, the OCR extraction pipeline, and the validation/anomaly-detection logic, applying the same control mindset used in manual financial-operations review.",
    results: [
      { label: "Extraction", value: "Structured data from scanned invoices" },
      {
        label: "Controls automated",
        value: "Duplicates, bank detail changes, amount inconsistencies",
      },
    ],
    workflow: [
      { label: "Invoice received" },
      { label: "OCR extraction (Nemotron-OCR v2)" },
      { label: "Structured data (Supabase)" },
      { label: "Validation (GLM-5.2)" },
      { label: "Anomaly detection" },
      { label: "Reviewable alert / report" },
    ],
    repoUrl: "https://github.com/RiadhHalila/Facture-IA",
    demoUrl: null,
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
    githubStars: null,
  },
  {
    slug: "glioma-detection",
    title: "Glioma Detection: Medical Image Segmentation",
    tagline:
      "A deep learning segmentation model for brain tumor imaging, reaching a 0.90 Dice score.",
    categories: ["AI & Machine Learning"],
    featured: false,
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
    githubStars: null,
  },
];

const projectsFr: Project[] = [
  {
    slug: "bank-reconciliation-automation",
    title: "Automatisation du rapprochement bancaire",
    tagline:
      "Un pipeline n8n + LLM local qui automatise le rapprochement bancaire de bout en bout.",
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
      "Le rapprochement bancaire est une tâche comptable récurrente et manuelle : les relevés arrivent en PDF, les chiffres suivent des conventions de formatage locales, et faire correspondre les écritures avec le grand livre est un travail répétitif et source d'erreurs.",
    objective:
      "Automatiser le processus de rapprochement de bout en bout, du relevé bancaire PDF brut jusqu'à un résultat apparié et vérifiable, en utilisant une pile d'automatisation locale et gratuite plutôt qu'une vérification manuelle ligne par ligne.",
    solution:
      "Un workflow n8n ingère les relevés bancaires PDF, extrait les montants avec un modèle Qwen exécuté localement via Ollama, et normalise le format numérique tunisien/français (espace comme séparateur de milliers, virgule comme décimale) ainsi que les conventions de signe comptable avant d'exécuter la logique de rapprochement. Les écritures appariées et non appariées sont exportées pour vérification.",
    contribution:
      "Conception de l'architecture du workflow de bout en bout, écriture de la logique de rapprochement en JavaScript, gestion du formatage spécifique à la comptabilité et des conventions débit/crédit, et itération sur le pipeline via un audit technique complet et des corrections.",
    results: [
      {
        label: "Coût de la pile",
        value: "Entièrement local et gratuit (n8n + Ollama)",
      },
      { label: "Rapprochement manuel", value: "Automatisé" },
    ],
    workflow: [
      { label: "Relevé bancaire (PDF)" },
      { label: "Ingestion n8n" },
      { label: "Extraction Qwen (Ollama)" },
      { label: "Formatage & normalisation des signes" },
      { label: "Logique de rapprochement" },
      { label: "Résultat vérifiable" },
    ],
    repoUrl: "https://github.com/RiadhHalila/rapprochement-Bancaire-n8n",
    demoUrl: null,
    githubStars: null,
  },
  {
    slug: "facture-ia",
    title: "Facture IA : Contrôle et validation des factures fournisseurs",
    tagline:
      "Un assistant IA qui extrait, structure et audite les factures fournisseurs, en repérant doublons, RIB modifiés et montants incohérents.",
    categories: ["AI & Machine Learning", "Automation", "Finance"],
    featured: true,
    technologies: [
      "Next.js",
      "Supabase",
      "NVIDIA NIM",
      "Nemotron-OCR v2",
      "GLM-5.2",
      "Détection d'anomalies",
    ],
    problem:
      "Le contrôle des factures fournisseurs est un angle mort du contrôle financier : les factures arrivent en PDF ou images scannées, les champs clés doivent être ressaisis à la main, et les vérifications qui préviennent réellement la fraude ou les erreurs de paiement, comme les factures en double, un RIB modifié, ou des montants ne correspondant pas au bon de commande, sont faciles à manquer dès que le volume augmente.",
    objective:
      "Construire un assistant qui transforme les documents de facture bruts en données structurées et vérifiées, et qui fait remonter automatiquement les anomalies qu'un contrôleur financier devrait sinon détecter manuellement.",
    solution:
      "Une application Next.js adossée à Supabase ingère les documents de facture, effectue l'extraction OCR via Nemotron-OCR v2 (NVIDIA NIM) pour en tirer les champs structurés (fournisseur, montants, coordonnées bancaires, numéro de facture, dates), puis fait passer ces données par GLM-5.2 pour la validation et la détection d'anomalies : factures en double, changement de coordonnées bancaires par rapport à la fiche fournisseur connue, et montants incohérents avec les valeurs attendues.",
    contribution:
      "Développement full-stack de bout en bout : front-end Next.js, modèle de données Supabase, pipeline d'extraction OCR, et logique de validation/détection d'anomalies, en appliquant la même rigueur de contrôle que dans la vérification manuelle des opérations financières.",
    results: [
      {
        label: "Extraction",
        value: "Données structurées à partir de factures scannées",
      },
      {
        label: "Contrôles automatisés",
        value: "Doublons, changements de RIB, écarts de montants",
      },
    ],
    workflow: [
      { label: "Facture reçue" },
      { label: "Extraction OCR (Nemotron-OCR v2)" },
      { label: "Données structurées (Supabase)" },
      { label: "Validation (GLM-5.2)" },
      { label: "Détection d'anomalies" },
      { label: "Alerte / rapport vérifiable" },
    ],
    repoUrl: "https://github.com/RiadhHalila/Facture-IA",
    demoUrl: null,
    githubStars: null,
  },
  {
    slug: "customer-churn-analysis",
    title: "Analyse de l'attrition client",
    tagline:
      "Un projet Power BI transformant les données comportementales client en système d'alerte précoce sur l'attrition.",
    categories: ["Data & BI"],
    featured: true,
    technologies: [
      "Power BI",
      "DAX",
      "Data Visualization",
      "Business Intelligence",
    ],
    problem:
      "Les données client brutes indiquent rarement quels clients risquent de partir, ou le signal reste noyé dans les champs d'usage, de facturation et d'engagement.",
    objective:
      "Construire un tableau de bord Business Intelligence interactif qui fait ressortir les indicateurs d'attrition et les KPI comportementaux de manière directement exploitable par les décideurs.",
    solution:
      "Un tableau de bord Power BI combinant cartes de KPI, visuels de cohortes et de tendances, et filtrage en profondeur pour passer d'un taux d'attrition global aux segments et comportements précis qui le déterminent.",
    contribution:
      "Modélisation des données, mesures DAX, conception du tableau de bord et récit analytique reliant les KPI aux décisions métier.",
    results: [
      { label: "Résultat", value: "Tableau de bord exécutif interactif" },
    ],
    repoUrl: "https://github.com/RiadhHalila/Customer-Churn-Analysis",
    demoUrl: null,
    githubStars: null,
  },
  {
    slug: "medical-bi-dashboard",
    title: "Tableau de bord BI médical",
    tagline:
      "Un tableau de bord de KPI de santé conçu pour un suivi rapide et piloté par les données.",
    categories: ["Data & BI"],
    featured: false,
    technologies: ["Power BI", "Business Intelligence", "Data Visualization"],
    problem:
      "Les KPI de santé sont souvent examinés manuellement ou dans des rapports déconnectés, ce qui ralentit l'aide à la décision.",
    objective:
      "Consolider les indicateurs de santé clés dans un tableau de bord interactif unique pour un suivi plus rapide.",
    solution:
      "Un tableau de bord Power BI avec suivi des KPI et visualisation interactive conçu pour une lecture claire et rapide.",
    contribution:
      "Conception du tableau de bord, sélection des KPI et visualisation des données.",
    results: [
      {
        label: "Résultat",
        value: "Tableau de bord interactif de KPI de santé",
      },
    ],
    repoUrl: "https://github.com/RiadhHalila/Dashboard-Power-BI-Medical",
    demoUrl: null,
    githubStars: null,
  },
  {
    slug: "glioma-detection",
    title: "Détection de gliomes : segmentation d'images médicales",
    tagline:
      "Un modèle de segmentation en deep learning pour l'imagerie des tumeurs cérébrales, atteignant un score Dice de 0,90.",
    categories: ["AI & Machine Learning"],
    featured: false,
    technologies: [
      "Python",
      "Deep Learning",
      "Computer Vision",
      "BRATS Dataset",
      "Image Segmentation",
    ],
    problem:
      "La segmentation manuelle des régions de gliome sur les IRM est chronophage et nécessite une relecture spécialisée, sur un banc d'essai académique bien étudié pour la vision par ordinateur médicale.",
    objective:
      "Entraîner et évaluer un modèle de segmentation en deep learning sur le jeu de données BRATS, en tant que projet appliqué d'IA / vision par ordinateur.",
    solution:
      "Un pipeline de segmentation entraîné sur le jeu de données BRATS, évalué avec le coefficient de Dice comme métrique de performance principale.",
    contribution:
      "Développement du modèle, pipeline d'entraînement et évaluation.",
    results: [{ label: "Score Dice", value: "≈ 0,90" }],
    repoUrl: "https://github.com/RiadhHalila/GliomaVision-DDIM",
    demoUrl: null,
    githubStars: null,
  },
  {
    slug: "realvisxl-v4-ai-photography-studio",
    title: "Studio de photographie IA : photoréalisme piloté par LLM",
    tagline:
      "Un pipeline piloté par LLM associant le prompt engineering LLaMA 3 à SDXL pour la génération d'images photoréalistes.",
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
      "Transformer des idées simples d'utilisateurs en images photoréalistes de qualité professionnelle nécessite un prompting technique détaillé et un pipeline de rendu que la plupart des utilisateurs n'ont pas l'expertise de construire eux-mêmes.",
    objective:
      "Construire un pipeline de génération d'images IA qui développe automatiquement des prompts basiques en prompts techniquement détaillés et les rend avec une haute fidélité photoréaliste.",
    solution:
      "Un agent d'expansion de prompts utilisant LLaMA 3 via Groq transforme des descriptions basiques en prompts techniquement denses couvrant l'éclairage, les caractéristiques d'objectif et les textures de peau, ensuite rendus par RealVisXL v4.0 (SDXL) avec VAE slicing et tiling pour une génération haute résolution sur du matériel milieu de gamme, le tout intégré dans une interface Gradio.",
    contribution:
      "Développement complet du pipeline, agent de prompt engineering LLM, intégration de la génération d'images SDXL, optimisation matérielle et interface Gradio.",
    results: [
      {
        label: "Résultat",
        value: "Pipeline Python/Gradio de génération d'images IA",
      },
    ],
    repoUrl: "https://github.com/RiadhHalila/RealvisXL_V4_Project",
    demoUrl: null,
    githubStars: null,
  },
];

export const projectsByLang = { en: projectsEn, fr: projectsFr } as const;
export const getProjects = (lang: Lang) => projectsByLang[lang];
export const projects = projectsEn;

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI & Machine Learning",
  "Data & BI",
  "Automation",
  "Finance",
  "Web Development",
];
