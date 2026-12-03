import type { Metadata } from "next";

import FaqPage from "@/components/FaqPage";

// English FAQ page (server-rendered). French version: /faq.
// Le <html lang="fr"> vient du layout racine : l'<article lang="en"> indique
// la vraie langue du contenu.

const TITLE = "FAQ: music quiz frequently asked questions";
const DESCRIPTION =
  "Add a Spotify, Deezer or Apple Music playlist, play with a Spotify Wrapped playlist, understand scoring: answers to common questions about Museek.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/en/faq",
    languages: {
      "fr-FR": "/faq",
      en: "/en/faq",
      "x-default": "/faq",
    },
  },
  openGraph: {
    type: "website",
    url: "/en/faq",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    title: `${TITLE} | Museek`,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Museek - Music blind test",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Museek`,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

export default function FaqEnPage() {
  return <FaqPage locale="en" />;
}
