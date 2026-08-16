import type { Lang } from "@/i18n/LanguageContext";

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  detailImage?: string; // full photo shown when the card is clicked, path under /public/images
}

const achievementsEn: Achievement[] = [
  {
    id: "hackathon",
    title: "1st Place, AI Clean Air Hackathon (48h)",
    organization: "ESIET-UAS",
    period: "December 2025",
    description:
      "Led a hybrid AI pipeline for early forest fire detection combining YOLOv8 (visual detection) and LSTM-based weather forecasting.",
    detailImage: "/images/gallery/hackathon3.jpeg",
  },
  {
    id: "ieee",
    title: "Active Member, IEEE Student Branch UAS",
    organization: "IEEE Student Branch UAS",
    period: "January 2026 to December 2026",
    description:
      "Led workshops on Deep Learning fundamentals and participated in branch technical events.",
    detailImage: "/images/gallery/IEEE.jpg",
  },
];

const achievementsFr: Achievement[] = [
  {
    id: "hackathon",
    title: "1ère place, AI Clean Air Hackathon (48h)",
    organization: "ESIET-UAS",
    period: "Décembre 2025",
    description:
      "Direction d'un pipeline d'IA hybride pour la détection précoce des feux de forêt, combinant YOLOv8 (détection visuelle) et une prévision météo basée sur LSTM.",
    detailImage: "/images/gallery/hackathon3.jpeg",
  },
  {
    id: "ieee",
    title: "Membre actif, IEEE Student Branch UAS",
    organization: "IEEE Student Branch UAS",
    period: "Janvier 2026 à Décembre 2026",
    description:
      "Animation d'ateliers sur les fondamentaux du Deep Learning et participation aux événements techniques de la branche.",
    detailImage: "/images/gallery/IEEE.jpg",
  },
];

export const achievementsByLang = {
  en: achievementsEn,
  fr: achievementsFr,
} as const;
export const getAchievements = (lang: Lang) => achievementsByLang[lang];
export const achievements = achievementsEn;
