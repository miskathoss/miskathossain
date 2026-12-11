import type { Metadata, Viewport } from "next";
import LashByHarrietClient from "./LashByHarrietClient";

export const metadata: Metadata = {
  title: "Lash'd By Harriet | Lash Extensions, Korean Lash Lift & Brows in Tenby",
  description:
    "Award-finalist lash specialist in Tenby offering Korean lash lifts, classic, hybrid and volume lash extensions and brow treatments. View prices and book online.",
  openGraph: {
    title: "Lash'd By Harriet | Lash Extensions, Korean Lash Lift & Brows in Tenby",
    description:
      "Tailored lash extensions, Korean lash lifts lasting 6–8 weeks, and brows in a relaxed Tenby home studio.",
    url: "https://miskathossain.net/lashbyharriet",
    siteName: "Lash'd By Harriet",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/lashbyharriet/harriet-hero-portrait.jpg",
        width: 720,
        height: 840,
        alt: "Harriet, lash specialist and owner of Lash'd By Harriet, smiling in her studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lash'd By Harriet | Lash Extensions, Korean Lash Lift & Brows in Tenby",
    description:
      "Award-finalist lash specialist in Tenby offering Korean lash lifts (£40), Classic (£40), Hybrid & Full Volume (£45), and Brow Wax & Tint (£18.50).",
    images: ["/assets/lashbyharriet/harriet-hero-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f0e7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function LashByHarrietPage() {
  return <LashByHarrietClient />;
}
