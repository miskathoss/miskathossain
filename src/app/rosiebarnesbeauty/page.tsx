import type { Metadata, Viewport } from "next";
import RosieBarnesBeautyClient from "./RosieBarnesBeautyClient";

export const metadata: Metadata = {
  title: "Rosie Barnes Beauty — Woodbridge",
  description:
    "Rosie Barnes Beauty, Woodbridge. Personal one-to-one facials, skin treatments, lash lifts, brows, nails, waxing and massage at Orwell Fitness.",
  alternates: {
    canonical: "https://miskathossain.net/rosiebarnesbeauty",
  },
  openGraph: {
    title: "Rosie Barnes Beauty — Woodbridge",
    description:
      "Personal one-to-one facials, skin treatments, lash lifts, brows, nails, waxing and massage at Orwell Fitness in Woodbridge, Suffolk.",
    url: "https://miskathossain.net/rosiebarnesbeauty",
    siteName: "Rosie Barnes Beauty",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/rosiebarnesbeauty/rosie-hero-treatment-room.jpg",
        width: 1153,
        height: 1153,
        alt: "Rosie Barnes Beauty treatment room with treatment bed and mirror",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rosie Barnes Beauty — Woodbridge",
    description:
      "Personal one-to-one facials, skin treatments, lash lifts, brows, nails, waxing and massage at Orwell Fitness.",
    images: ["/assets/rosiebarnesbeauty/rosie-hero-treatment-room.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f1",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RosieBarnesBeautyPage() {
  return <RosieBarnesBeautyClient />;
}
