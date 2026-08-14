import type { Lang } from "@/i18n/LanguageContext";

export interface Achievement {
  title: string;
  organization: string;
  period: string;
  description: string;
  image?: string; // path under /public/achievements
}

const achievementsEn: Achievement[] = [
  {
    title: "1st Place — AI Clean Air Hackathon (48h)",
    organization: "ESIET-UAS",
    period: "December 2025",
    description:
      "Led a hybrid AI pipeline for early forest fire detection combining YOLOv8 (visual detection) and LSTM-based weather forecasting.",
    image: "/achievements/ai-clean-air-hackathon.jpg",
  },
  {
    title: "Active Member, IEEE Student Branch UAS",
    organization: "IEEE Student Branch UAS",
    period: "January 2026 — December 2026",
    description:
      "Led workshops on Deep Learning fundamentals and participated in branch technical events.",
    image: "/achievements/ieee-membership-card.jpg",
  },
];

const achievementsFr: Achievement[] = [
  {
    title: "1ère place — AI Clean Air Hackathon (48h)",
    organization: "ESIET-UAS",
    period: "Décembre 2025",
    description:
      "Direction d'un pipeline d'IA hybride pour la détection précoce des feux de forêt, combinant YOLOv8 (détection visuelle) et une prévision météo basée sur LSTM.",
    image: "/achievements/ai-clean-air-hackathon.jpg",
  },
  {
    title: "Membre actif, IEEE Student Branch UAS",
    organization: "IEEE Student Branch UAS",
    period: "Janvier 2026 — Décembre 2026",
    description:
      "Animation d'ateliers sur les fondamentaux du Deep Learning et participation aux événements techniques de la branche.",
    image: "/achievements/ieee-membership-card.jpg",
  },
];

export const achievementsByLang = { en: achievementsEn, fr: achievementsFr } as const;
export const getAchievements = (lang: Lang) => achievementsByLang[lang];
export const achievements = achievementsEn;
