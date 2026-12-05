import type { Metadata } from "next";
import NaturalTalentClient from "./NaturalTalentClient";

export const metadata: Metadata = {
  title: "Natural Talent | Executive Coaching, Leadership Training & Talent Consultancy — Jill Maidment",
  description:
    "Interactive landing page redesign for Natural Talent (Bristol, UK & Global), led by multi-award-winning Executive Coach Jill Maidment. 23+ years expertise, 12,000+ coaching hours, 100% client satisfaction, and up to 7,000% ROI. Redesign concept by Miskat Hossain.",
  openGraph: {
    title: "Natural Talent | Executive Leadership Coaching & Organisational Transformation",
    description:
      "Bespoke landing page redesign demo for Jill Maidment & Natural Talent — Executive Coaching, 30 Leadership Programs, 360° Talent Assessments & Change Consultancy.",
    url: "https://miskathossain.net/natural-talent",
    siteName: "Natural Talent",
    images: [
      {
        url: "/assets/natural-talent/jill-portrait-hero.jpg",
        width: 1280,
        height: 720,
        alt: "Jill Maidment — Founder & CEO of Natural Talent",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Natural Talent | Jill Maidment — Executive Coaching & Leadership Consultancy",
    description:
      "Interactive website redesign concept for Natural Talent by Miskat Hossain.",
    images: ["/assets/natural-talent/jill-portrait-hero.jpg"],
  },
};

export default function NaturalTalentPage() {
  return <NaturalTalentClient />;
}
