# Fonte do Vale — contexto do projeto

Site do **Restaurante Fonte do Vale** (Aljezur), https://fontedovale.pt. Pertence à prima do João, que o gere "como o João disser". O João ofereceu o site e quer deixar de pagar alojamento. Falar com ele sempre em **português europeu (PT-PT)**.

## Historial (o que já foi feito)

1. O site original era em **Laravel**, alojado num servidor pago da Vultr (repositório antigo: github.com/jonymtfca/FonteDoVale). Tinha BD (utilizador + receitas), login e área de admin. Tráfego muito baixo.
2. Decisão: reescrever como **site estático** (Vite + React + TypeScript), sem BD, sem login, sem backend. A ementa vive num ficheiro, porque a prima raramente a edita.
3. A v1 ficou fraca (estilos e posições diferentes do original, logótipo cortado, erros de hCaptcha ao mudar de língua). Foi descartada.
4. A **v2 (este projeto)** é um redesign completo, com identidade nova, as mesmas funcionalidades e as fotos reais do restaurante.
5. Está publicado no **Cloudflare** (Workers com ficheiros estáticos) em https://fontedovale.joao-tiago-abc.workers.dev/ e funciona. O repositório GitHub é `jonymtfca/FonteDoValev2` (push para `main` publica sozinho).
6. O resto dos dados que o João enviou (ZIP do Laravel) eram de desenvolvimento, não de produção.

## Stack e comandos

- Vite 8, React 19, TypeScript 6. **Node 22** (no Mac do João, o Herd tinha Node 16 por defeito: `export NVM_DIR="$HOME/Library/Application Support/Herd/config/nvm"; . "$NVM_DIR/nvm.sh"; nvm use 22`).
- `npm install`, `npm run dev`, `npm run build` (gera `dist/`).
- Publicação: o Cloudflare corre `npm run build` e `npx wrangler deploy`. A configuração está em `wrangler.jsonc` (Worker `worker/index.ts`, assets em `./dist`, KV `MENU`) e `.nvmrc` (22). O nome em `wrangler.jsonc` tem de coincidir com o do projeto (`fontedovale`).
- Testar a API e o /admin localmente: `npm run worker` (build + `wrangler dev` em http://localhost:8787, com KV local). A palavra-passe local vem de `.dev.vars` (`ADMIN_PASSWORD=...`, não vai para o git). `npm run dev` funciona sem API (usa a ementa do ficheiro) e faz proxy de `/api` para o 8787 se o `wrangler dev` estiver a correr.
- Variáveis de ambiente (definidas no `.env` local e nas variáveis de **build** do Cloudflare, porque o Vite as incorpora no build): `VITE_WEB3FORMS_KEY`, `VITE_HCAPTCHA_SITEKEY` (opcional). Nunca fazer commit do `.env`.
- Segredo do Worker (em tempo de execução, não de build): `ADMIN_PASSWORD`, a palavra-passe do /admin. Define-se no painel do Cloudflare (Worker → Settings → Variables and Secrets → tipo Secret). Mínimo 8 caracteres; sem ela o /admin diz que não está configurado.

## Estrutura

- **Ementa editável**: a prima edita-a em `/admin/` (palavra-passe), que grava no Cloudflare KV (chave `menu`; as últimas 30 versões em `menu:history`, recuperáveis em "Versões"). O site lê `/api/menu` (`src/useMenu.ts`) e, até chegar a resposta ou se o KV estiver vazio, mostra a ementa de `src/data/menu.ts`.
- `src/data/menu.ts`: formato da ementa (secções com pratos; EN opcional, com o PT como reserva), ementa inicial (`DEFAULT_MENU`, copiada do site antigo, traduções EN do Claude) e validação (`normalizeMenu`), partilhada pelo site, pelo /admin e pelo Worker. O Polvo à Lagareiro tem `star: true` (etiqueta "Famoso"). **Alterar este ficheiro não muda a ementa em produção** depois de a prima ter guardado alguma vez no /admin.
- `worker/index.ts`: API (`GET/PUT /api/menu`, `POST /api/login`, `GET /api/history`). Só `/api/*` passa pelo Worker (`run_worker_first`); o resto são ficheiros estáticos.
- `admin/index.html` + `src/admin/`: página de edição (segunda entrada do Vite, `noindex`, bloqueada no robots.txt). Pensada para o telemóvel.
- `src/data/site.ts`: redes sociais (`social`), telefone +351 282 997 334, email, morada (Urbanização Vale da Telha 1 3, 8670-156 Aljezur), coordenadas (37.3042578, -8.8513299, corrigidas pelo João), URL do mapa, link do Livro de Reclamações, crédito.
- `src/i18n.ts`: todos os textos PT/EN.
- `src/hooks.ts`: estado "aberto agora" (hora de Lisboa; aberto terça a domingo 10:00–00:00, fechado à segunda), datas.
- `src/components/`: Header, Hero, About (+Strip), Menu, Gallery (lightbox com `<dialog>`), Forms (Reserve e Contact, `useWeb3Form`), Footer, Logo.
- `src/logoPaths.ts` e `src/components/Logo.tsx`: logótipo **vetorizado** a partir do original (ondas, subtítulo, nome). Não substituir por imagem.
- `src/data/images.ts`: lista da galeria com dimensões. `public/img/`: fotos em webp (versões `-s` são miniaturas).
- `src/index.css`: todo o CSS num ficheiro.
- `index.html`: meta PT, JSON-LD Restaurant, og:image (`public/og.jpg`), favicon e apple-touch-icon.

## Formulários

- Web3Forms (POST JSON para api.web3forms.com/submit) com honeypot. hCaptcha só aparece se `VITE_HCAPTCHA_SITEKEY` estiver definida e só monta ao primeiro foco no formulário. **Não usar `languageOverride`** (foi a causa dos erros ao mudar de língua na v1). A site key tem de estar autorizada para o domínio em uso.
- A reserva valida que a data não é segunda-feira.
- Sem `VITE_WEB3FORMS_KEY` os formulários mostram um erro com o telefone.

## Design (manter coerente)

- Cores: cal `#F3F4EF`, ardósia `#1A2024`, verde-mar `#0F5F57` (variável `--atl`; substituiu o azul `#1F45C7` a pedido do João), limão `#F2D336`.
- Tipografia: Inter Variable (com eixo `opsz`) em todo o site, auto-alojada via fontsource. O João pediu uma letra moderna e simples "tipo Apple" (substituiu Archivo + Newsreader).
- Links sem sublinhado (pedido do João): distinguem-se pela cor e mudam de opacidade ao passar o rato.
- Ideias centrais: nome enorme no hero sobre a foto da esplanada; ementa estilo quadro de giz com navegação lateral por categoria (chips no telemóvel); a onda do logótipo como forma de separação entre secções; mosaico de galeria; dock Ligar/Reservar no telemóvel.
- Evitar o aspeto "gerado por IA": sem cartões iguais com sombra, sem etiquetas em maiúsculas por cima de cada título, sem gradientes decorativos, sem animações de entrada em cada secção. Só uma animação de entrada no hero.
- Armadilha de CSS: em grids de coluna única usar `minmax(0, 1fr)`, nunca `1fr` (senão a página transborda em ecrãs pequenos).
- Fotos do tema antigo (Restaurantly: about.jpg, hero-bg.jpg, pratos de stock) foram **deliberadamente não usadas**.

## Coisas deduzidas pelo Claude (confirmar com a prima)

- Fecho à segunda-feira (deduzido de "Terça a Domingo") e o horário 10:00–00:00.
- Etiqueta "Famoso" no Polvo à Lagareiro.
- Link do Livro de Reclamações no rodapé.
- Redes sociais no rodapé: Facebook (facebook.com/fontedovale, encontrado numa pesquisa) e Instagram (instagram.com/rfontedovale, dado pelo João).
- A "rica sobremesa de amêndoa" do texto Sobre vem do site antigo, mas não há sobremesas na ementa.
- Textos alternativos das fotos da galeria (por exemplo "garrafeira" para as prateleiras de garrafas) e as traduções EN da ementa.
- Os URLs antigos do Laravel (`/login`, etc.) deixaram de existir.

## Por fazer

- Fazer um pedido de reserva de teste e confirmar que o email chega ao restaurante.
- Ligar o domínio `fontedovale.pt` no Cloudflare ("Custom domains" / DNS) e, se usar hCaptcha, autorizar o domínio.
- Só depois de o domínio servir o site novo, desligar o servidor Vultr (e rodar credenciais antigas).
- Ajustes pedidos pelo João (ver a lista na primeira mensagem da sessão).

## Como trabalhar

- Rever alterações visuais com `npm run dev` em desktop e telemóvel antes de fazer commit.
- Fazer `npm run build` antes de push; um push para `main` publica em produção.
- Alterações de ementa: é a prima que as faz em `/admin/`. Mudar `src/data/menu.ts` só afeta a ementa inicial (ou a reserva enquanto a API não responde).
