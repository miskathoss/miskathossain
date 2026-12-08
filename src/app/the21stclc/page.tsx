import type { Metadata } from "next";
import The21stClcClient from "./The21stClcClient";

export const metadata: Metadata = {
  title:
    "The 21st CLC | Chris Whiteley — Executive Coaching & Leading Healthy Teams",
  description:
    "Interactive landing page redesign concept for Chris Whiteley & The 21st Century Leadership Company (Warrington, UK). Lonely Leader executive coaching, Leading Healthy Teams 12-module programme, and SDI Relationship Intelligence. Concept by Miskat Hossain.",
  openGraph: {
    title:
      "The 21st Century Leadership Company | Chris Whiteley — Executive Coaching",
    description:
      "Bespoke website redesign demo for Chris Whiteley (The 21st CLC) — trusted by Siemens, Shell, Chubb, Ramboll, MoltexFLEX & AMS.",
    url: "https://miskathossain.net/the21stclc",
    siteName: "The 21st CLC",
    images: [
      {
        url: "/assets/the21stclc/workshop-chris.jpg",
        width: 1200,
        height: 800,
        alt: "Chris Whiteley facilitating a Leading Healthy Teams executive workshop",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The 21st CLC | Chris Whiteley — Executive & Team Coaching",
    description:
      "Interactive website redesign concept for The 21st Century Leadership Company by Miskat Hossain.",
    images: ["/assets/the21stclc/workshop-chris.jpg"],
  },
};

export default function The21stClcPage() {
  return <The21stClcClient />;
}
