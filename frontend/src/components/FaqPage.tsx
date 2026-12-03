import Link from "next/link";

import fr from "@/locales/fr.json";
import en from "@/locales/en.json";
import Background from "@/components/Background";
import Section from "@/components/Section";
import Logo from "@/components/Logo";
import JsonLd from "@/components/JsonLd";
import Toggle from "@/components/toggle/Toggle";
import Footer from "@/components/Footer";
import { getFaqEntries, stripHtml } from "@/utils/faq";
import { SITE_URL } from "@/utils/site";

// Contenu commun aux pages /faq (français) et /en/faq (anglais), rendu côté
// serveur : les réponses sont dans le HTML même quand les bascules sont
// fermées, donc lisibles par Google.

const PAGES = {
  fr: {
    path: "/faq",
    otherPath: "/en/faq",
    otherLang: "en",
    inLanguage: "fr-FR",
    texts: fr,
  },
  en: {
    path: "/en/faq",
    otherPath: "/faq",
    otherLang: "fr",
    inLanguage: "en",
    texts: en,
  },
} as const;

const linkClass =
  "text-(--white) underline transition-all duration-300 hover:text-(--accent)";

export default function FaqPage({ locale }: { locale: "fr" | "en" }) {
  const page = PAGES[locale];
  const faq = page.texts.faq;
  const entries = getFaqEntries(locale);
  const url = `${SITE_URL}${page.path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        name: faq["page-title"],
        inLanguage: page.inLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#game` },
        mainEntity: entries.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: stripHtml(answer) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Museek",
            item: `${SITE_URL}/`,
          },
          { "@type": "ListItem", position: 2, name: faq.title, item: url },
        ],
      },
    ],
  };

  return (
    <Background>
      <JsonLd data={jsonLd} />
      <main className="mx-auto min-h-screen w-full px-8 md:max-w-lg lg:max-w-3xl">
        <article
          lang={locale}
          className="my-16 flex flex-col items-center gap-4 md:gap-8"
        >
          <Link href="/" aria-label={faq["back-home"]}>
            <Logo />
          </Link>

          <div className="flex w-full flex-wrap items-center justify-between gap-2 text-sm">
            <nav aria-label={faq.breadcrumb}>
              <Link href="/" className={linkClass}>
                {faq.home}
              </Link>
              <span className="text-(--white)/50"> / {faq.title}</span>
            </nav>
            <Link
              href={page.otherPath}
              hrefLang={page.otherLang}
              lang={page.otherLang}
              className={linkClass}
            >
              {faq["other-language"]}
            </Link>
          </div>

          <header className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-3xl font-bold md:text-4xl">
              {faq["page-title"]}
            </h1>
            <p className="text-(--white)/80">{faq.intro}</p>
          </header>

          <Section>
            <div className="flex flex-col overflow-hidden">
              {entries.map(({ id, question, answer }) => (
                <Toggle key={id} id={id} question={question} answer={answer} />
              ))}
            </div>
          </Section>

          <Footer locale={locale} showPlay />
        </article>
      </main>
    </Background>
  );
}
