import type { Lang } from "./LanguageContext";

export const ui = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      certifications: "Certifications",
      education: "Education",
      contact: "Contact",
    },
    navbar: {
      resume: "Get my CV",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      primary: "Primary",
      mobile: "Mobile",
      langLabel: "Switch to French",
    },
    hero: {
      viewProjects: "View Projects",
      downloadResume: "Get my CV",
      linkedinProfile: "LinkedIn profile",
      githubProfile: "GitHub profile",
    },
    about: {
      eyebrow: "About",
      careerLedger: "Career ledger",
    },
    experience: {
      eyebrow: "Experience",
      title:
        "A career built hands-on, from operations control to intelligent automation.",
      domains: {
        Finance: "Finance",
        HR: "HR",
        Technology: "Technology",
        Education: "Education",
      } as Record<string, string>,
    },
    projects: {
      eyebrow: "Featured Projects",
      title: "From real business operations to AI-driven automation.",
      description:
        "Each project traces the same line: business and finance knowledge, applied through automation, data and AI.",
      viewDetails: "View details",
      repository: "Repository",
      repositoryUnavailable: "Repository link unavailable",
      liveDemo: "Live demo",
      filterAria: "Filter projects by category",
      featured: "Featured",
      categories: {
        All: "All",
        "AI & Machine Learning": "AI & Machine Learning",
        "Data & BI": "Data & BI",
        Automation: "Automation",
        Finance: "Finance",
        "Web Development": "Web Development",
      } as Record<string, string>,
    },
    projectModal: {
      problem: "Problem",
      objective: "Objective",
      solution: "Solution",
      contribution: "My contribution",
      screenshots: "Screenshots",
      workflow: "Workflow",
      close: "Close project details",
      repository: "Repository",
      repositoryComingSoon: "Repository link coming soon",
      liveDemo: "Live demo",
    },
    skills: {
      eyebrow: "Skills",
      title: "Capabilities organized by domain, not a wall of logos.",
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Formal credentials backing the AI and data work.",
      viewCredential: "View credential",
      imageUnavailable: "Certificate image unavailable.",
      achievementsHeading: "Achievements & Involvement",
    },
    education: {
      eyebrow: "Education",
      title: "Academic grounding across finance, business and IT.",
      equivalencyLabel: "Canadian equivalency",
      wesText:
        "Credentials evaluated by World Education Services (WES), a designated Canadian credential assessment organization.",
      wesBadgeAlt: "WES Verified International Academic Qualifications",
      requestReport: "Request the full report",
      reportEmailSubject: "Request WES credential evaluation report",
      reportPrefillMessage:
        "Hi Riadh, could you send me the full WES credential evaluation report? Thanks!",
      verifyOnCredly: "Verify on Credly",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something useful.",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Name",
      email: "Email",
      message: "Message",
      cvEmailSubject: "Request CV",
      cvPrefillMessage: "Hi Riadh, could you send me your CV? Thanks!",
      sendMessage: "Send message",
      sending: "Sending…",
      messageSent: "Message sent",
      sentNote: "Thanks for reaching out — I'll get back to you soon.",
      errorNote:
        "Something went wrong sending your message. Please email me directly instead.",
      errors: {
        name: "Please enter your name.",
        email: "Please enter your email.",
        emailInvalid: "Please enter a valid email address.",
        message: "Please enter a message.",
      },
    },
    footer: {
      tagline: "Business · Data · AI · Automation",
    },
    gallery: {
      empty:
        "Gallery — drop hackathon & certificate photos in public/gallery, certifications or achievements",
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
    },
    githubRepos: {
      allRepositories: "All repositories",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      experience: "Expérience",
      projects: "Projets",
      skills: "Compétences",
      certifications: "Certifications",
      education: "Formation",
      contact: "Contact",
    },
    navbar: {
      resume: "Mon CV",
      switchToLight: "Passer en mode clair",
      switchToDark: "Passer en mode sombre",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      primary: "Principal",
      mobile: "Mobile",
      langLabel: "Passer en anglais",
    },
    hero: {
      viewProjects: "Voir les projets",
      downloadResume: "Recevoir mon CV",
      linkedinProfile: "Profil LinkedIn",
      githubProfile: "Profil GitHub",
    },
    about: {
      eyebrow: "À propos",
      careerLedger: "Parcours professionnel",
    },
    experience: {
      eyebrow: "Expérience",
      title:
        "Un parcours construit sur le terrain, du contrôle des opérations à l'automatisation intelligente.",
      domains: {
        Finance: "Finance",
        HR: "RH",
        Technology: "Technologie",
        Education: "Éducation",
      } as Record<string, string>,
    },
    projects: {
      eyebrow: "Projets phares",
      title:
        "Des opérations métier réelles à l'automatisation pilotée par l'IA.",
      description:
        "Chaque projet suit le même fil conducteur : des connaissances métier et financières, appliquées à travers l'automatisation, la donnée et l'IA.",
      viewDetails: "Voir les détails",
      repository: "Dépôt",
      repositoryUnavailable: "Lien du dépôt indisponible",
      liveDemo: "Démo en ligne",
      filterAria: "Filtrer les projets par catégorie",
      featured: "À la une",
      categories: {
        All: "Tous",
        "AI & Machine Learning": "IA & Machine Learning",
        "Data & BI": "Data & BI",
        Automation: "Automatisation",
        Finance: "Finance",
        "Web Development": "Développement Web",
      } as Record<string, string>,
    },
    projectModal: {
      problem: "Problème",
      objective: "Objectif",
      solution: "Solution",
      contribution: "Ma contribution",
      screenshots: "Captures d'écran",
      workflow: "Flux de travail",
      close: "Fermer les détails du projet",
      repository: "Dépôt",
      repositoryComingSoon: "Lien du dépôt à venir",
      liveDemo: "Démo en ligne",
    },
    skills: {
      eyebrow: "Compétences",
      title: "Des compétences organisées par domaine, pas un mur de logos.",
    },
    certifications: {
      eyebrow: "Certifications",
      title:
        "Des diplômes formels qui appuient le travail en IA et en données.",
      viewCredential: "Voir le certificat",
      imageUnavailable: "Image du certificat indisponible.",
      achievementsHeading: "Distinctions & implications",
    },
    education: {
      eyebrow: "Formation",
      title: "Une base académique en finance, gestion et informatique.",
      equivalencyLabel: "Équivalence canadienne",
      wesText:
        "Diplômes évalués par World Education Services (WES), un organisme désigné d’évaluation des diplômes au Canada.",
      wesBadgeAlt:
        "Badge WES : Qualifications académiques internationales vérifiées",
      requestReport: "Demander le rapport complet",
      reportEmailSubject: "Demande : rapport d’évaluation WES",
      reportPrefillMessage:
        "Bonjour Riadh, pourriez-vous m’envoyer le rapport complet d’évaluation WES ? Merci !",
      verifyOnCredly: "Vérifier sur Credly",
    },
    contact: {
      eyebrow: "Contact",
      title: "Construisons quelque chose d’utile.",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Nom",
      email: "E-mail",
      message: "Message",
      cvEmailSubject: "Demande : CV",
      cvPrefillMessage:
        "Bonjour Riadh, pourriez-vous m’envoyer votre CV ? Merci !",
      sendMessage: "Envoyer le message",
      sending: "Envoi…",
      messageSent: "Message envoyé",
      sentNote: "Merci pour votre message, je vous répondrai rapidement.",
      errorNote:
        "Une erreur est survenue lors de l'envoi. Merci de me contacter directement par e-mail.",
      errors: {
        name: "Merci de renseigner votre nom.",
        email: "Merci de renseigner votre e-mail.",
        emailInvalid: "Merci de renseigner une adresse e-mail valide.",
        message: "Merci de renseigner un message.",
      },
    },
    footer: {
      tagline: "Métier · Données · IA · Automatisation",
    },
    gallery: {
      empty:
        "Galerie : déposez les photos de hackathons et de certificats dans public/gallery, certifications ou achievements",
      close: "Fermer",
      previous: "Photo précédente",
      next: "Photo suivante",
    },
    githubRepos: {
      allRepositories: "Tous les dépôts",
    },
  },
} as const;

export function useUi(lang: Lang) {
  return ui[lang];
}
