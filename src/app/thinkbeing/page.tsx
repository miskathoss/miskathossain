import type { Metadata } from "next";
import ThinkBeingClient from "./ThinkBeingClient";

export const metadata: Metadata = {
  title:
    "Think Being® | Kirsty Knowles — Executive Coaching & Organisational Culture Consulting",
  description:
    "Coaching and Consulting fostering change and development with humanity. Led by Kirsty Knowles (ICF PCC, EMCC Senior Practitioner, Henley Business School Double Distinction). Redesign concept by Miskat Hossain.",
  openGraph: {
    title: "Think Being® | Cultivating Change & Development with Humanity",
    description:
      "Executive Coaching, Culture Consulting, and ICF Mentor Coaching led by Kirsty Knowles in London, UK.",
    url: "https://miskathossain.net/thinkbeing",
    siteName: "Think Being®",
    images: [
      {
        url: "/assets/thinkbeing/kirsty-portrait.jpg",
        width: 1200,
        height: 1200,
        alt: "Kirsty Knowles — Founder of Think Being®",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Think Being® | Kirsty Knowles — Executive Coaching & Consulting",
    description:
      "Interactive website redesign concept for Think Being® by Miskat Hossain.",
    images: ["/assets/thinkbeing/kirsty-portrait.jpg"],
  },
};

export default function ThinkBeingPage() {
  return <ThinkBeingClient />;
}
