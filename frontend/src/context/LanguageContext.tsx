"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import fr from "@/locales/fr.json";
import en from "@/locales/en.json";
import { readLocal, subscribeLocal, writeLocal } from "@/utils/useLocalStorage";

type Locale = "fr" | "en";
const translations = { fr, en };

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, replace?: Record<string, string>) => string;
}

// Langue choisie avec le bouton FR/EN, sinon français. Pas de détection
// automatique (navigator.language) : le moteur de rendu de Google a un
// navigateur en anglais et indexait l'accueil en anglais alors que ses
// métadonnées sont en français. Google déconseille de changer la langue
// d'une même URL selon le visiteur.
function getLocale(): Locale {
  const saved = readLocal("game_lang");
  return saved === "en" ? "en" : "fr";
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Langue sauvegardée, sinon français (aussi côté serveur)
  const locale = useSyncExternalStore<Locale>(
    subscribeLocal,
    getLocale,
    () => "fr",
  );

  const setLocale = (newLocale: Locale) => writeLocal("game_lang", newLocale);

  // Garde l'attribut lang du document aligné sur la langue affichée
  // (lecteurs d'écran, traduction automatique du navigateur).
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Fonction helper pour accéder aux clés imbriquées (ex: "common.play") et remplacer des placeholders
  const t = (path: string, replace?: Record<string, string>): string => {
    const keys = path.split(".");
    let current: unknown = translations[locale];
    for (const key of keys) {
      if (
        !current ||
        typeof current !== "object" ||
        (current as Record<string, unknown>)[key] === undefined
      ) {
        return path;
      }
      current = (current as Record<string, unknown>)[key];
    }
    if (typeof current === "string") {
      if (replace) {
        let result = current;
        for (const [key, value] of Object.entries(replace)) {
          result = result.replace(new RegExp(`{{\\s*${key}\\s*}}`, "g"), value);
        }
        return result;
      }
      return current;
    }
    return path;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useTranslation must be used within a LanguageProvider");
  return context;
}
