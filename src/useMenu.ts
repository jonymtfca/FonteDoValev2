import { useEffect, useState } from "react";
import { DEFAULT_MENU, normalizeMenu, type MenuData } from "./data/menu";

/**
 * Ementa guardada no Cloudflare (editada em /admin).
 * Começa com a ementa do ficheiro e troca pela guardada assim que chega.
 */
export function useMenu(): MenuData {
  const [menu, setMenu] = useState<MenuData>(DEFAULT_MENU);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/menu", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const m = data && normalizeMenu(data.menu);
        if (m) setMenu(m);
      })
      .catch(() => { /* sem API (ex.: npm run dev): fica a ementa do ficheiro */ });
    return () => ctrl.abort();
  }, []);
  return menu;
}
