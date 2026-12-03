import type { Metadata } from "next";

import FaqPage from "@/components/FaqPage";

// Page FAQ en français (rendue côté serveur). Version anglaise : /en/faq.

const TITLE = "FAQ : questions fréquentes sur le blindtest";
const DESCRIPTION =
  "Ajouter une playlist Spotify, Deezer ou Apple Music, jouer avec une playlist Spotify Wrapped, comprendre les points : les réponses aux questions sur Museek.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/faq",
    languages: {
      "fr-FR": "/faq",
      en: "/en/faq",
      "x-default": "/faq",
    },
  },
  openGraph: {
    type: "website",
    url: "/faq",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    title: `${TITLE} | Museek`,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Museek - Blindtest musical",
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

export default function FaqFrPage() {
  return <FaqPage locale="fr" />;
}
