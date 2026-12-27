import type { Metadata, Viewport } from "next";
import SophiaAnsariClient from "./SophiaAnsariClient";

export const metadata: Metadata = {
  title:
    "Sophia Ansari | Executive Performance Coaching for Founders — Regulate to Scale\u2122",
  description:
    "Where biology meets business strategy. Nervous-system regulation and executive performance coaching for founders scaling out of survival mode, decision fatigue, and burnout.",
  alternates: {
    canonical: "https://miskathossain.net/sophia-ansari",
  },
  openGraph: {
    title: "Sophia Ansari | Master Your Nervous System. Master Your Capacity.",
    description:
      "Executive performance coaching, The 30-Day Reset, and The Entrepreneur Mindset Check diagnostic by Sophia Ansari.",
    url: "https://miskathossain.net/sophia-ansari",
    siteName: "Sophia Ansari",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/sophia-ansari/sophia-hero.jpg",
        width: 1086,
        height: 1448,
        alt: "Portrait of Sophia Ansari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sophia Ansari | Regulate to Scale\u2122",
    description:
      "Executive performance and nervous-system regulation coaching for founders.",
    images: ["/assets/sophia-ansari/sophia-hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#faf7f5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function SophiaAnsariPage() {
  return <SophiaAnsariClient />;
}
