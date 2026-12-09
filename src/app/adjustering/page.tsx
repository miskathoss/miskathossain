import type { Metadata } from "next";
import AdjusteringClient from "./AdjusteringClient";

export const metadata: Metadata = {
  title: "Adjustering | Public Adjusters, Roofing, Siding & Property Restoration (PA & NJ)",
  description:
    "When damage strikes, you need someone on your side. Adjustering connects homeowners and business owners across Philadelphia, Bucks, Montgomery & NJ with licensed public adjusters, roofing contractors, and restoration experts.",
  openGraph: {
    title: "Adjustering | Link • Claim • Restore — Redesign Demo",
    description:
      "Licensed public adjusters, emergency roof tarping, siding, and full property restoration across PA & NJ. Redesign concept and live site audit by Miskat Hossain.",
    url: "https://miskathossain.net/adjustering",
    siteName: "Adjustering",
    images: [
      {
        url: "/assets/adjustering/hero-adjuster.jpg",
        width: 1200,
        height: 1500,
        alt: "Licensed public adjuster inspecting residential roof damage for Adjustering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adjustering | Public Adjusters, Roofing & Restoration (PA & NJ)",
    description:
      "Interactive website redesign concept and site audit for adjustering.com by Miskat Hossain.",
    images: ["/assets/adjustering/hero-adjuster.jpg"],
  },
};

export default function AdjusteringPage() {
  return <AdjusteringClient />;
}
