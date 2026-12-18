import { SITE } from "../data/site";
import type { Dict } from "../i18n";
import { Waves, Wordmark } from "./Logo";

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook")
    return (
      <svg className="ftr-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4Z" />
      </svg>
    );
  if (name === "Instagram")
    return (
      <svg className="ftr-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    );
  return null;
}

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
          {SITE.social.map((s) => (
            <li key={s.name}>
              <a className="ftr-social" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.footer.follow}: ${s.name}`}>
                <SocialIcon name={s.name} /> {s.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="container ftr-legal">
        © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}. Made with <span aria-label="love">❤</span> by{" "}
        <a href={SITE.credit.url} target="_blank" rel="noopener noreferrer">{SITE.credit.name}</a>
      </p>
    </footer>
  );
}
