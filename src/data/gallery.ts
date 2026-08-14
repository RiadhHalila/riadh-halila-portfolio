import type { Lang } from "@/i18n/LanguageContext";

export interface GalleryPhoto {
  src: string; // path under /public/images/gallery
  caption: string;
}

// Hackathon / event photos shown in the Gallery grid at the bottom of the
// Certifications section. Drop the file in public/images/gallery/ and add an
// entry here (in both language arrays).
const galleryPhotosEn: GalleryPhoto[] = [
  {
    src: "/images/gallery/hackathon1.jpeg",
    caption: "Intensive coding session during the hackathon",
  },
  {
    src: "/images/gallery/hackathon2.jpeg",
    caption: "AI Clean Air Hackathon winners' podium",
  },
  {
    src: "/images/gallery/hackathon4.jpeg",
    caption: "1st Prize Trophy, AI Clean Air Hackathon 2025",
  },
  {
    src: "/images/gallery/hackathon6.jpeg",
    caption: "Official project presentation at the AI Clean Air Hackathon",
  },
];

const galleryPhotosFr: GalleryPhoto[] = [
  {
    src: "/images/gallery/hackathon1.jpeg",
    caption: "Session de programmation intensive pendant le hackathon",
  },
  {
    src: "/images/gallery/hackathon2.jpeg",
    caption: "Podium des vainqueurs de l'AI Clean Air Hackathon",
  },
  {
    src: "/images/gallery/hackathon4.jpeg",
    caption: "Trophée du 1er prix, AI Clean Air Hackathon 2025",
  },
  {
    src: "/images/gallery/hackathon6.jpeg",
    caption: "Présentation officielle du projet lors de l'AI Clean Air Hackathon",
  },
];

export const galleryPhotosByLang = { en: galleryPhotosEn, fr: galleryPhotosFr } as const;
export const getGalleryPhotos = (lang: Lang) => galleryPhotosByLang[lang];
export const galleryPhotos = galleryPhotosEn;
