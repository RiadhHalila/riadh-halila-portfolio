export interface Achievement {
  title: string;
  organization: string;
  period: string;
  description: string;
  image?: string; // path under /public/achievements
}

export const achievements: Achievement[] = [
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
