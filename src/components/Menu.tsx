import { useEffect, useRef, useState } from "react";
import type { Dict, Lang } from "../i18n";
import { useMenu } from "../useMenu";
import { Waves } from "./Logo";

export function Menu({ t, lang }: { t: Dict; lang: Lang }) {
  const { sections } = useMenu();
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const ids = sections.map((s) => s.id).join(" ");
  const rail = useRef<HTMLUListElement>(null);

  // Marca a categoria que está a atravessar a zona central do ecrã.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id.replace("cat-", ""));
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    ids.split(" ").forEach((c) => {
      const el = document.getElementById(`cat-${c}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);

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
              {sections.map(({ id: c, pt, en }) => (
                <li key={c}>
                  <a href={`#cat-${c}`} className={active === c ? "on" : undefined} aria-current={active === c ? "true" : undefined}>
                    <Waves className="rail-mark" />
                    {lang === "en" && en ? en : pt}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-body">
            {sections.map(({ id: c, pt, en, dishes }) => (
              <section key={c} id={`cat-${c}`} className="cat" aria-labelledby={`h-${c}`}>
                <h3 id={`h-${c}`}>{lang === "en" && en ? en : pt}</h3>
                <ul className="dishes">
                  {dishes.map((d, i) => {
                    const desc = lang === "en" ? d.den || d.dpt : d.dpt;
                    return (
                      <li key={i}>
                        <div className="dish-top">
                          <span className="dish-name">
                            {lang === "en" && d.en ? d.en : d.pt}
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
