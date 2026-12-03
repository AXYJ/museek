import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/utils/site";
import HomeApp from "./HomeApp";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Museek",
      url: `${SITE_URL}/`,
      inLanguage: "fr-FR",
    },
    {
      "@type": ["VideoGame", "WebApplication"],
      "@id": `${SITE_URL}/#game`,
      name: "Museek",
      url: `${SITE_URL}/`,
      description:
        "Blindtest musical multijoueur en ligne : chaque joueur apporte sa playlist Spotify, Deezer ou Apple Music, Museek les mélange et il faut deviner l'artiste et le titre. Gratuit, sans compte, jusqu'à 12 joueurs.",
      image: `${SITE_URL}/opengraph-image.png`,
      genre: ["Quiz musical", "Blindtest", "Jeu de soirée"],
      gamePlatform: ["Navigateur web", "Mobile", "Ordinateur"],
      applicationCategory: "GameApplication",
      operatingSystem: "Tous (navigateur web)",
      playMode: "MultiPlayer",
      numberOfPlayers: {
        "@type": "QuantitativeValue",
        minValue: 1,
        maxValue: 12,
      },
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      inLanguage: ["fr-FR", "en"],
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeApp />
    </>
  );
}
