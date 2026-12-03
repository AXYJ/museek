import Link from "next/link";

import fr from "@/locales/fr.json";
import en from "@/locales/en.json";

// Reads the JSON directly (no context hook) so it also renders in server
// pages, whose language is fixed by the route rather than the user's choice.
const texts = { fr, en };

const buttonClass =
  "rounded-lg bg-(--accent) px-4 py-2 text-(--white) transition-all duration-300 hover:bg-(--accent)/60 active:scale-95";

export default function Footer({
  locale,
  showPlay = false,
}: {
  locale: "fr" | "en";
  showPlay?: boolean;
}) {
  const { home, faq } = texts[locale];
  return (
    <footer className="mt-4 flex w-full flex-col items-center gap-4 text-center">
      {showPlay && (
        <Link href="/" className={buttonClass}>
          {faq.play}
        </Link>
      )}
      <p className="text-(--white)/50">{home.message}</p>
      <div className="flex flex-col gap-4 lg:flex-row">
        <Link href={home["rules-href"]} className={buttonClass}>
          {home.rules}
        </Link>
        <Link href={faq.href} className={buttonClass}>
          {faq.title}
        </Link>
        <Link href="/mentions-et-politiques" className={buttonClass}>
          {home.mentions}
        </Link>
      </div>
      <p className="mt-2 text-(--white)/50">{home.copyright}</p>
    </footer>
  );
}
