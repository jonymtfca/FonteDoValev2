// Worker do site: serve os ficheiros estáticos (dist/) e uma pequena API
// para a ementa, guardada no Cloudflare KV.
//
//   GET  /api/menu      ementa atual (pública)
//   POST /api/login     confirma a palavra-passe
//   PUT  /api/menu      guarda a ementa (palavra-passe)
//   GET  /api/history   versões anteriores (palavra-passe)
//
// A palavra-passe é o segredo ADMIN_PASSWORD do Worker (definido no painel
// do Cloudflare, ou em .dev.vars para testes locais).
import { DEFAULT_MENU, normalizeMenu, type MenuData } from "../src/data/menu";

interface Env {
  ASSETS: Fetcher;
  MENU: KVNamespace;
  ADMIN_PASSWORD?: string;
}

interface Stored { menu: MenuData; savedAt: string }
interface Version { savedAt: string | null; menu: MenuData } // null = ementa inicial

const KEY = "menu";
const HISTORY = "menu:history";
const MAX_VERSIONS = 30;
const MAX_BODY = 200_000;

const json = (data: unknown, status = 200, extra: HeadersInit = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });

async function sha256(s: string): Promise<ArrayBuffer> {
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
}

async function authorized(req: Request, env: Env): Promise<boolean> {
  const expected = env.ADMIN_PASSWORD;
  if (!expected || expected.length < 8) return false;
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!given) return false;
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  const ok = crypto.subtle.timingSafeEqual(a, b);
  // Uma tentativa errada demora mais, para dificultar adivinhar a palavra-passe.
  if (!ok) await new Promise((r) => setTimeout(r, 1000));
  return ok;
}

async function readBody(req: Request): Promise<unknown> {
  const text = await req.text();
  if (text.length > MAX_BODY) throw new Error("too large");
  return JSON.parse(text);
}

async function api(req: Request, env: Env, path: string): Promise<Response> {
  if (path === "/api/menu" && req.method === "GET") {
    const stored = await env.MENU.get<Stored>(KEY, "json");
    return json(stored ?? { menu: null, savedAt: null }, 200, { "cache-control": "no-cache" });
  }

  if (path === "/api/login" && req.method === "POST") {
    if (!env.ADMIN_PASSWORD) return json({ error: "not_configured" }, 503);
    return (await authorized(req, env)) ? json({ ok: true }) : json({ error: "unauthorized" }, 401);
  }

  if (path === "/api/menu" && req.method === "PUT") {
    if (!(await authorized(req, env))) return json({ error: "unauthorized" }, 401);
    let body: unknown;
    try { body = await readBody(req); } catch { return json({ error: "bad_request" }, 400); }
    const menu = normalizeMenu((body as { menu?: unknown })?.menu);
    if (!menu) return json({ error: "invalid_menu" }, 422);

    // Guarda a versão que vai ser substituída no histórico.
    const [current, history] = await Promise.all([
      env.MENU.get<Stored>(KEY, "json"),
      env.MENU.get<Version[]>(HISTORY, "json"),
    ]);
    const versions = history ?? [];
    versions.unshift(current ? { savedAt: current.savedAt, menu: current.menu } : { savedAt: null, menu: DEFAULT_MENU });

    const stored: Stored = { menu, savedAt: new Date().toISOString() };
    await env.MENU.put(KEY, JSON.stringify(stored));
    await env.MENU.put(HISTORY, JSON.stringify(versions.slice(0, MAX_VERSIONS)));
    return json(stored);
  }

  if (path === "/api/history" && req.method === "GET") {
    if (!(await authorized(req, env))) return json({ error: "unauthorized" }, 401);
    return json({ versions: (await env.MENU.get<Version[]>(HISTORY, "json")) ?? [] });
  }

  return json({ error: "not_found" }, 404);
}

export default {
  async fetch(req, env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/")) return api(req, env, url.pathname);
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;
