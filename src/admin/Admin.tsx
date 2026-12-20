import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type RefObject } from "react";
import { DEFAULT_MENU, formatPrice, normalizeMenu, type Dish, type MenuData, type Section } from "../data/menu";
import { Waves, Wordmark } from "../components/Logo";

// ----------------------------------------------------------------------------
// Estado do editor: cada prato leva uma chave interna (k) só para o React.
// ----------------------------------------------------------------------------
type EDish = Dish & { k: string };
type ESection = Omit<Section, "dishes"> & { dishes: EDish[] };

const PASS_KEY = "fdv-admin";
let seq = 0;
const key = () => `k${++seq}`;
const newId = () => `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

const toEditor = (m: MenuData): ESection[] =>
  m.sections.map((s) => ({ ...s, dishes: s.dishes.map((d) => ({ ...d, k: key() })) }));

const fromEditor = (secs: ESection[]): MenuData => ({
  sections: secs.map((s) => ({ ...s, dishes: s.dishes.map(({ k: _k, ...d }) => d) })),
});

const snapshot = (secs: ESection[]) => JSON.stringify(normalizeMenu(fromEditor(secs)) ?? fromEditor(secs));

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("pt-PT", { timeZone: "Europe/Lisbon", dateStyle: "medium", timeStyle: "short" });

function readPass(): string {
  try { return localStorage.getItem(PASS_KEY) ?? ""; } catch { return ""; }
}

/** Problemas que impedem de guardar. */
function problems(secs: ESection[]): string[] {
  const out: string[] = [];
  if (secs.length === 0) out.push("A ementa tem de ter pelo menos uma secção.");
  secs.forEach((s, i) => {
    const sName = s.pt.trim() || `Secção ${i + 1}`;
    if (!s.pt.trim()) out.push(`A ${i + 1}.ª secção não tem nome.`);
    s.dishes.forEach((d, j) => {
      if (!d.pt.trim()) out.push(`${sName}: o ${j + 1}.º prato não tem nome${d.price.trim() ? "" : " nem preço"}.`);
      else if (!d.price.trim()) out.push(`${sName}: “${d.pt.trim()}” não tem preço.`);
    });
  });
  return out;
}

// ----------------------------------------------------------------------------

export function Admin() {
  const [pass, setPass] = useState(readPass);
  const [checked, setChecked] = useState(false);

  // Confirma a palavra-passe guardada neste dispositivo.
  useEffect(() => {
    if (!pass) { setChecked(true); return; }
    fetch("/api/login", { method: "POST", headers: { authorization: `Bearer ${pass}` } })
      .then((r) => { if (r.status === 401) logout(); })
      .catch(() => {})
      .finally(() => setChecked(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function logout() {
    try { localStorage.removeItem(PASS_KEY); } catch { /* */ }
    setPass("");
  }

  if (!checked) return null;
  if (!pass) return <Login onLogin={setPass} />;
  return <Editor pass={pass} onLogout={logout} />;
}

// ----------------------------------------------------------------------------

function Login({ onLogin }: { onLogin: (p: string) => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/login", { method: "POST", headers: { authorization: `Bearer ${value}` } });
      if (r.ok) {
        try { localStorage.setItem(PASS_KEY, value); } catch { /* */ }
        onLogin(value);
      } else if (r.status === 401) setError("Palavra-passe errada.");
      else if (r.status === 503) setError("A palavra-passe ainda não foi configurada no Cloudflare.");
      else setError("Não foi possível entrar. Tenta outra vez.");
    } catch {
      setError("Sem ligação. Confirma a internet e tenta outra vez.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="ad-login">
      <form onSubmit={submit}>
        <Wordmark className="ad-login-logo" />
        <h1>Editar ementa</h1>
        <label className="ad-field">
          <span>Palavra-passe</span>
          <input type="password" autoComplete="current-password" value={value} onChange={(e) => setValue(e.target.value)} autoFocus required />
        </label>
        {error && <p className="ad-error" role="alert">{error}</p>}
        <button className="ad-btn ad-primary" disabled={busy || !value}>{busy ? "A entrar…" : "Entrar"}</button>
        <p className="ad-small">Fica guardada neste dispositivo até carregares em “Sair”.</p>
      </form>
    </main>
  );
}

// ----------------------------------------------------------------------------

function Editor({ pass, onLogout }: { pass: string; onLogout: () => void }) {
  const [secs, setSecs] = useState<ESection[] | null>(null);
  const [saved, setSaved] = useState("");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [showProblems, setShowProblems] = useState(false);
  const historyRef = useRef<HTMLDialogElement>(null);

  const load = useCallback(async () => {
    setLoadError(false);
    try {
      const r = await fetch("/api/menu", { cache: "no-store" });
      if (!r.ok) throw new Error();
      const data = await r.json();
      const m = normalizeMenu(data.menu) ?? DEFAULT_MENU;
      const e = toEditor(m);
      setSecs(e);
      setSaved(snapshot(e));
      setSavedAt(data.savedAt ?? null);
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const dirty = secs !== null && snapshot(secs) !== saved;
  const issues = useMemo(() => (secs ? problems(secs) : []), [secs]);

  // Avisa antes de sair da página com alterações por guardar.
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const toggle = (k: string, isOpen: boolean) =>
    setOpen((prev) => {
      if (prev.has(k) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(k); else next.delete(k);
      return next;
    });

  const update = (fn: (draft: ESection[]) => ESection[]) => {
    setStatus(null);
    setSecs((prev) => (prev ? fn(prev) : prev));
  };

  const setSection = (si: number, patch: Partial<ESection>) =>
    update((s) => s.map((x, i) => (i === si ? { ...x, ...patch } : x)));

  const setDish = (si: number, di: number, patch: Partial<EDish>) =>
    update((s) => s.map((x, i) => (i === si ? { ...x, dishes: x.dishes.map((d, j) => (j === di ? { ...d, ...patch } : d)) } : x)));

  const moveSection = (si: number, by: number) =>
    update((s) => {
      const to = si + by;
      if (to < 0 || to >= s.length) return s;
      const next = [...s];
      [next[si], next[to]] = [next[to], next[si]];
      return next;
    });

  const moveDish = (si: number, di: number, by: number) =>
    update((s) =>
      s.map((x, i) => {
        if (i !== si) return x;
        const to = di + by;
        if (to < 0 || to >= x.dishes.length) return x;
        const dishes = [...x.dishes];
        [dishes[di], dishes[to]] = [dishes[to], dishes[di]];
        return { ...x, dishes };
      }),
    );

  const dishToSection = (si: number, di: number, target: string) =>
    update((s) => {
      const dish = s[si].dishes[di];
      return s.map((x, i) => {
        if (i === si) return { ...x, dishes: x.dishes.filter((_, j) => j !== di) };
        if (x.id === target) return { ...x, dishes: [...x.dishes, dish] };
        return x;
      });
    });

  const addDish = (si: number) => {
    const k = key();
    update((s) => s.map((x, i) => (i === si ? { ...x, dishes: [...x.dishes, { k, pt: "", price: "" }] } : x)));
    toggle(k, true);
    requestAnimationFrame(() => document.getElementById(`name-${k}`)?.focus());
  };

  const removeDish = (si: number, di: number) => {
    const d = secs![si].dishes[di];
    if (d.pt.trim() && !confirm(`Apagar “${d.pt.trim()}” da ementa?`)) return;
    update((s) => s.map((x, i) => (i === si ? { ...x, dishes: x.dishes.filter((_, j) => j !== di) } : x)));
  };

  const addSection = () => {
    const id = newId();
    update((s) => [...s, { id, pt: "", dishes: [] }]);
    toggle(id, true);
    requestAnimationFrame(() => document.getElementById(`sec-${id}`)?.focus());
  };

  const removeSection = (si: number) => {
    const s = secs![si];
    const n = s.dishes.length;
    const msg = n
      ? `Apagar a secção “${s.pt || "sem nome"}” e os ${n} pratos que tem?`
      : `Apagar a secção “${s.pt || "sem nome"}”?`;
    if (!confirm(msg)) return;
    update((x) => x.filter((_, i) => i !== si));
  };

  async function save() {
    if (!secs) return;
    if (issues.length) { setShowProblems(true); return; }
    setShowProblems(false);
    const menu = normalizeMenu(fromEditor(secs));
    if (!menu) { setStatus({ kind: "error", text: "Há dados inválidos na ementa." }); return; }
    setSaving(true);
    setStatus(null);
    try {
      const r = await fetch("/api/menu", {
        method: "PUT",
        headers: { authorization: `Bearer ${pass}`, "content-type": "application/json" },
        body: JSON.stringify({ menu }),
      });
      if (r.status === 401) { onLogout(); return; }
      if (!r.ok) throw new Error();
      const data = await r.json();
      const e = toEditor(data.menu);
      setSecs(e);
      setSaved(snapshot(e));
      setSavedAt(data.savedAt);
      // Mantém abertas as secções que estavam abertas (os pratos têm chaves novas).
      setOpen((prev) => new Set(e.map((x) => x.id).filter((id) => prev.has(id))));
      setStatus({ kind: "ok", text: "Guardado. O site mostra a nova ementa dentro de um minuto." });
    } catch {
      setStatus({ kind: "error", text: "Não foi possível guardar. Confirma a internet e tenta outra vez." });
    } finally {
      setSaving(false);
    }
  }

  function discard() {
    if (!confirm("Desfazer todas as alterações que ainda não foram guardadas?")) return;
    setStatus(null);
    setShowProblems(false);
    const m = JSON.parse(saved) as MenuData;
    setSecs(toEditor(m));
    setOpen(new Set());
  }

  function loadVersion(m: MenuData) {
    historyRef.current?.close();
    setSecs(toEditor(m));
    setOpen(new Set());
    setStatus({ kind: "ok", text: "Versão anterior carregada. Carrega em Guardar para a pôr no site." });
    window.scrollTo({ top: 0 });
  }

  function logout() {
    if (dirty && !confirm("Tens alterações por guardar. Sair mesmo assim?")) return;
    onLogout();
  }

  return (
    <div className="ad">
      <header className="ad-top">
        <div className="ad-wrap ad-top-in">
          <span className="ad-brand"><Waves className="ad-waves" /> Ementa</span>
          <nav>
            <a href="/#ementa" target="_blank" rel="noopener">Ver site</a>
            <button type="button" onClick={() => historyRef.current?.showModal()}>Versões</button>
            <button type="button" onClick={logout}>Sair</button>
          </nav>
        </div>
      </header>

      <main className="ad-wrap ad-main">
        {loadError && (
          <div className="ad-note">
            <p>Não foi possível carregar a ementa.</p>
            <button className="ad-btn" onClick={load}>Tentar outra vez</button>
          </div>
        )}
        {!secs && !loadError && <p className="ad-small">A carregar…</p>}

        {secs && (
          <>
            <p className="ad-intro">
              Toca numa secção para a abrir e num prato para o alterar. Nada muda no site até carregares em <strong>Guardar</strong>.
              {savedAt ? <> Última gravação: {fmtDate(savedAt)}.</> : <> Ainda não foi guardada nenhuma alteração: esta é a ementa inicial do site.</>}
            </p>

            <ol className="ad-secs">
              {secs.map((s, si) => (
                <li key={s.id}>
                  <details className="ad-sec" open={open.has(s.id)} onToggle={(e) => toggle(s.id, e.currentTarget.open)}>
                    <summary>
                      <span className="ad-sec-name">{s.pt || <em>Secção sem nome</em>}</span>
                      <span className="ad-count">{s.dishes.length} {s.dishes.length === 1 ? "prato" : "pratos"}</span>
                    </summary>

                    <div className="ad-sec-body">
                      <div className="ad-row2">
                        <label className="ad-field">
                          <span>Nome da secção</span>
                          <input id={`sec-${s.id}`} value={s.pt} onChange={(e) => setSection(si, { pt: e.target.value })} aria-invalid={showProblems && !s.pt.trim()} />
                        </label>
                        <label className="ad-field">
                          <span>Em inglês <i>(opcional)</i></span>
                          <input value={s.en ?? ""} onChange={(e) => setSection(si, { en: e.target.value })} lang="en" />
                        </label>
                      </div>

                      <ul className="ad-dishes">
                        {s.dishes.map((d, di) => (
                          <li key={d.k}>
                            <details className="ad-dish" open={open.has(d.k)} onToggle={(e) => toggle(d.k, e.currentTarget.open)}>
                              <summary>
                                <span className="ad-dish-name">
                                  {d.pt || <em>Prato novo</em>}
                                  {d.star && <span className="ad-tag">Famoso</span>}
                                </span>
                                <span className="ad-price">{d.price ? `${d.price} €` : <em>sem preço</em>}</span>
                              </summary>
                              <div className="ad-dish-body">
                                <div className="ad-row-name">
                                  <label className="ad-field">
                                    <span>Nome</span>
                                    <input id={`name-${d.k}`} value={d.pt} onChange={(e) => setDish(si, di, { pt: e.target.value })} aria-invalid={showProblems && !d.pt.trim()} />
                                  </label>
                                  <label className="ad-field ad-field-price">
                                    <span>Preço (€)</span>
                                    <input
                                      inputMode="decimal"
                                      value={d.price}
                                      placeholder="0,00"
                                      onChange={(e) => setDish(si, di, { price: e.target.value })}
                                      onBlur={(e) => setDish(si, di, { price: formatPrice(e.target.value) })}
                                      aria-invalid={showProblems && !d.price.trim()}
                                    />
                                  </label>
                                </div>
                                <label className="ad-field">
                                  <span>Descrição <i>(opcional)</i></span>
                                  <textarea rows={2} value={d.dpt ?? ""} onChange={(e) => setDish(si, di, { dpt: e.target.value })} />
                                </label>
                                <label className="ad-check">
                                  <input type="checkbox" checked={!!d.star} onChange={(e) => setDish(si, di, { star: e.target.checked })} />
                                  Mostrar etiqueta “Famoso”
                                </label>

                                <details className="ad-en">
                                  <summary>Texto em inglês {d.en || d.den ? "" : <i>(vazio: o site em inglês mostra o português)</i>}</summary>
                                  <label className="ad-field">
                                    <span>Nome em inglês</span>
                                    <input lang="en" value={d.en ?? ""} onChange={(e) => setDish(si, di, { en: e.target.value })} />
                                  </label>
                                  <label className="ad-field">
                                    <span>Descrição em inglês</span>
                                    <textarea lang="en" rows={2} value={d.den ?? ""} onChange={(e) => setDish(si, di, { den: e.target.value })} />
                                  </label>
                                </details>

                                <div className="ad-actions">
                                  <button type="button" className="ad-btn" onClick={() => moveDish(si, di, -1)} disabled={di === 0} aria-label="Subir prato">↑ Subir</button>
                                  <button type="button" className="ad-btn" onClick={() => moveDish(si, di, 1)} disabled={di === s.dishes.length - 1} aria-label="Descer prato">↓ Descer</button>
                                  {secs.length > 1 && (
                                    <label className="ad-move">
                                      <span className="sr">Mudar de secção</span>
                                      <select value="" onChange={(e) => e.target.value && dishToSection(si, di, e.target.value)}>
                                        <option value="">Mudar de secção…</option>
                                        {secs.filter((x) => x.id !== s.id).map((x) => (
                                          <option key={x.id} value={x.id}>{x.pt || "Secção sem nome"}</option>
                                        ))}
                                      </select>
                                    </label>
                                  )}
                                  <button type="button" className="ad-btn ad-danger" onClick={() => removeDish(si, di)}>Apagar prato</button>
                                </div>
                              </div>
                            </details>
                          </li>
                        ))}
                      </ul>

                      <button type="button" className="ad-btn ad-add" onClick={() => addDish(si)}>+ Adicionar prato</button>

                      <div className="ad-actions ad-sec-actions">
                        <button type="button" className="ad-btn" onClick={() => moveSection(si, -1)} disabled={si === 0}>↑ Subir secção</button>
                        <button type="button" className="ad-btn" onClick={() => moveSection(si, 1)} disabled={si === secs.length - 1}>↓ Descer secção</button>
                        <button type="button" className="ad-btn ad-danger" onClick={() => removeSection(si)}>Apagar secção</button>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ol>

            <button type="button" className="ad-btn ad-add" onClick={addSection}>+ Adicionar secção</button>
          </>
        )}
      </main>

      {secs && (
        <footer className="ad-bar">
          <div className="ad-wrap">
            {showProblems && issues.length > 0 && (
              <div className="ad-problems" role="alert">
                <p>Falta preencher antes de guardar:</p>
                <ul>{issues.slice(0, 5).map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            )}
            <div className="ad-bar-in">
              <p className={`ad-status ${status?.kind ?? ""}`} role="status">
                {status?.text ?? (dirty ? "Tens alterações por guardar." : "Sem alterações.")}
              </p>
              {dirty && <button type="button" className="ad-btn ad-ghost" onClick={discard}>Desfazer</button>}
              <button type="button" className="ad-btn ad-primary" onClick={save} disabled={!dirty || saving}>
                {saving ? "A guardar…" : "Guardar"}
              </button>
            </div>
          </div>
        </footer>
      )}

      <History dialogRef={historyRef} pass={pass} onUse={loadVersion} onUnauthorized={onLogout} />
    </div>
  );
}

// ----------------------------------------------------------------------------

function History({ dialogRef, pass, onUse, onUnauthorized }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  pass: string;
  onUse: (m: MenuData) => void;
  onUnauthorized: () => void;
}) {
  const [versions, setVersions] = useState<{ savedAt: string | null; menu: MenuData }[] | null>(null);
  const [error, setError] = useState(false);

  async function load() {
    setVersions(null);
    setError(false);
    try {
      const r = await fetch("/api/history", { headers: { authorization: `Bearer ${pass}` } });
      if (r.status === 401) { onUnauthorized(); return; }
      if (!r.ok) throw new Error();
      setVersions((await r.json()).versions);
    } catch {
      setError(true);
    }
  }

  // Carrega a lista sempre que a janela abre.
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const obs = new MutationObserver(() => { if (dlg.open) load(); });
    obs.observe(dlg, { attributes: true, attributeFilter: ["open"] });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <dialog ref={dialogRef} className="ad-dialog" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className="ad-dialog-in">
        <h2>Versões anteriores</h2>
        <p className="ad-small">Cada vez que guardas, a versão anterior fica aqui (as últimas 30). Escolhe uma para a voltar a editar.</p>
        {error && <p className="ad-error">Não foi possível carregar as versões.</p>}
        {!versions && !error && <p className="ad-small">A carregar…</p>}
        {versions && versions.length === 0 && <p>Ainda não há versões anteriores.</p>}
        {versions && versions.length > 0 && (
          <ul className="ad-versions">
            {versions.map((v, i) => {
              const n = v.menu.sections.reduce((a, s) => a + s.dishes.length, 0);
              return (
                <li key={i}>
                  <span>{v.savedAt ? fmtDate(v.savedAt) : "Ementa inicial do site"} <span className="ad-small">· {n} pratos</span></span>
                  <button type="button" className="ad-btn" onClick={() => onUse(v.menu)}>Usar esta</button>
                </li>
              );
            })}
          </ul>
        )}
        <form method="dialog"><button className="ad-btn ad-ghost">Fechar</button></form>
      </div>
    </dialog>
  );
}
