import { HERO } from "../data/images";
import type { Dict } from "../i18n";
import { useOpenStatus } from "../hooks";
import { Wordmark } from "./Logo";

export function Hero({ t }: { t: Dict }) {
  const kind = useOpenStatus();
  return (
    <section id="inicio" className="hero">
      <img
        className="hero-img"
        src="/img/hero.webp"
        srcSet="/img/hero-m.webp 1000w, /img/hero.webp 1812w"
        sizes="100vw"
        width={HERO.w}
        height={HERO.h}
        alt=""
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="container hero-inner">
        <h1 className="sr-only">Restaurante Fonte do Vale, Aljezur</h1>
        <div className="hero-row">
          <div>
            <p className={`status${kind === "open" ? " is-open" : ""}`}>
              <span className="dot" aria-hidden="true" />
              {t.status[kind]}
            </p>
            <p className="tagline">{t.hero.tagline}</p>
          </div>
          <div className="hero-cta">
            <a className="btn btn-lemon" href="#reservar">{t.hero.book}</a>
            <a className="btn btn-ghost" href="#ementa">{t.hero.menu}</a>
          </div>
        </div>
        <Wordmark className="hero-mark" lockup />
      </div>
    </section>
  );
}
