import type { Metadata, Viewport } from "next";
import DaveWynnClient from "./DaveWynnClient";

export const metadata: Metadata = {
  title:
    "Dave Wynn | Growth Partner & Leadership Coach — Aberdeen, Scotland",
  description:
    "From managing the business to leading it. 1:1 leadership coaching and Music Mapping\u2122 for 7-figure founders and 2nd-generation family-business successors.",
  alternates: {
    canonical: "https://miskathossain.net/dave-wynn",
  },
  openGraph: {
    title: "Dave Wynn | From Managing the Business to Leading It.",
    description:
      "Growth Partner & Leadership Coach in Aberdeen, Scotland helping 7-figure founders and successors move from managing to leading.",
    url: "https://miskathossain.net/dave-wynn",
    siteName: "Dave Wynn — Growth Partner",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/dave-wynn/dave-sea-hero.jpg",
        width: 688,
        height: 674,
        alt: "Dave Wynn looking out toward the horizon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dave Wynn | Growth Partner & Leadership Coach",
    description:
      "Leadership coaching and Music Mapping\u2122 for 7-figure founders and successors.",
    images: ["/assets/dave-wynn/dave-sea-hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6f4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function DaveWynnPage() {
  return <DaveWynnClient />;
}
