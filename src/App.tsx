import { useEffect, useState } from "react";
import { DICT, type Lang } from "./i18n";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About, Strip } from "./components/About";
import { Menu } from "./components/Menu";
import { Gallery } from "./components/Gallery";
import { Contact, Reserve } from "./components/Forms";
import { Footer } from "./components/Footer";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "pt" || saved === "en") return saved;
  } catch { /* sem acesso a localStorage */ }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = DICT[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.docTitle;
    try { localStorage.setItem("lang", lang); } catch { /* sem acesso a localStorage */ }
  }, [lang, t]);

  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Strip t={t} />
        <About t={t} />
        <Menu t={t} lang={lang} />
        <Gallery t={t} />
        <Reserve t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
