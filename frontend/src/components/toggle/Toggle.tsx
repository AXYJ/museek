"use client";

import { useState, useSyncExternalStore } from "react";

// Ancre de l'URL (#…), pour ouvrir directement la question visée par un lien
const subscribeHash = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};

export default function Toggle({
  question,
  answer,
  id,
}: {
  question: string;
  answer: string;
  id?: string;
}) {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );
  // null tant que le joueur n'a pas cliqué : la question est alors ouverte
  // seulement si l'URL pointe dessus (ex. /faq#playlist-generee-spotify)
  const [clicked, setClicked] = useState<boolean | null>(null);
  const isOn = clicked ?? (!!id && hash === `#${id}`);

  const handleToggle = () => {
    setClicked(!isOn);
  };

  return (
    <div id={id} className="toggle-container scroll-mt-8">
      <button
        onClick={handleToggle}
        aria-expanded={isOn}
        className="text-md flex w-full cursor-pointer justify-between border-b-2 border-(--grey) px-2 py-2 text-left transition-all duration-300 hover:bg-(--grey) hover:text-(--background)"
      >
        {question}
      </button>
      <div
        className={`grid px-2 transition-all duration-500 ${
          isOn ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mb-2 pt-4 text-sm">
            {/* HTML issu des traductions uniquement, jamais d'une saisie utilisateur. */}
            <div
              className="flex flex-col gap-2"
              dangerouslySetInnerHTML={{ __html: answer }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
