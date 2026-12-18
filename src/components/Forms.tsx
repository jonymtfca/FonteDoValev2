import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { SITE } from "../data/site";
import type { Dict } from "../i18n";
import { formatDate, isMonday, todayLisbon } from "../hooks";
import { Waves } from "./Logo";

const WEB3FORMS_KEY: string = import.meta.env.VITE_WEB3FORMS_KEY ?? "";
const HCAPTCHA_SITEKEY: string = import.meta.env.VITE_HCAPTCHA_SITEKEY ?? "";

type Status = "idle" | "sending" | "ok" | "error";

/**
 * Envio via Web3Forms. O hCaptcha é opcional: só aparece se existir VITE_HCAPTCHA_SITEKEY,
 * e só é carregado quando a pessoa começa a preencher o formulário.
 */
function useWeb3Form(t: Dict) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [engaged, setEngaged] = useState(false);
  const captcha = useRef<HCaptcha>(null);

  const fail = (msg: string) => { setError(msg); setStatus("error"); return false; };
  const sendError = t.errors.send.replace("{phone}", SITE.phone);

  /** `bot` vem da caixa escondida (honeypot): se estiver marcada, finge sucesso e não envia nada. */
  async function submit(fields: Record<string, string>, bot = false): Promise<boolean> {
    if (bot) { setStatus("ok"); return true; }
    if (HCAPTCHA_SITEKEY && !token) return fail(t.errors.captcha);
    if (!WEB3FORMS_KEY) return fail(import.meta.env.DEV ? t.errors.config : sendError);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fields,
          access_key: WEB3FORMS_KEY,
          from_name: "fontedovale.pt",
          ...(HCAPTCHA_SITEKEY ? { "h-captcha-response": token } : {}),
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!data.success) return fail(sendError);
      setStatus("ok");
      return true;
    } catch {
      return fail(sendError);
    } finally {
      setToken("");
      captcha.current?.resetCaptcha();
    }
  }

  const captchaEl =
    HCAPTCHA_SITEKEY && engaged ? (
      <HCaptcha ref={captcha} sitekey={HCAPTCHA_SITEKEY} onVerify={setToken} onExpire={() => setToken("")} onError={() => setToken("")} />
    ) : null;

  return {
    status, error, submit, captchaEl,
    engage: () => setEngaged(true),
    reset: () => { setStatus("idle"); setError(""); },
  };
}

/** Caixa invisível para pessoas; os bots que preenchem tudo marcam-na. */
const isBot = (e: FormEvent<HTMLFormElement>) =>
  (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked ?? false;

function Honeypot() {
  return <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />;
}

/* ============================================================================
 * RESERVA
 * ========================================================================== */
const EMPTY = { name: "", email: "", phone: "", date: "", time: "", people: 2, place: "Interior", message: "" };

export function Reserve({ t }: { t: Dict }) {
  const [f, setF] = useState(EMPTY);
  const [done, setDone] = useState<typeof EMPTY | null>(null);
  const form = useWeb3Form(t);
  const today = useMemo(todayLisbon, []);
  const closed = f.date !== "" && isMonday(f.date);
  const r = t.reserve;

  const on = (k: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (closed) return;
    const bot = isBot(e);
    const ok = await form.submit({
      subject: `Pedido de reserva: ${f.name}, ${f.people} pax, ${formatDate(f.date)} ${f.time}`,
      replyto: f.email,
      name: f.name,
      email: f.email,
      phone: f.phone,
      data: formatDate(f.date),
      hora: f.time,
      pessoas: String(f.people),
      lugar: f.place,
      notas: f.message,
    }, bot);
    if (ok) { setDone(f); setF(EMPTY); }
  }

  return (
    <section id="reservar" className="sec reserve">
      <div className="container reserve-grid">
        <div className="reserve-intro">
          <h2 className="display display-md">{r.title}</h2>
          <p className="lead">{r.intro}</p>
          <p className="reserve-call">
            {r.callInstead} <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
          </p>
          <p className="note">{r.note}</p>
        </div>

        {done ? (
          <div className="done" role="status">
            <Waves className="done-mark" />
            <h3>{r.doneTitle}</h3>
            <p>{r.doneBody}</p>
            <p className="done-sum">
              {formatDate(done.date)}, {done.time}. {r.people_n(done.people)}, {done.place === "Interior" ? r.interior : r.terrace}.
            </p>
            <button type="button" className="btn btn-ghost" onClick={() => { setDone(null); form.reset(); }}>{r.again}</button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} onFocusCapture={form.engage}>
            <Honeypot />
            <div className="row">
              <div className="field">
                <label htmlFor="r-name">{r.name}</label>
                <input id="r-name" className="input" required maxLength={120} autoComplete="name" value={f.name} onChange={on("name")} />
              </div>
              <div className="field">
                <label htmlFor="r-phone">{r.phone}</label>
                <input id="r-phone" className="input" type="tel" required autoComplete="tel" value={f.phone} onChange={on("phone")} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="r-email">{r.email}</label>
              <input id="r-email" className="input" type="email" required autoComplete="email" value={f.email} onChange={on("email")} />
            </div>

            <div className="row row-3">
              <div className="field">
                <label htmlFor="r-date">{r.date}</label>
                <input
                  id="r-date" className="input" type="date" required min={today} value={f.date} onChange={on("date")}
                  aria-invalid={closed} aria-describedby={closed ? "r-date-err" : undefined}
                />
              </div>
              <div className="field">
                <label htmlFor="r-time">{r.time}</label>
                <input id="r-time" className="input" type="time" required value={f.time} onChange={on("time")} />
              </div>
              <div className="field">
                <span className="label" id="r-people">{r.people}</span>
                <div className="stepper" role="group" aria-labelledby="r-people">
                  <button type="button" aria-label={r.less} disabled={f.people <= 1} onClick={() => setF((p) => ({ ...p, people: p.people - 1 }))}>−</button>
                  <output aria-live="polite">{f.people}</output>
                  <button type="button" aria-label={r.more} disabled={f.people >= 40} onClick={() => setF((p) => ({ ...p, people: p.people + 1 }))}>+</button>
                </div>
              </div>
            </div>
            {closed && <p id="r-date-err" className="err">{r.closedMon}</p>}

            <fieldset className="places">
              <legend className="label">{r.place}</legend>
              <div className="places-row">
              {([["Interior", r.interior, "pick-interior"], ["Esplanada", r.terrace, "pick-esplanada"]] as const).map(([value, label, img]) => (
                <label key={value} className="place">
                  <input type="radio" name="place" value={value} checked={f.place === value} onChange={() => setF((p) => ({ ...p, place: value }))} />
                  <img src={`/img/${img}.webp`} width="72" height="72" alt="" loading="lazy" />
                  <span>{label}</span>
                </label>
              ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="r-msg">{r.notes}</label>
              <textarea id="r-msg" className="input" rows={3} placeholder={r.notesHint} value={f.message} onChange={on("message")} />
            </div>

            <div className="captcha">{form.captchaEl}</div>
            {form.status === "error" && <p className="err" role="alert">{form.error}</p>}
            <div>
              <button className="btn btn-lemon btn-lg" type="submit" disabled={form.status === "sending" || closed}>
                {form.status === "sending" ? r.sending : r.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
 * CONTACTO (mapa só carrega quando a pessoa pede)
 * ========================================================================== */
export function Contact({ t }: { t: Dict }) {
  const c = t.contact;
  const [mapOn, setMapOn] = useState(false);
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const form = useWeb3Form(t);
  const on = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const bot = isBot(e);
    const ok = await form.submit({
      subject: `Contacto do site: ${f.subject}`,
      replyto: f.email,
      name: f.name,
      email: f.email,
      assunto: f.subject,
      mensagem: f.message,
    }, bot);
    if (ok) { setSent(true); setF({ name: "", email: "", subject: "", message: "" }); }
  }

  return (
    <section id="contacto" className="sec contact">
      <div className="container">
        <div className="sec-head">
          <h2 className="display">{c.title}</h2>
          <p className="sec-lead">{c.intro}</p>
        </div>

        <div className="map">
          {mapOn ? (
            <iframe src={SITE.mapEmbed} title={c.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (
            <div className="map-facade">
              <Waves className="map-waves" />
              <div className="map-copy">
                <p className="map-addr">{SITE.street}<br />{SITE.city}</p>
                <button type="button" className="btn btn-lemon" onClick={() => setMapOn(true)}>{c.map.show}</button>
                <p className="map-note">{c.map.note}</p>
              </div>
            </div>
          )}
        </div>

        <div className="contact-grid">
          <dl className="facts">
            <div><dt>{c.address}</dt><dd>{SITE.street}<br />{SITE.city}</dd></div>
            <div>
              <dt>{c.hours}</dt>
              <dd className="hours">
                <span>{c.tueSun}</span><span>10:00 – 00:00</span>
                <span>{c.monday}</span><span>{c.closed}</span>
              </dd>
            </div>
            <div><dt>{c.phone}</dt><dd><a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></dd></div>
            <div><dt>{c.email}</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
          </dl>

          {sent ? (
            <div className="done done-light" role="status">
              <h3>{c.doneTitle}</h3>
              <p>{c.doneBody}</p>
              <button type="button" className="btn btn-ink" onClick={() => { setSent(false); form.reset(); }}>{c.again}</button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} onFocusCapture={form.engage}>
              <Honeypot />
              <div className="row">
                <div className="field">
                  <label htmlFor="c-name">{c.name}</label>
                  <input id="c-name" className="input" required maxLength={120} autoComplete="name" value={f.name} onChange={on("name")} />
                </div>
                <div className="field">
                  <label htmlFor="c-email">{c.email}</label>
                  <input id="c-email" className="input" type="email" required autoComplete="email" value={f.email} onChange={on("email")} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-subject">{c.subject}</label>
                <input id="c-subject" className="input" required maxLength={150} value={f.subject} onChange={on("subject")} />
              </div>
              <div className="field">
                <label htmlFor="c-msg">{c.message}</label>
                <textarea id="c-msg" className="input" rows={5} required value={f.message} onChange={on("message")} />
              </div>
              <div className="captcha">{form.captchaEl}</div>
              {form.status === "error" && <p className="err" role="alert">{form.error}</p>}
              <div>
                <button className="btn btn-ink btn-lg" type="submit" disabled={form.status === "sending"}>
                  {form.status === "sending" ? t.reserve.sending : c.send}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
