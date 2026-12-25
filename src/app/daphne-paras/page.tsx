import type { Metadata, Viewport } from "next";
import DaphneParasClient from "./DaphneParasClient";

export const metadata: Metadata = {
  title:
    "Daphne Paras | Keynote Speaker, Master Facilitator & Executive Coach",
  description:
    "From corporate boardrooms to global stages, Daphne Paras brings commanding presence, genuine connection, and transformative leadership experiences to Google, Salesforce, Delta Air Lines, SkyTeam and more.",
  alternates: {
    canonical: "https://miskathossain.net/daphne-paras",
  },
  openGraph: {
    title: "Daphne Paras | More Than a Message. An Experience.",
    description:
      "Keynote speaking, executive facilitation, transformational firewalk experiences, and event emceeing by Daphne Paras.",
    url: "https://miskathossain.net/daphne-paras",
    siteName: "Daphne Paras",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/daphne-paras/daphne-hero-burgundy.jpg",
        width: 1200,
        height: 1800,
        alt: "Daphne Paras in a burgundy tailored suit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daphne Paras | Keynote Speaker & Master Facilitator",
    description:
      "From corporate boardrooms to global stages, Daphne Paras creates leadership experiences that move rooms into action.",
    images: ["/assets/daphne-paras/daphne-hero-burgundy.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6efe6",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function DaphneParasPage() {
  return <DaphneParasClient />;
}
