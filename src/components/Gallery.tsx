import { useEffect, useRef, useState } from "react";
import { GALLERY, type Photo } from "../data/images";
import type { Dict } from "../i18n";

// Ordem em colunas (da esquerda para a direita, de cima para baixo) pensada para equilibrar fotos horizontais e verticais.
const ORDER = ["terraco", "vinho", "sala", "garrafas", "quadro", "balcao", "garrafeira", "prateleiras", "entrada"];
const PHOTOS: Photo[] = ORDER.map((k) => GALLERY.find((p) => p.k === k)!).filter(Boolean);

export function Gallery({ t }: { t: Dict }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const go = (step: number) =>
    setIndex((i) => (i === null ? i : (i + step + PHOTOS.length) % PHOTOS.length));

  const current = index !== null ? PHOTOS[index] : null;

  return (
    <section id="galeria" className="sec gallery">
      <div className="container">
        <div className="sec-head">
          <h2 className="display">{t.gallery.title}</h2>
          <p className="sec-lead">{t.gallery.intro}</p>
        </div>

        <div className="gal">
          {PHOTOS.map((p, i) => (
            <button
              key={p.k}
              type="button"
              className="gal-item"
              style={{ aspectRatio: `${p.sw} / ${p.sh}` }}
              aria-label={`${t.gallery.view}: ${p.alt}`}
              onClick={(e) => { opener.current = e.currentTarget; setIndex(i); }}
            >
              <img src={`/img/g-${p.k}-s.webp`} width={p.sw} height={p.sh} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current?.alt ?? t.gallery.title}
        onClose={() => { setIndex(null); opener.current?.focus(); }}
        onClick={(e) => { if (e.target === e.currentTarget) setIndex(null); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {current && (
          <figure className="lb-fig" onClick={(e) => { if (e.target === e.currentTarget) setIndex(null); }}>
            <img src={`/img/g-${current.k}.webp`} width={current.w} height={current.h} alt={current.alt} />
            <figcaption>
              <span>{current.alt}</span>
              <span className="lb-count">{t.gallery.count((index ?? 0) + 1, PHOTOS.length)}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lb-btn lb-close" onClick={() => setIndex(null)} aria-label={t.gallery.close}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" /></svg>
        </button>
        <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label={t.gallery.prev}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
        </button>
        <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label={t.gallery.next}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
        </button>
      </dialog>
    </section>
  );
}
