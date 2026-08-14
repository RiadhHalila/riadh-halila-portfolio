import type { Lang } from "@/i18n/LanguageContext";

export interface GalleryPhoto {
  src: string; // path under /public/gallery
  caption: string;
}

// Extra photos that aren't tied 1:1 to a single certification or achievement
// entry (e.g. additional hackathon team/event shots). Drop the file in
// public/gallery/ and add an entry here (in both language arrays) — the
// certification and achievement photos are pulled in automatically alongside these.
const galleryPhotosEn: GalleryPhoto[] = [
  {
    src: "/gallery/hackathon1.jpeg",
    caption: "Intensive coding session during the hackathon",
  },
  {
    src: "/gallery/hackathon2.jpeg",
    caption: "AI Clean Air Hackathon winners' podium",
  },
  {
    src: "/gallery/hackathon4.jpeg",
    caption: "1st Prize Trophy, AI Clean Air Hackathon 2025",
  },
  {
    src: "/gallery/hackathon6.jpeg",
    caption: "Official project presentation at the AI Clean Air Hackathon",
  },
];

const galleryPhotosFr: GalleryPhoto[] = [
  {
    src: "/gallery/hackathon1.jpeg",
    caption: "Session de programmation intensive pendant le hackathon",
  },
  {
    src: "/gallery/hackathon2.jpeg",
    caption: "Podium des vainqueurs de l'AI Clean Air Hackathon",
  },
  {
    src: "/gallery/hackathon4.jpeg",
    caption: "Trophée du 1er prix, AI Clean Air Hackathon 2025",
  },
  {
    src: "/gallery/hackathon6.jpeg",
    caption: "Présentation officielle du projet lors de l'AI Clean Air Hackathon",
  },
];

export const galleryPhotosByLang = { en: galleryPhotosEn, fr: galleryPhotosFr } as const;
export const getGalleryPhotos = (lang: Lang) => galleryPhotosByLang[lang];
export const galleryPhotos = galleryPhotosEn;
