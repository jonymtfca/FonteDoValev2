import { SITE } from "../data/site";
import type { Dict } from "../i18n";
import { Waves, Wordmark } from "./Logo";

export function Footer({ t }: { t: Dict }) {
  return (
    <footer className="sec ftr">
      <div className="container ftr-grid">
        <div className="ftr-brand">
          <Waves className="ftr-waves" />
          <Wordmark className="ftr-mark" lockup />
        </div>
        <address className="ftr-col">
          {SITE.street}<br />{SITE.city}
          <br /><a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
          <br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </address>
        <ul className="ftr-col ftr-links">
          <li><a href={SITE.complaints} target="_blank" rel="noopener noreferrer">{t.footer.complaints}</a></li>
          <li>{t.footer.by} <a href={SITE.credit.url} target="_blank" rel="noopener noreferrer">{SITE.credit.name}</a></li>
        </ul>
      </div>
      <p className="container ftr-legal">© {new Date().getFullYear()} {SITE.name}. {t.footer.rights}.</p>
    </footer>
  );
}
