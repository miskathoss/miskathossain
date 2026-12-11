export const FRESHA_URL = "https://www.fresha.com/p/harriet-jolly-4071187";
export const INSTAGRAM_URL = "https://www.instagram.com/lashbyharrietx/";
export const WHATSAPP_URL = "https://wa.me/447359203450";
export const PHONE_HREF = "tel:+447359203450";
export const PHONE_DISPLAY = "07359 203450";

export const ASSETS = {
  logo: "/assets/lashbyharriet/harriet-logo.jpg",
  heroPortrait: "/assets/lashbyharriet/harriet-hero-portrait.jpg",
  studio: "/assets/lashbyharriet/harriet-studio.jpg",
  harrietSmiling: "/assets/lashbyharriet/harriet-smiling.jpg",
  brandMark: "/assets/lashbyharriet/harriet-brand-mark.jpg",
  meetPost: "/assets/lashbyharriet/harriet-meet-post.jpg",
} as const;

export type TreatmentCategory = "lifts" | "extensions" | "brows";

export interface TreatmentCard {
  id: string;
  category: TreatmentCategory;
  categoryLabel: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

export const TREATMENTS: TreatmentCard[] = [
  {
    id: "korean-lash-lift",
    category: "lifts",
    categoryLabel: "Lash lift",
    name: "Korean Lash Lift & Tint",
    description:
      "A natural lifted result on your own lashes, with tint included. Low maintenance, with results lasting 6–8 weeks.",
    price: "£40",
    duration: "1 hour",
  },
  {
    id: "lash-lift-tint",
    category: "lifts",
    categoryLabel: "Lash lift",
    name: "Lash Lift & Tint",
    description:
      "Your natural lashes lifted and tinted for everyday definition, without extensions.",
    price: "£35",
    duration: "1 hour",
  },
  {
    id: "classic-lashes",
    category: "extensions",
    categoryLabel: "Extensions",
    name: "Classic Lashes",
    description:
      "A clean, natural-looking set that adds length and definition for an everyday polished finish.",
    price: "£40",
    duration: "1h 30min",
  },
  {
    id: "hybrid-lashes",
    category: "extensions",
    categoryLabel: "Extensions",
    name: "Hybrid Lashes",
    description:
      "A blend of classic and volume techniques for a fuller look that still feels soft and wearable.",
    price: "£45",
    duration: "1h 45min",
  },
  {
    id: "full-volume-lashes",
    category: "extensions",
    categoryLabel: "Extensions",
    name: "Full Volume Lashes",
    description:
      "A fuller, more glamorous set for clients who love a bold lash look.",
    price: "£45",
    duration: "1h 45min",
  },
  {
    id: "brow-wax-tint",
    category: "brows",
    categoryLabel: "Brows",
    name: "Brow Wax & Tint",
    description:
      "Shaped and tinted brows to frame your eyes and complete your lash look.",
    price: "£18.50",
    duration: "30min",
  },
];
