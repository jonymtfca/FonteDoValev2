import { MURAL } from "../data/images";
import { SITE } from "../data/site";
import type { Dict } from "../i18n";
import { Waves } from "./Logo";

/** Faixa verde-mar com morada, horário e telefone, logo abaixo da foto principal. */
export function Strip({ t }: { t: Dict }) {
  return (
    <section className="sec strip" aria-label="Informações">
      <div className="container strip-grid">
        <div className="strip-col">
          <address className="strip-text">
            {SITE.street}<br />{SITE.city}
          </address>
          <a className="strip-link" href={SITE.directions} target="_blank" rel="noopener noreferrer">
            {t.strip.directions}
          </a>
        </div>
        <div className="strip-col">
          <p className="strip-text">{t.strip.days}</p>
          <p className="strip-big">10:00 – 00:00</p>
          <p className="strip-small">{t.strip.closedMon}</p>
        </div>
        <div className="strip-col">
          <a className="strip-big" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
          <a className="strip-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </section>
  );
}

export function About({ t }: { t: Dict }) {
  return (
    <section id="sobre" className="sec about">
      <div className="container about-grid">
        <img
          className="about-photo"
          src="/img/mural.webp"
          width={MURAL.w}
          height={MURAL.h}
          alt={t.about.photoAlt}
          loading="lazy"
        />
        <div className="about-text">
          <h2 className="display display-md">{t.about.title}</h2>
          <p className="lead">{t.about.lead}</p>
          <ul className="points">
            {t.about.points.map((p) => (
              <li key={p}><Waves className="points-mark" />{p}</li>
            ))}
          </ul>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>
      </div>
    </section>
  );
}
