import { useEffect, useRef, useState } from "react";
import { MENU, type Cat } from "../data/menu";
import type { Dict, Lang } from "../i18n";
import { Waves } from "./Logo";

const CATS: Cat[] = ["starters", "meat", "fish", "burgers", "salads", "others"];

export function Menu({ t, lang }: { t: Dict; lang: Lang }) {
  const [active, setActive] = useState<Cat>("starters");
  const rail = useRef<HTMLUListElement>(null);

  // Marca a categoria que está a atravessar a zona central do ecrã.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id.replace("cat-", "") as Cat);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    CATS.forEach((c) => {
      const el = document.getElementById(`cat-${c}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // No telemóvel a barra de categorias desliza para mostrar a ativa.
  useEffect(() => {
    const ul = rail.current;
    const a = ul?.querySelector<HTMLElement>("a.on");
    if (ul && a && ul.scrollWidth > ul.clientWidth) {
      ul.scrollTo({ left: a.offsetLeft - 24, behavior: "smooth" });
    }
  }, [active]);

  return (
    <section id="ementa" className="sec menu">
      <div className="container">
        <div className="sec-head">
          <h2 className="display">{t.menu.title}</h2>
          <p className="sec-lead">{t.menu.intro}</p>
        </div>

        <div className="menu-grid">
          <nav className="menu-rail" aria-label={t.menu.rail}>
            <ul ref={rail}>
              {CATS.map((c) => (
                <li key={c}>
                  <a href={`#cat-${c}`} className={active === c ? "on" : undefined} aria-current={active === c ? "true" : undefined}>
                    <Waves className="rail-mark" />
                    {t.menu.cats[c]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-body">
            {CATS.map((c) => (
              <section key={c} id={`cat-${c}`} className="cat" aria-labelledby={`h-${c}`}>
                <h3 id={`h-${c}`}>{t.menu.cats[c]}</h3>
                <ul className="dishes">
                  {MENU.filter((d) => d.cat === c).map((d) => {
                    const desc = lang === "pt" ? d.dpt : d.den;
                    return (
                      <li key={d.pt}>
                        <div className="dish-top">
                          <span className="dish-name">
                            {lang === "pt" ? d.pt : d.en}
                            {d.star && <span className="tag">{t.menu.famous}</span>}
                          </span>
                          <span className="dish-dots" aria-hidden="true" />
                          <span className="dish-price">{d.price} €</span>
                        </div>
                        {desc && <p className="dish-desc">{desc}</p>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
