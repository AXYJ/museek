import fr from "@/locales/fr.json";
import en from "@/locales/en.json";

// Ordre des questions de la page FAQ. Chaque identifiant sert aussi d'ancre
// (/faq#playlist-generee-spotify) et correspond aux clés « q-… » / « a-… »
// du bloc « faq » de fr.json et en.json.
export const FAQ_IDS = [
  "plateformes",
  "spotify",
  "deezer",
  "apple-music",
  "limite-morceaux",
  "vitesse",
  "chat",
  "playlist-ne-charge-pas",
  "playlist-generee-spotify",
  "noms-etrangers",
  "extrait-coupe",
] as const;

// Questions reprises sur l'accueil (les autres sont sur la page FAQ).
export const HOME_FAQ_IDS = [
  "plateformes",
  "spotify",
  "playlist-ne-charge-pas",
  "vitesse",
] as const;

export type FaqId = (typeof FAQ_IDS)[number];

const translations = { fr: fr.faq, en: en.faq };

export function getFaqEntries(locale: "fr" | "en") {
  const faq = translations[locale] as Record<string, string>;
  return FAQ_IDS.map((id) => ({
    id,
    question: faq[`q-${id}`],
    answer: faq[`a-${id}`],
  }));
}

// Réponse en texte brut pour les données structurées (schema.org FAQPage).
export const stripHtml = (value: string) =>
  value
    .replace(/<\/(li|p)>/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
