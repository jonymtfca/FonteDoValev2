import { useEffect, useState } from "react";
import { SITE } from "../data/site";
import type { Dict, Lang } from "../i18n";
import { useScrolled } from "../hooks";
import { Wordmark } from "./Logo";

interface Props { t: Dict; lang: Lang; setLang: (l: Lang) => void }

function LangToggle({ t, lang, setLang }: Props) {
  return (
    <div className="lang" role="group" aria-label={t.nav.language}>
      <button type="button" lang="pt" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>PT</button>
      <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
    </div>
  );
}

export function Header(props: Props) {
  const { t } = props;
  const solid = useScrolled(24);
  const showDock = useScrolled(520);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const links: [string, string][] = [
    ["sobre", t.nav.about], ["ementa", t.nav.menu], ["galeria", t.nav.gallery], ["contacto", t.nav.contact],
  ];

  return (
    <>
      <header className={`hdr${solid || open ? " is-solid" : ""}`}>
        <div className="container hdr-inner">
          <a className="brand" href="#inicio" aria-label={t.nav.home} onClick={() => setOpen(false)}>
            <Wordmark className="brand-mark" />
          </a>
          <nav className="nav" aria-label="Principal">
            {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <LangToggle {...props} />
          <a className="btn btn-lemon btn-sm hdr-book" href="#reservar">{t.nav.book}</a>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="sheet"
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div id="sheet" className={`sheet${open ? " is-open" : ""}`} inert={!open}>
        <nav aria-label="Principal" className="sheet-nav">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#reservar" onClick={() => setOpen(false)}>{t.nav.book}</a>
        </nav>
        <a className="sheet-phone" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
      </div>

      <div className={`dock${showDock ? " is-on" : ""}`}>
        <a className="btn btn-ghost" href={`tel:${SITE.phoneHref}`}>{t.nav.call}</a>
        <a className="btn btn-lemon" href="#reservar">{t.nav.book}</a>
      </div>
    </>
  );
}
